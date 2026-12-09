import { describe, it, expect, vi, beforeEach } from 'vitest';
import express from 'express';
import request from 'supertest';
import { registerProspectingRoutes } from '../prospecting';
import {
  circleSummary,
  growth,
  parseCircle,
  parseProspect,
  prospectStats,
} from '../../services/prospecting';

const ME = '11111111-1111-4111-8111-111111111111';
const CIRCLE = '33333333-3333-4333-8333-333333333333';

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
        if (prop === 'then') return (resolve: (v: unknown) => void) => resolve(queue.shift() ?? []);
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
  registerProspectingRoutes(a);
  return a;
};
const authed = (r: request.Test) => r.set('Authorization', 'Bearer x');
const row = (over: any = {}) => ({
  id: CIRCLE,
  name: 'Ann',
  company: 'Acme',
  title: 'CTO',
  location: 'Austin',
  industry: 'Technology',
  connections: 10,
  engagement: '0.500',
  status: 'prospect',
  socialProfiles: {},
  circleId: null,
  lastActivityAt: null,
  createdAt: new Date('2026-12-01T00:00:00Z'),
  ...over,
});

beforeEach(() => {
  queue.length = 0;
});

describe('prospecting routes', () => {
  it.each([
    ['get', '/api/prospects'],
    ['post', '/api/prospects'],
    ['patch', `/api/prospects/${CIRCLE}`],
    ['delete', `/api/prospects/${CIRCLE}`],
    ['get', '/api/circles'],
    ['post', '/api/circles'],
    ['patch', `/api/circles/${CIRCLE}`],
    ['delete', `/api/circles/${CIRCLE}`],
    ['get', '/api/prospecting/stats'],
  ])('%s %s needs a login', async (method, url) => {
    expect((await (request(app()) as any)[method](url).send({})).status).toBe(401);
  });

  it('lists prospects in the page shape (engagement as a number)', async () => {
    queue.push([row()]);
    const res = await authed(request(app()).get('/api/prospects'));
    expect(res.body[0]).toMatchObject({
      name: 'Ann',
      engagement: 0.5,
      status: 'prospect',
      socialProfiles: {},
    });
    expect(typeof res.body[0].lastActivity).toBe('string');
  });

  it('creates a prospect', async () => {
    queue.push([row()]);
    const res = await authed(request(app()).post('/api/prospects')).send({
      name: 'Ann',
      company: 'Acme',
    });
    expect(res.status).toBe(201);
  });

  it.each([
    [{}],
    [{ name: ' ' }],
    [{ name: 'A', status: 'won' }],
    [{ name: 'A', engagement: 2 }],
    [{ name: 'A', connections: -1 }],
    [{ name: 'A', circleId: 'nope' }],
    [{ name: 'A', socialProfiles: [] }],
  ])('rejects invalid prospect %j', async (body) => {
    expect((await authed(request(app()).post('/api/prospects')).send(body)).status).toBe(400);
  });

  it("will not put a prospect in someone else's circle", async () => {
    queue.push([]); // circle lookup finds nothing for this user
    const res = await authed(request(app()).post('/api/prospects')).send({
      name: 'A',
      circleId: CIRCLE,
    });
    expect(res.status).toBe(404);
  });

  it('404s for a prospect that is not yours, and rejects a bad id', async () => {
    queue.push([]);
    expect(
      (await authed(request(app()).patch(`/api/prospects/${CIRCLE}`)).send({ status: 'engaged' }))
        .status
    ).toBe(404);
    queue.push([]);
    expect((await authed(request(app()).delete(`/api/prospects/${CIRCLE}`))).status).toBe(404);
    expect((await authed(request(app()).delete('/api/prospects/abc'))).status).toBe(400);
    expect((await authed(request(app()).patch(`/api/prospects/${CIRCLE}`)).send({})).status).toBe(
      400
    );
  });

  it('creates a circle and reports it with no members', async () => {
    queue.push([{ id: CIRCLE, name: 'Founders', industries: ['Technology'] }]);
    const res = await authed(request(app()).post('/api/circles')).send({
      name: 'Founders',
      industries: ['Technology', 'Technology'],
    });
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({
      name: 'Founders',
      members: 0,
      connections: 0,
      engagement: 0,
      growth: null,
    });
  });

  it('rejects an invalid circle', async () => {
    expect((await authed(request(app()).post('/api/circles')).send({})).status).toBe(400);
    expect(
      (await authed(request(app()).post('/api/circles')).send({ name: 'x', industries: 'tech' }))
        .status
    ).toBe(400);
  });

  it('computes circles and stats from the rows', async () => {
    const now = new Date();
    queue.push(
      [{ id: CIRCLE, name: 'Founders', industries: [] }],
      [
        row({ circleId: CIRCLE, connections: 10, engagement: '0.500', createdAt: now }),
        row({
          id: 'x',
          circleId: CIRCLE,
          connections: 30,
          engagement: '0.100',
          status: 'converted',
          createdAt: now,
        }),
      ]
    );
    const circles = await authed(request(app()).get('/api/circles'));
    expect(circles.body[0]).toMatchObject({ members: 2, connections: 40 });
    expect(circles.body[0].engagement).toBeCloseTo(0.3);

    queue.push([row({ status: 'converted' }), row({ status: 'prospect' })], [{ id: CIRCLE }]);
    const stats = await authed(request(app()).get('/api/prospecting/stats'));
    expect(stats.body).toMatchObject({ totalProspects: 2, activeCircles: 1, conversionRate: 0.5 });
    expect(stats.body.aiAccuracy).toBeNull();
  });
});

describe('prospecting service', () => {
  const day = 24 * 60 * 60 * 1000;
  const now = new Date('2026-12-01T00:00:00Z');
  const at = (daysAgo: number) => ({ createdAt: new Date(now.getTime() - daysAgo * day) });

  it('has no growth figure without an earlier period', () => {
    expect(growth([at(1), at(2)], now)).toBeNull();
  });

  it('compares the last 30 days with the 30 before', () => {
    expect(growth([at(1), at(2), at(3), at(40)], now)).toBe(2); // 3 vs 1
  });

  it('gives zeroes for no data', () => {
    expect(prospectStats([], 0, now)).toEqual({
      totalProspects: 0,
      activeCircles: 0,
      conversionRate: 0,
      engagementRate: 0,
      monthlyGrowth: null,
      aiAccuracy: null,
    });
  });

  it("summarises only a circle's own members", () => {
    const rows: any[] = [
      { status: 'prospect', connections: 5, engagement: '0.2', circleId: 'a', ...at(1) },
      { status: 'prospect', connections: 7, engagement: '0.4', circleId: 'b', ...at(1) },
    ];
    expect(circleSummary({ id: 'a', name: 'A', industries: [] }, rows, now)).toMatchObject({
      members: 1,
      connections: 5,
      engagement: 0.2,
    });
  });

  it('trims, de-duplicates industries and keeps only known social links', () => {
    expect(parseCircle({ name: ' X ', industries: [' Tech ', 'Tech', ''] }, false)).toEqual({
      value: { name: 'X', industries: ['Tech'] },
    });
    expect(
      parseProspect({ name: 'A', socialProfiles: { linkedin: 'l', evil: 'e' } }, false)
    ).toMatchObject({ value: { socialProfiles: { linkedin: 'l' } } });
  });
});
