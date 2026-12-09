import type { Express, Request, Response } from 'express';
import { and, desc, eq, inArray } from 'drizzle-orm';
import { requireAuth } from './auth';
import { apiLimiter } from '../middleware/rateLimit';
import { db } from '../db';
import { forms, formResponses } from '../../shared/schema';
import * as svc from '../services/forms';

// Forms & Surveys. Owners manage forms under /api/forms. A published form can be opened and answered
// without signing in through /api/public/forms/:id, which only ever exposes published forms.
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const withCounts = (
  f: typeof forms.$inferSelect,
  responses: { formId: string; completed: boolean; createdAt: Date }[]
) => ({
  id: f.id,
  title: f.title,
  description: f.description,
  status: f.status,
  fields: f.fields,
  createdDate: f.createdAt.toISOString(),
  lastModified: f.updatedAt.toISOString(),
  ...svc.formSummary(f, responses),
});

export function registerFormRoutes(app: Express): void {
  const auth = requireAuth({ checkEntitlement: false });
  const guard =
    (h: (req: any, res: Response) => Promise<unknown>) => async (req: Request, res: Response) => {
      try {
        if (!db) return res.status(503).json({ error: 'Database not configured' });
        await h(req, res);
      } catch (error) {
        console.error('Forms error:', error);
        if (!res.headersSent) res.status(500).json({ error: 'Request failed' });
      }
    };
  const idOk = (req: Request, res: Response) => {
    if (!UUID.test(req.params.id)) {
      res.status(400).json({ error: 'Invalid id' });
      return false;
    }
    return true;
  };
  const responsesFor = async (ids: string[]) =>
    ids.length
      ? await db!.select().from(formResponses).where(inArray(formResponses.formId, ids))
      : [];

  app.get(
    '/api/forms',
    auth,
    guard(async (req, res) => {
      const rows = await db!
        .select()
        .from(forms)
        .where(eq(forms.profileId, req.userId))
        .orderBy(desc(forms.createdAt));
      const responses = await responsesFor(rows.map((r) => r.id));
      res.json(rows.map((f) => withCounts(f, responses)));
    })
  );

  // Registered before /:id
  app.get(
    '/api/forms/stats',
    auth,
    guard(async (req, res) => {
      const rows = await db!.select().from(forms).where(eq(forms.profileId, req.userId));
      const responses = await responsesFor(rows.map((r) => r.id));
      res.json(svc.formStats(rows, responses));
    })
  );

  app.get(
    '/api/forms/:id/responses',
    auth,
    guard(async (req, res) => {
      if (!idOk(req, res)) return;
      const [form] = await db!
        .select({ id: forms.id })
        .from(forms)
        .where(and(eq(forms.id, req.params.id), eq(forms.profileId, req.userId)));
      if (!form) return res.status(404).json({ error: 'Form not found' });
      const rows = await db!
        .select()
        .from(formResponses)
        .where(eq(formResponses.formId, form.id))
        .orderBy(desc(formResponses.createdAt))
        .limit(500);
      res.json(rows);
    })
  );

  app.post(
    '/api/forms',
    auth,
    guard(async (req, res) => {
      const parsed = svc.parseForm(req.body, false);
      if ('error' in parsed) return res.status(400).json({ error: parsed.error });
      const [row] = await db!
        .insert(forms)
        .values({ ...(parsed.value as any), profileId: req.userId })
        .returning();
      res.status(201).json(withCounts(row, []));
    })
  );

  app.post(
    '/api/forms/:id/duplicate',
    auth,
    guard(async (req, res) => {
      if (!idOk(req, res)) return;
      const [src] = await db!
        .select()
        .from(forms)
        .where(and(eq(forms.id, req.params.id), eq(forms.profileId, req.userId)));
      if (!src) return res.status(404).json({ error: 'Form not found' });
      const [row] = await db!
        .insert(forms)
        .values({
          profileId: req.userId,
          title: `${src.title} (copy)`.slice(0, 200),
          description: src.description,
          status: 'draft',
          fields: src.fields,
        })
        .returning();
      res.status(201).json(withCounts(row, []));
    })
  );

  app.patch(
    '/api/forms/:id',
    auth,
    guard(async (req, res) => {
      if (!idOk(req, res)) return;
      const parsed = svc.parseForm(req.body, true);
      if ('error' in parsed) return res.status(400).json({ error: parsed.error });
      if (Object.keys(parsed.value).length === 0)
        return res.status(400).json({ error: 'Nothing to update' });
      const [row] = await db!
        .update(forms)
        .set({ ...(parsed.value as any), updatedAt: new Date() })
        .where(and(eq(forms.id, req.params.id), eq(forms.profileId, req.userId)))
        .returning();
      if (!row) return res.status(404).json({ error: 'Form not found' });
      res.json(withCounts(row, await responsesFor([row.id])));
    })
  );

  app.delete(
    '/api/forms/:id',
    auth,
    guard(async (req, res) => {
      if (!idOk(req, res)) return;
      const removed = await db!
        .delete(forms)
        .where(and(eq(forms.id, req.params.id), eq(forms.profileId, req.userId)))
        .returning({ id: forms.id });
      if (!removed.length) return res.status(404).json({ error: 'Form not found' });
      res.json({ success: true });
    })
  );

  // ---- Public: open and answer a published form ----
  app.get(
    '/api/public/forms/:id',
    apiLimiter,
    guard(async (req, res) => {
      if (!idOk(req, res)) return;
      const [f] = await db!
        .select()
        .from(forms)
        .where(and(eq(forms.id, req.params.id), eq(forms.status, 'published')));
      if (!f) return res.status(404).json({ error: 'This form is not available' });
      res.json({ id: f.id, title: f.title, description: f.description, fields: f.fields });
    })
  );

  app.post(
    '/api/public/forms/:id/responses',
    apiLimiter,
    guard(async (req, res) => {
      if (!idOk(req, res)) return;
      const [f] = await db!
        .select()
        .from(forms)
        .where(and(eq(forms.id, req.params.id), eq(forms.status, 'published')));
      if (!f) return res.status(404).json({ error: 'This form is not available' });
      const checked = svc.validateAnswers(f.fields as svc.FormField[], req.body?.answers);
      if ('error' in checked) return res.status(400).json({ error: checked.error });
      await db!
        .insert(formResponses)
        .values({ formId: f.id, answers: checked.value, completed: checked.completed });
      res.status(201).json({ success: true });
    })
  );
}
