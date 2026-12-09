import type { Express, Request, Response } from 'express';
import { and, desc, eq, sql } from 'drizzle-orm';
import { requireAuth } from './auth';
import { db } from '../db';
import { voiceProfiles } from '../../shared/schema';
import * as svc from '../services/voiceProfiles';

// Voice Profiles: saved voice settings. Nothing here generates audio; this stores the settings only.
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const toApi = (v: typeof voiceProfiles.$inferSelect) => ({
  id: v.id,
  name: v.name,
  description: v.description,
  voiceType: v.voiceType,
  language: v.language,
  accent: v.accent,
  age: v.age,
  personality: v.personality,
  useCase: v.useCase,
  status: v.status,
  createdDate: v.createdAt.toISOString(),
  lastUsed: (v.lastUsedAt ?? v.createdAt).toISOString(),
  usageCount: v.usageCount,
  quality: null,
});

export function registerVoiceProfileRoutes(app: Express): void {
  const auth = requireAuth({ checkEntitlement: false });
  const guard =
    (h: (req: any, res: Response) => Promise<unknown>) => async (req: Request, res: Response) => {
      try {
        if (!db) return res.status(503).json({ error: 'Database not configured' });
        await h(req, res);
      } catch (error) {
        console.error('Voice profiles error:', error);
        if (!res.headersSent) res.status(500).json({ error: 'Request failed' });
      }
    };

  app.get(
    '/api/voice/profiles',
    auth,
    guard(async (req, res) => {
      const rows = await db!
        .select()
        .from(voiceProfiles)
        .where(eq(voiceProfiles.profileId, req.userId))
        .orderBy(desc(voiceProfiles.createdAt));
      res.json(rows.map(toApi));
    })
  );

  app.post(
    '/api/voice/profiles',
    auth,
    guard(async (req, res) => {
      const parsed = svc.parseVoiceProfile(req.body, false);
      if ('error' in parsed) return res.status(400).json({ error: parsed.error });
      const [row] = await db!
        .insert(voiceProfiles)
        .values({ ...(parsed.value as any), profileId: req.userId })
        .returning();
      res.status(201).json(toApi(row));
    })
  );

  app.patch(
    '/api/voice/profiles/:id',
    auth,
    guard(async (req, res) => {
      if (!UUID.test(req.params.id)) return res.status(400).json({ error: 'Invalid id' });
      const parsed = svc.parseVoiceProfile(req.body, true);
      if ('error' in parsed) return res.status(400).json({ error: parsed.error });
      if (Object.keys(parsed.value).length === 0)
        return res.status(400).json({ error: 'Nothing to update' });
      const [row] = await db!
        .update(voiceProfiles)
        .set({ ...(parsed.value as any), updatedAt: new Date() })
        .where(and(eq(voiceProfiles.id, req.params.id), eq(voiceProfiles.profileId, req.userId)))
        .returning();
      if (!row) return res.status(404).json({ error: 'Voice profile not found' });
      res.json(toApi(row));
    })
  );

  app.delete(
    '/api/voice/profiles/:id',
    auth,
    guard(async (req, res) => {
      if (!UUID.test(req.params.id)) return res.status(400).json({ error: 'Invalid id' });
      const removed = await db!
        .delete(voiceProfiles)
        .where(and(eq(voiceProfiles.id, req.params.id), eq(voiceProfiles.profileId, req.userId)))
        .returning({ id: voiceProfiles.id });
      if (!removed.length) return res.status(404).json({ error: 'Voice profile not found' });
      res.json({ success: true });
    })
  );

  // Records one use of a profile (the Test button speaks a sample with it)
  app.post(
    '/api/voice/profiles/:id/use',
    auth,
    guard(async (req, res) => {
      if (!UUID.test(req.params.id)) return res.status(400).json({ error: 'Invalid id' });
      const [row] = await db!
        .update(voiceProfiles)
        .set({ usageCount: sql`${voiceProfiles.usageCount} + 1`, lastUsedAt: new Date() })
        .where(and(eq(voiceProfiles.id, req.params.id), eq(voiceProfiles.profileId, req.userId)))
        .returning();
      if (!row) return res.status(404).json({ error: 'Voice profile not found' });
      res.json(toApi(row));
    })
  );

  app.get(
    '/api/voice/stats',
    auth,
    guard(async (req, res) => {
      const rows = await db!
        .select()
        .from(voiceProfiles)
        .where(eq(voiceProfiles.profileId, req.userId));
      res.json(svc.voiceStats(rows));
    })
  );
}
