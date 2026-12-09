import { describe, it, expect, vi, beforeEach } from 'vitest';
import express from 'express';
import request from 'supertest';
import { registerVoiceProfileRoutes } from '../voiceProfiles';
import { parseVoiceProfile, voiceStats } from '../../services/voiceProfiles';

const ME = '11111111-1111-4111-8111-111111111111';
const ID = '44444444-4444-4444-8444-444444444444';

vi.mock('../auth', () => ({
  requireAuth: () => (req: any, res: any, next: any) => {
    if (!req.headers.authorization) return res.status(401).json({ error: 'Unauthorized' });
    req.userId = ME;
    next();
  },
}));
const { queue, mockDb } = vi.hoisted(() => {
  const queue: unknown[] = [];
  const chain: any = new Proxy(
    {},
    {
      get(_t, prop) {
        if (prop === 'then') return (r: (v: unknown) => void) => r(queue.shift() ?? []);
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
  registerVoiceProfileRoutes(a);
  return a;
};
const authed = (r: request.Test) => r.set('Authorization', 'Bearer x');
const row = (o: any = {}) => ({
  id: ID,
  name: 'Warm',
  description: '',
  voiceType: 'female',
  language: 'english',
  accent: 'neutral',
  age: 'adult',
  personality: 'friendly',
  useCase: 'business',
  status: 'active',
  usageCount: 0,
  lastUsedAt: null,
  createdAt: new Date('2026-12-01T00:00:00Z'),
  ...o,
});
beforeEach(() => {
  queue.length = 0;
});

describe('voice profile routes', () => {
  it.each([
    ['get', '/api/voice/profiles'],
    ['post', '/api/voice/profiles'],
    ['patch', `/api/voice/profiles/${ID}`],
    ['delete', `/api/voice/profiles/${ID}`],
    ['post', `/api/voice/profiles/${ID}/use`],
    ['get', '/api/voice/stats'],
  ])('%s %s needs a login', async (m, u) => {
    expect((await (request(app()) as any)[m](u).send({})).status).toBe(401);
  });

  it('lists in the page shape', async () => {
    queue.push([row()]);
    const res = await authed(request(app()).get('/api/voice/profiles'));
    expect(res.body[0]).toMatchObject({ name: 'Warm', voiceType: 'female', status: 'active' });
    expect(res.body[0]).toMatchObject({ usageCount: 0, quality: null });
  });

  it('creates', async () => {
    queue.push([row()]);
    expect(
      (
        await authed(request(app()).post('/api/voice/profiles')).send({
          name: 'Warm',
          voiceType: 'female',
        })
      ).status
    ).toBe(201);
  });

  it.each([
    [{}],
    [{ name: 'x', voiceType: 'robot' }],
    [{ name: 'x', status: 'deleted' }],
    [{ name: 'x', language: 5 }],
  ])('rejects %j', async (b) => {
    expect((await authed(request(app()).post('/api/voice/profiles')).send(b)).status).toBe(400);
  });

  it('404s for a profile that is not yours; 400 for bad id or empty patch', async () => {
    queue.push([]);
    expect(
      (await authed(request(app()).patch(`/api/voice/profiles/${ID}`)).send({ status: 'inactive' }))
        .status
    ).toBe(404);
    queue.push([]);
    expect((await authed(request(app()).delete(`/api/voice/profiles/${ID}`))).status).toBe(404);
    expect((await authed(request(app()).delete('/api/voice/profiles/x'))).status).toBe(400);
    expect((await authed(request(app()).patch(`/api/voice/profiles/${ID}`)).send({})).status).toBe(
      400
    );
  });

  it('computes stats from the rows', async () => {
    queue.push([
      row(),
      row({ status: 'inactive', language: 'English' }),
      row({ language: 'spanish' }),
    ]);
    const res = await authed(request(app()).get('/api/voice/stats'));
    expect(res.body).toMatchObject({
      totalProfiles: 3,
      activeProfiles: 2,
      languageSupport: 2,
      monthlyGrowth: null,
      averageQuality: null,
    });
  });

  it('records a use and reports the most used profile', async () => {
    queue.push([row({ usageCount: 1, lastUsedAt: new Date() })]);
    const res = await authed(request(app()).post(`/api/voice/profiles/${ID}/use`));
    expect(res.status).toBe(200);
    expect(res.body.usageCount).toBe(1);
    queue.push([]);
    expect((await authed(request(app()).post(`/api/voice/profiles/${ID}/use`))).status).toBe(404);
    queue.push([row({ name: 'A', usageCount: 2 }), row({ name: 'B', usageCount: 9 })]);
    const stats = await authed(request(app()).get('/api/voice/stats'));
    expect(stats.body).toMatchObject({ totalUsage: 11, mostUsedProfile: 'B' });
  });
});

describe('voice service', () => {
  it('partial parse keeps only what was sent', () => {
    expect(parseVoiceProfile({ status: 'training' }, true)).toEqual({
      value: { status: 'training' },
    });
  });
  it('stats of nothing', () => {
    expect(voiceStats([])).toMatchObject({
      totalProfiles: 0,
      activeProfiles: 0,
      totalUsage: 0,
      mostUsedProfile: '-',
      languageSupport: 0,
      monthlyGrowth: null,
    });
  });
});
