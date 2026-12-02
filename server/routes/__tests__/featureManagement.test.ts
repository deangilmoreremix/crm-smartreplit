import { describe, it, expect, vi, beforeEach } from 'vitest';
import express from 'express';
import request from 'supertest';
import { registerFeatureManagementRoutes } from '../featureManagement';
import { effectiveFeatures, parseFeature } from '../../services/featureManagement';

const ADMIN = '11111111-1111-4111-8111-111111111111';
const OTHER = '22222222-2222-4222-8222-222222222222';

// requireAdmin: only requests carrying "Bearer admin" pass. requireAuth: any bearer.
vi.mock('../auth', () => ({
  requireAdmin: (req: any, res: any, next: any) => {
    if (req.headers.authorization !== 'Bearer admin') return res.status(401).json({ error: 'Unauthorized' });
    req.userId = ADMIN;
    next();
  },
  requireAuth: () => (req: any, res: any, next: any) => {
    if (!req.headers.authorization) return res.status(401).json({ error: 'Unauthorized' });
    req.userId = ADMIN;
    next();
  },
}));

// Every drizzle call returns the same chain; awaiting it yields the next queued result.
const { queue, mockDb } = vi.hoisted(() => {
  const queue: unknown[] = [];
  const chain: any = new Proxy(
    {},
    {
      get(_t, prop) {
        if (prop === 'then') return (resolve: (v: unknown) => void) => resolve(queue.shift() ?? []);
        if (prop === 'transaction') return async (cb: (tx: unknown) => unknown) => cb(chain);
        return () => chain;
      },
    }
  );
  return { queue, mockDb: chain };
});
vi.mock('../../db', () => ({ db: mockDb }));

const app = () => {
  const a = express();
  a.use(express.json());
  registerFeatureManagementRoutes(a);
  return a;
};
const admin = (r: request.Test) => r.set('Authorization', 'Bearer admin');

beforeEach(() => {
  queue.length = 0;
});

describe('feature management: access', () => {
  it.each([
    ['get', '/api/admin/features'],
    ['post', '/api/admin/features'],
    ['patch', '/api/admin/features/1'],
    ['delete', '/api/admin/features/1'],
    ['get', '/api/admin/tier-features/regular'],
    ['post', '/api/admin/tier-features/regular'],
    ['get', `/api/admin/users/${OTHER}/features`],
    ['post', `/api/admin/users/${OTHER}/features`],
    ['delete', `/api/admin/users/${OTHER}/features/1`],
  ])('%s %s needs an admin', async (method, url) => {
    const res = await (request(app()) as any)[method](url).send({});
    expect(res.status).toBe(401);
  });

  it('feature check needs a signed-in user', async () => {
    expect((await request(app()).get('/api/features/check/ai_tools')).status).toBe(401);
  });
});

describe('feature management: catalog', () => {
  it('lists features in the API shape', async () => {
    queue.push([{ id: 1, featureKey: 'ai_tools', name: 'AI Tools', description: null, category: 'ai', isEnabled: true, dependsOn: [], config: { a: 1 }, createdAt: null, updatedAt: null }]);
    const res = await admin(request(app()).get('/api/admin/features'));
    expect(res.status).toBe(200);
    expect(res.body[0]).toMatchObject({ id: 1, featureKey: 'ai_tools', metadata: { a: 1 }, dependsOn: [] });
  });

  it('creates a feature', async () => {
    queue.push([{ id: 2, featureKey: 'forms', name: 'Forms', config: {}, dependsOn: [] }]);
    const res = await admin(request(app()).post('/api/admin/features')).send({ featureKey: 'forms', name: 'Forms' });
    expect(res.status).toBe(201);
    expect(res.body.featureKey).toBe('forms');
  });

  it.each([
    [{ name: 'No key' }],
    [{ featureKey: 'Bad Key', name: 'x' }],
    [{ featureKey: 'ok', name: '' }],
    [{ featureKey: 'ok', name: 'x', dependsOn: 'a' }],
  ])('rejects an invalid feature %j', async (body) => {
    const res = await admin(request(app()).post('/api/admin/features')).send(body);
    expect(res.status).toBe(400);
  });

  it('404s when updating or deleting an unknown feature', async () => {
    queue.push([]);
    expect((await admin(request(app()).patch('/api/admin/features/9')).send({ name: 'x' })).status).toBe(404);
    queue.push([]);
    expect((await admin(request(app()).delete('/api/admin/features/9'))).status).toBe(404);
  });

  it('rejects a bad id and an empty update', async () => {
    expect((await admin(request(app()).get('/api/admin/features/abc'))).status).toBe(400);
    expect((await admin(request(app()).patch('/api/admin/features/1')).send({})).status).toBe(400);
  });
});

describe('feature management: packages and overrides', () => {
  it('replaces the features of a package', async () => {
    queue.push([{ key: 'ai_tools' }, { key: 'contacts' }]);
    const res = await admin(request(app()).post('/api/admin/tier-features/regular')).send({ featureIds: [1, 2] });
    expect(res.status).toBe(200);
    expect(res.body.featureIds).toEqual([1, 2]);
  });

  it('rejects a bad package name or bad ids', async () => {
    expect((await admin(request(app()).post('/api/admin/tier-features/Bad Name!')).send({ featureIds: [] })).status).toBe(400);
    expect((await admin(request(app()).post('/api/admin/tier-features/regular')).send({ featureIds: ['x'] })).status).toBe(400);
  });

  it('validates a user override', async () => {
    const url = `/api/admin/users/${OTHER}/features`;
    expect((await admin(request(app()).post('/api/admin/users/not-a-uuid/features')).send({ featureId: 1, enabled: true })).status).toBe(400);
    expect((await admin(request(app()).post(url)).send({ enabled: true })).status).toBe(400);
    expect((await admin(request(app()).post(url)).send({ featureId: 1 })).status).toBe(400);
    expect((await admin(request(app()).post(url)).send({ featureId: 1, enabled: true, expiresAt: '2000-01-01' })).status).toBe(400);
  });

  it('creates an override for an existing user and feature', async () => {
    queue.push([{ id: OTHER }], [{ id: 1 }], [{ id: 5, userId: OTHER, featureId: 1, isEnabled: true }]);
    const res = await admin(request(app()).post(`/api/admin/users/${OTHER}/features`)).send({ featureId: 1, enabled: true });
    expect(res.status).toBe(201);
    expect(res.body.id).toBe(5);
  });

  it('404s for an unknown user, and when removing an override that does not exist', async () => {
    queue.push([]);
    expect((await admin(request(app()).post(`/api/admin/users/${OTHER}/features`)).send({ featureId: 1, enabled: true })).status).toBe(404);
    queue.push([]);
    expect((await admin(request(app()).delete(`/api/admin/users/${OTHER}/features/1`))).status).toBe(404);
  });

  it('answers the feature check from the effective features', async () => {
    queue.push(
      [{ id: 1, featureKey: 'ai_tools', name: 'AI', description: null, category: null, isEnabled: true }],
      [{ package: 'smartmarketer' }],
      [{ key: 'ai_tools' }],
      []
    );
    const res = await request(app()).get('/api/features/check/ai_tools').set('Authorization', 'Bearer x');
    expect(res.body).toMatchObject({ hasAccess: true, feature: { featureKey: 'ai_tools', source: 'tier' } });
  });
});

describe('effectiveFeatures', () => {
  const catalog = [
    { id: 1, featureKey: 'a', name: 'A', description: null, category: null, isEnabled: true },
    { id: 2, featureKey: 'b', name: 'B', description: null, category: null, isEnabled: true },
    { id: 3, featureKey: 'c', name: 'C', description: null, category: null, isEnabled: false },
  ];
  const now = new Date('2026-12-01T00:00:00Z');
  const on = (list: ReturnType<typeof effectiveFeatures>, id: number) => list.find((f) => f.featureId === id)!.enabled;

  it('uses the package features', () => {
    const r = effectiveFeatures({ catalog, packageKeys: ['a'], overrides: [], now });
    expect([on(r, 1), on(r, 2)]).toEqual([true, false]);
  });

  it('gives a "*" package every enabled feature, but never a disabled one', () => {
    const r = effectiveFeatures({ catalog, packageKeys: ['*'], overrides: [], now });
    expect([on(r, 1), on(r, 2), on(r, 3)]).toEqual([true, true, false]);
  });

  it('lets an override grant or revoke', () => {
    const mk = (featureId: number, enabled: boolean) => ({ id: featureId, featureId, enabled, expiresAt: null, grantedBy: null, grantedAt: null });
    const r = effectiveFeatures({ catalog, packageKeys: ['a'], overrides: [mk(1, false), mk(2, true)], now });
    expect([on(r, 1), on(r, 2)]).toEqual([false, true]);
    expect(r[0].source).toBe('override');
  });

  it('ignores an expired override', () => {
    const o = { id: 1, featureId: 1, enabled: false, expiresAt: new Date('2026-11-30T00:00:00Z'), grantedBy: null, grantedAt: null };
    const r = effectiveFeatures({ catalog, packageKeys: ['a'], overrides: [o], now });
    expect(on(r, 1)).toBe(true);
  });
});

describe('parseFeature', () => {
  it('maps metadata to config and keeps only what was sent when partial', () => {
    expect(parseFeature({ metadata: { x: 1 } }, true)).toEqual({ value: { config: { x: 1 } } });
  });
});
