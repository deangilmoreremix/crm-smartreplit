import type { Express, Request, Response } from 'express';
import { and, desc, eq } from 'drizzle-orm';
import { requireAuth } from './auth';
import { db } from '../db';
import { prospects, prospectCircles } from '../../shared/schema';
import * as svc from '../services/prospecting';

// Circle Prospecting: prospects and the circles that group them. Every row belongs to the signed-in user.
const noDb = (res: Response) => res.status(503).json({ error: 'Database not configured' });
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const toApiProspect = (p: typeof prospects.$inferSelect) => ({
  id: p.id,
  name: p.name,
  company: p.company,
  title: p.title,
  location: p.location,
  industry: p.industry,
  connections: p.connections,
  engagement: Number(p.engagement),
  lastActivity: (p.lastActivityAt ?? p.createdAt).toISOString(),
  status: p.status,
  socialProfiles: p.socialProfiles ?? {},
  circleId: p.circleId,
});

export function registerProspectingRoutes(app: Express): void {
  const auth = requireAuth({ checkEntitlement: false });
  const guard = (h: (req: any, res: Response) => Promise<unknown>) => async (req: Request, res: Response) => {
    try {
      if (!db) return noDb(res);
      await h(req, res);
    } catch (error) {
      console.error('Prospecting error:', error);
      if (!res.headersSent) res.status(500).json({ error: 'Request failed' });
    }
  };
  const idParam = (req: Request, res: Response) => {
    if (!UUID.test(req.params.id)) {
      res.status(400).json({ error: 'Invalid id' });
      return null;
    }
    return req.params.id;
  };
  const ownCircle = async (profileId: string, circleId: string) =>
    (await db!.select({ id: prospectCircles.id }).from(prospectCircles).where(and(eq(prospectCircles.id, circleId), eq(prospectCircles.profileId, profileId)))).length > 0;

  // ---- Prospects ----
  app.get('/api/prospects', auth, guard(async (req, res) => {
    const rows = await db!.select().from(prospects).where(eq(prospects.profileId, req.userId)).orderBy(desc(prospects.createdAt));
    res.json(rows.map(toApiProspect));
  }));

  app.post('/api/prospects', auth, guard(async (req, res) => {
    const parsed = svc.parseProspect(req.body, false);
    if ('error' in parsed) return res.status(400).json({ error: parsed.error });
    if (parsed.value.circleId && !(await ownCircle(req.userId, parsed.value.circleId))) {
      return res.status(404).json({ error: 'Circle not found' });
    }
    const [row] = await db!.insert(prospects).values({ ...(parsed.value as any), profileId: req.userId }).returning();
    res.status(201).json(toApiProspect(row));
  }));

  app.patch('/api/prospects/:id', auth, guard(async (req, res) => {
    const id = idParam(req, res);
    if (!id) return;
    const parsed = svc.parseProspect(req.body, true);
    if ('error' in parsed) return res.status(400).json({ error: parsed.error });
    if (Object.keys(parsed.value).length === 0) return res.status(400).json({ error: 'Nothing to update' });
    if (parsed.value.circleId && !(await ownCircle(req.userId, parsed.value.circleId))) {
      return res.status(404).json({ error: 'Circle not found' });
    }
    const touchedActivity = parsed.value.status !== undefined ? { lastActivityAt: new Date() } : {};
    const [row] = await db!
      .update(prospects)
      .set({ ...(parsed.value as any), ...touchedActivity, updatedAt: new Date() })
      .where(and(eq(prospects.id, id), eq(prospects.profileId, req.userId)))
      .returning();
    if (!row) return res.status(404).json({ error: 'Prospect not found' });
    res.json(toApiProspect(row));
  }));

  app.delete('/api/prospects/:id', auth, guard(async (req, res) => {
    const id = idParam(req, res);
    if (!id) return;
    const removed = await db!.delete(prospects).where(and(eq(prospects.id, id), eq(prospects.profileId, req.userId))).returning({ id: prospects.id });
    if (!removed.length) return res.status(404).json({ error: 'Prospect not found' });
    res.json({ success: true });
  }));

  // ---- Circles ----
  app.get('/api/circles', auth, guard(async (req, res) => {
    const circles = await db!.select().from(prospectCircles).where(eq(prospectCircles.profileId, req.userId)).orderBy(desc(prospectCircles.createdAt));
    const rows = await db!.select().from(prospects).where(eq(prospects.profileId, req.userId));
    res.json(circles.map((c) => svc.circleSummary(c, rows as any)));
  }));

  app.post('/api/circles', auth, guard(async (req, res) => {
    const parsed = svc.parseCircle(req.body, false);
    if ('error' in parsed) return res.status(400).json({ error: parsed.error });
    const [row] = await db!.insert(prospectCircles).values({ ...(parsed.value as any), profileId: req.userId }).returning();
    res.status(201).json(svc.circleSummary(row, []));
  }));

  app.patch('/api/circles/:id', auth, guard(async (req, res) => {
    const id = idParam(req, res);
    if (!id) return;
    const parsed = svc.parseCircle(req.body, true);
    if ('error' in parsed) return res.status(400).json({ error: parsed.error });
    if (Object.keys(parsed.value).length === 0) return res.status(400).json({ error: 'Nothing to update' });
    const [row] = await db!
      .update(prospectCircles)
      .set({ ...parsed.value, updatedAt: new Date() })
      .where(and(eq(prospectCircles.id, id), eq(prospectCircles.profileId, req.userId)))
      .returning();
    if (!row) return res.status(404).json({ error: 'Circle not found' });
    const members = await db!.select().from(prospects).where(and(eq(prospects.profileId, req.userId), eq(prospects.circleId, id)));
    res.json(svc.circleSummary(row, members as any));
  }));

  // Deleting a circle keeps its prospects (they just leave the circle)
  app.delete('/api/circles/:id', auth, guard(async (req, res) => {
    const id = idParam(req, res);
    if (!id) return;
    const removed = await db!.delete(prospectCircles).where(and(eq(prospectCircles.id, id), eq(prospectCircles.profileId, req.userId))).returning({ id: prospectCircles.id });
    if (!removed.length) return res.status(404).json({ error: 'Circle not found' });
    res.json({ success: true });
  }));

  // ---- Stats ----
  app.get('/api/prospecting/stats', auth, guard(async (req, res) => {
    const rows = await db!.select().from(prospects).where(eq(prospects.profileId, req.userId));
    const circles = await db!.select({ id: prospectCircles.id }).from(prospectCircles).where(eq(prospectCircles.profileId, req.userId));
    res.json(svc.prospectStats(rows as any, circles.length));
  }));
}
