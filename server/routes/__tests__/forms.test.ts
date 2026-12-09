import { describe, it, expect, vi, beforeEach } from 'vitest';
import express from 'express';
import request from 'supertest';
import { registerFormRoutes } from '../forms';
import {
  formStats,
  formSummary,
  parseFields,
  parseForm,
  validateAnswers,
} from '../../services/forms';

const ME = '11111111-1111-4111-8111-111111111111';
const ID = '55555555-5555-4555-8555-555555555555';

vi.mock('../auth', () => ({
  requireAuth: () => (req: any, res: any, next: any) => {
    if (!req.headers.authorization) return res.status(401).json({ error: 'Unauthorized' });
    req.userId = ME;
    next();
  },
}));
vi.mock('../../middleware/rateLimit', () => ({
  apiLimiter: (_q: any, _s: any, next: any) => next(),
}));
const { queue, inserted, mockDb } = vi.hoisted(() => {
  const queue: unknown[] = [];
  const inserted: unknown[] = [];
  const chain: any = new Proxy(
    {},
    {
      get(_t, prop) {
        if (prop === 'then') return (r: (v: unknown) => void) => r(queue.shift() ?? []);
        if (prop === 'values')
          return (v: unknown) => {
            inserted.push(v);
            return chain;
          };
        return () => chain;
      },
    }
  );
  return { queue, inserted, mockDb: chain };
});
vi.mock('../../db', () => ({ db: mockDb }));

const app = () => {
  const a = express();
  a.use(express.json());
  registerFormRoutes(a);
  return a;
};
const authed = (r: request.Test) => r.set('Authorization', 'Bearer x');
const fields = [
  { id: 'n', type: 'text', label: 'Name', required: true },
  { id: 'c', type: 'select', label: 'Colour', required: false, options: ['red', 'blue'] },
];
const form = (o: any = {}) => ({
  id: ID,
  title: 'Survey',
  description: '',
  status: 'published',
  fields,
  createdAt: new Date('2026-12-01T00:00:00Z'),
  updatedAt: new Date('2026-12-01T00:00:00Z'),
  ...o,
});
beforeEach(() => {
  queue.length = 0;
  inserted.length = 0;
});

describe('forms routes: owner', () => {
  it.each([
    ['get', '/api/forms'],
    ['post', '/api/forms'],
    ['get', '/api/forms/stats'],
    ['patch', `/api/forms/${ID}`],
    ['delete', `/api/forms/${ID}`],
    ['post', `/api/forms/${ID}/duplicate`],
    ['get', `/api/forms/${ID}/responses`],
  ])('%s %s needs a login', async (m, u) => {
    expect((await (request(app()) as any)[m](u).send({})).status).toBe(401);
  });

  it('lists forms with response counts and completion rate', async () => {
    queue.push(
      [form()],
      [
        { formId: ID, completed: true, createdAt: new Date() },
        { formId: ID, completed: false, createdAt: new Date() },
      ]
    );
    const res = await authed(request(app()).get('/api/forms'));
    expect(res.body[0]).toMatchObject({ title: 'Survey', responses: 2, completionRate: 0.5 });
  });

  it('creates a form and generates field ids', async () => {
    queue.push([form()]);
    const res = await authed(request(app()).post('/api/forms')).send({
      title: 'Survey',
      fields: [{ type: 'text', label: 'Name' }],
    });
    expect(res.status).toBe(201);
    const values: any = inserted[0];
    expect(values.fields[0].id).toMatch(/[0-9a-f-]{36}/);
    expect(values.profileId).toBe(ME);
  });

  it.each([
    [{}],
    [{ title: 'x', status: 'live' }],
    [{ title: 'x', fields: [{ type: 'text' }] }],
    [{ title: 'x', fields: [{ type: 'select', label: 'A' }] }],
    [{ title: 'x', fields: [{ type: 'video', label: 'A' }] }],
  ])('rejects invalid form %j', async (b) => {
    expect((await authed(request(app()).post('/api/forms')).send(b)).status).toBe(400);
  });

  it('404s for a form that is not yours and 400s for a bad id', async () => {
    queue.push([]);
    expect(
      (await authed(request(app()).patch(`/api/forms/${ID}`)).send({ status: 'archived' })).status
    ).toBe(404);
    queue.push([]);
    expect((await authed(request(app()).delete(`/api/forms/${ID}`))).status).toBe(404);
    queue.push([]);
    expect((await authed(request(app()).post(`/api/forms/${ID}/duplicate`))).status).toBe(404);
    expect((await authed(request(app()).delete('/api/forms/x'))).status).toBe(400);
    expect((await authed(request(app()).patch(`/api/forms/${ID}`)).send({})).status).toBe(400);
  });

  it('duplicates a form as a draft', async () => {
    queue.push([form()], [form({ title: 'Survey (copy)', status: 'draft' })]);
    const res = await authed(request(app()).post(`/api/forms/${ID}/duplicate`));
    expect(res.status).toBe(201);
    expect((inserted[0] as any).status).toBe('draft');
  });

  it('computes stats from forms and responses', async () => {
    queue.push(
      [form(), form({ id: 'b', status: 'draft' })],
      [{ formId: ID, completed: true, createdAt: new Date() }]
    );
    const res = await authed(request(app()).get('/api/forms/stats'));
    expect(res.body).toMatchObject({
      totalForms: 2,
      activeForms: 1,
      totalResponses: 1,
      averageCompletionRate: 1,
      aiOptimizationScore: null,
    });
    expect(res.body.trends.thisWeek).toBe(1);
  });
});

describe('forms routes: public', () => {
  it('shows only published forms, without the owner id', async () => {
    queue.push([form()]);
    const res = await request(app()).get(`/api/public/forms/${ID}`);
    expect(res.status).toBe(200);
    expect(Object.keys(res.body).sort()).toEqual(['description', 'fields', 'id', 'title']);
    queue.push([]);
    expect((await request(app()).get(`/api/public/forms/${ID}`)).status).toBe(404);
  });

  it('stores a valid response', async () => {
    queue.push([form()], []);
    const res = await request(app())
      .post(`/api/public/forms/${ID}/responses`)
      .send({ answers: { n: 'Ann', c: 'red' } });
    expect(res.status).toBe(201);
    expect(inserted[0]).toMatchObject({
      formId: ID,
      completed: true,
      answers: { n: 'Ann', c: 'red' },
    });
  });

  it.each([
    [{ answers: {} }],
    [{ answers: { n: 'Ann', c: 'green' } }],
    [{ answers: { n: 'Ann', zzz: 'x' } }],
    [{}],
    [{ answers: [] }],
  ])('rejects invalid answers %j', async (b) => {
    queue.push([form()]);
    expect((await request(app()).post(`/api/public/forms/${ID}/responses`).send(b)).status).toBe(
      400
    );
    expect(inserted).toHaveLength(0);
  });

  it('refuses answers for an unpublished form', async () => {
    queue.push([]);
    expect(
      (
        await request(app())
          .post(`/api/public/forms/${ID}/responses`)
          .send({ answers: { n: 'A' } })
      ).status
    ).toBe(404);
  });
});

describe('forms service', () => {
  it('validates answer types', () => {
    const f: any = [
      { id: 'e', type: 'email', label: 'Email', required: true },
      { id: 'r', type: 'rating', label: 'Rate', required: false },
      { id: 'k', type: 'checkbox', label: 'Pick', required: false, options: ['a', 'b'] },
    ];
    expect(validateAnswers(f, { e: 'bad' })).toHaveProperty('error');
    expect(validateAnswers(f, { e: 'a@b.co', r: 6 })).toHaveProperty('error');
    expect(validateAnswers(f, { e: 'a@b.co', k: ['z'] })).toHaveProperty('error');
    expect(validateAnswers(f, { e: 'a@b.co' })).toMatchObject({ completed: false });
    expect(validateAnswers(f, { e: 'a@b.co', r: 5, k: ['a'] })).toMatchObject({ completed: true });
  });

  it('parseFields rejects duplicate ids', () => {
    expect(
      parseFields([
        { id: 'x', type: 'text', label: 'A' },
        { id: 'x', type: 'text', label: 'B' },
      ])
    ).toHaveProperty('error');
  });

  it('keeps only what was sent when partial', () => {
    expect(parseForm({ status: 'archived' }, true)).toEqual({ value: { status: 'archived' } });
  });

  it('stats and summary of nothing', () => {
    expect(formStats([], [])).toMatchObject({
      totalForms: 0,
      totalResponses: 0,
      averageCompletionRate: 0,
      monthlyGrowth: null,
    });
    expect(formSummary({ id: 'a', fields: [] }, [])).toEqual({ responses: 0, completionRate: 0 });
  });

  it('counts this and last week separately', () => {
    const now = new Date('2026-12-15T00:00:00Z');
    const at = (d: number) => ({
      formId: 'a',
      completed: true,
      createdAt: new Date(now.getTime() - d * 86400000),
    });
    const s = formStats([], [at(1), at(2), at(9), at(40)], now);
    expect(s.trends).toEqual({ thisWeek: 2, lastWeek: 1, thisMonth: 3, lastMonth: 1 });
  });
});
