import type { Express, Request, Response } from 'express';
import { and, asc, eq, inArray, ne, sql } from 'drizzle-orm';
import { requireAdmin, requireAuth } from './auth';
import { db } from '../db';
import { features, userFeatures, packageFeatures, userEntitlements, profiles } from '../../shared/schema';
import * as fm from '../services/featureManagement';

// Feature management for super admins: the feature catalog, which features each package includes, and
// per-user overrides. Any signed-in user can ask whether they have one feature (/api/features/check).
const noDb = (res: Response) => res.status(503).json({ error: 'Database not configured' });
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const PACKAGE = /^[a-z0-9_]{1,40}$/;

const asId = (v: unknown) => {
  const n = Number(v);
  return Number.isInteger(n) && n > 0 ? n : null;
};

// The API calls the catalog's `config` column "metadata"
const toApiFeature = (f: typeof features.$inferSelect) => ({
  id: f.id,
  featureKey: f.featureKey,
  name: f.name,
  description: f.description,
  category: f.category,
  isEnabled: f.isEnabled,
  dependsOn: f.dependsOn,
  metadata: f.config,
  createdAt: f.createdAt,
  updatedAt: f.updatedAt,
});

const isUniqueViolation = (e: any) => e?.code === '23505' || /duplicate key|unique/i.test(e?.message || '');

async function loadEffective(userId: string) {
  const catalog = await db!.select().from(features).orderBy(asc(features.name));
  const [ent] = await db!
    .select({ package: userEntitlements.package })
    .from(userEntitlements)
    .where(eq(userEntitlements.userId, userId))
    .limit(1);
  const packageKeys = ent?.package
    ? (
        await db!
          .select({ key: packageFeatures.featureKey })
          .from(packageFeatures)
          .where(and(eq(packageFeatures.package, ent.package), eq(packageFeatures.enabled, true)))
      ).map((r) => r.key)
    : [];
  const overrides = await db!.select().from(userFeatures).where(eq(userFeatures.userId, userId));
  return fm.effectiveFeatures({
    catalog,
    packageKeys,
    overrides: overrides.map((o) => ({
      id: o.id,
      featureId: o.featureId,
      enabled: o.isEnabled ?? false,
      expiresAt: o.expiresAt,
      grantedBy: o.grantedBy,
      grantedAt: o.grantedAt,
    })),
  });
}

export function registerFeatureManagementRoutes(app: Express): void {
  const guard = (h: (req: Request, res: Response) => Promise<unknown>) => async (req: Request, res: Response) => {
    try {
      if (!db) return noDb(res);
      await h(req, res);
    } catch (error) {
      console.error('Feature management error:', error);
      if (!res.headersSent) res.status(500).json({ error: 'Request failed' });
    }
  };

  // ---- Catalog ----
  app.get('/api/admin/features', requireAdmin, guard(async (req, res) => {
    const conditions = [];
    if (typeof req.query.category === 'string') conditions.push(eq(features.category, req.query.category));
    if (req.query.isEnabled === 'true' || req.query.isEnabled === 'false') {
      conditions.push(eq(features.isEnabled, req.query.isEnabled === 'true'));
    }
    const rows = await db!.select().from(features).where(conditions.length ? and(...conditions) : undefined).orderBy(asc(features.name));
    res.json(rows.map(toApiFeature));
  }));

  // How many users have an active override per feature (registered before /:id)
  app.get('/api/admin/features/usage', requireAdmin, guard(async (_req, res) => {
    const rows = await db!
      .select({ featureId: userFeatures.featureId, users: sql<number>`count(*)::int` })
      .from(userFeatures)
      .groupBy(userFeatures.featureId);
    res.json(rows);
  }));

  app.get('/api/admin/features/:id', requireAdmin, guard(async (req, res) => {
    const id = asId(req.params.id);
    if (!id) return res.status(400).json({ error: 'Invalid feature id' });
    const [row] = await db!.select().from(features).where(eq(features.id, id));
    if (!row) return res.status(404).json({ error: 'Feature not found' });
    res.json(toApiFeature(row));
  }));

  app.post('/api/admin/features', requireAdmin, guard(async (req, res) => {
    const parsed = fm.parseFeature(req.body, false);
    if ('error' in parsed) return res.status(400).json({ error: parsed.error });
    try {
      const [row] = await db!.insert(features).values(parsed.value as any).returning();
      res.status(201).json(toApiFeature(row));
    } catch (e) {
      if (isUniqueViolation(e)) return res.status(409).json({ error: 'A feature with that key or name already exists' });
      throw e;
    }
  }));

  app.patch('/api/admin/features/:id', requireAdmin, guard(async (req, res) => {
    const id = asId(req.params.id);
    if (!id) return res.status(400).json({ error: 'Invalid feature id' });
    const parsed = fm.parseFeature(req.body, true);
    if ('error' in parsed) return res.status(400).json({ error: parsed.error });
    if (Object.keys(parsed.value).length === 0) return res.status(400).json({ error: 'Nothing to update' });
    try {
      const [row] = await db!.update(features).set({ ...parsed.value, updatedAt: new Date() } as any).where(eq(features.id, id)).returning();
      if (!row) return res.status(404).json({ error: 'Feature not found' });
      res.json(toApiFeature(row));
    } catch (e) {
      if (isUniqueViolation(e)) return res.status(409).json({ error: 'A feature with that key or name already exists' });
      throw e;
    }
  }));

  app.delete('/api/admin/features/:id', requireAdmin, guard(async (req, res) => {
    const id = asId(req.params.id);
    if (!id) return res.status(400).json({ error: 'Invalid feature id' });
    const [row] = await db!.select().from(features).where(eq(features.id, id));
    if (!row) return res.status(404).json({ error: 'Feature not found' });
    await db!.delete(userFeatures).where(eq(userFeatures.featureId, id));
    if (row.featureKey) await db!.delete(packageFeatures).where(and(eq(packageFeatures.featureKey, row.featureKey), ne(packageFeatures.featureKey, '*')));
    await db!.delete(features).where(eq(features.id, id));
    res.json({ success: true });
  }));

  // ---- Which features each package includes ----
  app.get('/api/admin/tier-features/:tier', requireAdmin, guard(async (req, res) => {
    const tier = req.params.tier;
    if (!PACKAGE.test(tier)) return res.status(400).json({ error: 'Invalid package' });
    const rows = await db!
      .select({ id: packageFeatures.id, featureKey: packageFeatures.featureKey, featureId: features.id, name: features.name, description: features.description, category: features.category, isEnabled: features.isEnabled })
      .from(packageFeatures)
      .innerJoin(features, eq(features.featureKey, packageFeatures.featureKey))
      .where(and(eq(packageFeatures.package, tier), eq(packageFeatures.enabled, true)));
    res.json(rows.map((r) => ({ ...r, productTier: tier, includedByDefault: true })));
  }));

  app.post('/api/admin/tier-features/:tier', requireAdmin, guard(async (req, res) => {
    const tier = req.params.tier;
    if (!PACKAGE.test(tier)) return res.status(400).json({ error: 'Invalid package' });
    const ids = req.body?.featureIds;
    if (!Array.isArray(ids) || !ids.every((i: unknown) => asId(i))) {
      return res.status(400).json({ error: 'featureIds must be a list of feature ids' });
    }
    const wanted = ids.length
      ? await db!.select({ key: features.featureKey }).from(features).where(inArray(features.id, ids.map(Number)))
      : [];
    const keys = wanted.map((w) => w.key).filter((k): k is string => !!k);
    await db!.transaction(async (tx) => {
      // The '*' (everything) row of a package is not managed here
      await tx.delete(packageFeatures).where(and(eq(packageFeatures.package, tier), ne(packageFeatures.featureKey, '*')));
      if (keys.length) await tx.insert(packageFeatures).values(keys.map((featureKey) => ({ package: tier, featureKey })));
    });
    res.json({ package: tier, featureIds: ids.map(Number) });
  }));

  // ---- Per-user overrides ----
  const userId = (req: Request, res: Response) => {
    const id = req.params.userId;
    if (!UUID.test(id)) {
      res.status(400).json({ error: 'Invalid user id' });
      return null;
    }
    return id;
  };

  app.get('/api/admin/users/:userId/features/effective', requireAdmin, guard(async (req, res) => {
    const id = userId(req, res);
    if (!id) return;
    res.json(await loadEffective(id));
  }));

  app.get('/api/admin/users/:userId/features', requireAdmin, guard(async (req, res) => {
    const id = userId(req, res);
    if (!id) return;
    const rows = await db!
      .select({ o: userFeatures, f: features })
      .from(userFeatures)
      .innerJoin(features, eq(features.id, userFeatures.featureId))
      .where(eq(userFeatures.userId, id));
    res.json(rows.map(({ o, f }) => ({
      id: o.id, profileId: o.userId, featureId: o.featureId, enabled: o.isEnabled, expiresAt: o.expiresAt,
      grantedBy: o.grantedBy, grantedAt: o.grantedAt, featureKey: f.featureKey, name: f.name,
      description: f.description, category: f.category,
    })));
  }));

  app.post('/api/admin/users/:userId/features', requireAdmin, guard(async (req: any, res) => {
    const id = userId(req, res);
    if (!id) return;
    const featureId = asId(req.body?.featureId);
    if (!featureId) return res.status(400).json({ error: 'featureId is required' });
    if (typeof req.body?.enabled !== 'boolean') return res.status(400).json({ error: 'enabled must be true or false' });
    let expiresAt: Date | null = null;
    if (req.body.expiresAt) {
      expiresAt = new Date(req.body.expiresAt);
      if (Number.isNaN(expiresAt.getTime()) || expiresAt.getTime() <= Date.now()) {
        return res.status(400).json({ error: 'expiresAt must be a date in the future' });
      }
    }
    const [target] = await db!.select({ id: profiles.id }).from(profiles).where(eq(profiles.id, id));
    if (!target) return res.status(404).json({ error: 'User not found' });
    const [feature] = await db!.select({ id: features.id }).from(features).where(eq(features.id, featureId));
    if (!feature) return res.status(404).json({ error: 'Feature not found' });

    const values = { userId: id, featureId, isEnabled: req.body.enabled, expiresAt, grantedBy: req.userId ?? null, grantedAt: new Date(), updatedAt: new Date() };
    const [row] = await db!
      .insert(userFeatures)
      .values(values)
      .onConflictDoUpdate({ target: [userFeatures.userId, userFeatures.featureId], set: values })
      .returning();
    res.status(201).json(row);
  }));

  app.delete('/api/admin/users/:userId/features/:featureId', requireAdmin, guard(async (req, res) => {
    const id = userId(req, res);
    const featureId = asId(req.params.featureId);
    if (!id) return;
    if (!featureId) return res.status(400).json({ error: 'Invalid feature id' });
    const removed = await db!.delete(userFeatures).where(and(eq(userFeatures.userId, id), eq(userFeatures.featureId, featureId))).returning({ id: userFeatures.id });
    if (!removed.length) return res.status(404).json({ error: 'Override not found' });
    res.json({ success: true });
  }));

  // ---- Does the signed-in user have this feature? ----
  app.get('/api/features/check/:featureKey', requireAuth({ checkEntitlement: false }), guard(async (req: any, res) => {
    const featureKey = req.params.featureKey;
    const effective = await loadEffective(req.userId);
    const feature = effective.find((f) => f.featureKey === featureKey) ?? null;
    res.json({ hasAccess: !!feature?.enabled, feature });
  }));
}
