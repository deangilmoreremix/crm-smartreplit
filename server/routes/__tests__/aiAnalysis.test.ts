import { describe, it, expect, vi, beforeEach } from 'vitest';
import express from 'express';
import request from 'supertest';

vi.mock('../auth', () => ({
  requireAuth: () => (req: any, _res: any, next: any) => {
    req.userId = '11111111-1111-4111-8111-111111111111';
    next();
  },
}));
vi.mock('../../middleware/entitlements', () => ({
  requireEntitlement: () => (_req: any, _res: any, next: any) => next(),
}));

const { getKey, respondJson } = vi.hoisted(() => ({ getKey: vi.fn(), respondJson: vi.fn() }));
// getKey stands in for the per-user key lookup; the client itself is a stub (the app never sees a real SDK here)
vi.mock('../../services/userOpenAI', () => ({
  NO_KEY_MESSAGE: 'Add your OpenAI API key in Settings → API Keys to use AI features.',
  getUserOpenAIClient: async (userId: string) => {
    const key = await getKey(userId);
    return key ? { client: {}, model: 'gpt-6-luna', savedModel: key.model } : null;
  },
}));
vi.mock('../../services/openaiClient', () => ({
  createUserClient: () => ({}),
  respondJson,
  respondStream: vi.fn(),
  respondText: vi.fn(),
  respondWithTools: vi.fn(),
}));

import { registerAIRoutes } from '../ai';

const app = express();
app.use(express.json());
registerAIRoutes(app);

const cases = [
  { route: '/api/openai/kpi-analysis', ok: { summary: 'Revenue up', recommendations: ['Hire'] } },
  { route: '/api/openai/deal-intelligence', ok: { probability_score: 80, risk_level: 'low', recommendations: ['Close'] } },
  { route: '/api/openai/business-intelligence', ok: { market_insights: ['Growing'] } },
  { route: '/api/openai/smart-greeting', ok: { greeting: 'Hi', insight: 'Nice' } },
];

// These routes never return canned output: no key is a 400, a failed call is a 500.
describe.each(cases)('$route', ({ route, ok }) => {
  beforeEach(() => {
    getKey.mockReset();
    respondJson.mockReset();
  });

  it('success returns the AI data with source "openai"', async () => {
    getKey.mockResolvedValue({ apiKey: 'sk-test', model: null });
    respondJson.mockResolvedValue({ data: ok, model: 'gpt-test' });
    const res = await request(app).post(route).send({ timeOfDay: 'morning' });
    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ ...ok, source: 'openai', model: 'gpt-test' });
    expect(res.body.needsApiKey).toBeUndefined();
  });

  it('no key returns 400 with needsApiKey true and no canned data', async () => {
    getKey.mockResolvedValue(null);
    const res = await request(app).post(route).send({ timeOfDay: 'morning' });
    expect(res.status).toBe(400);
    expect(res.body).toMatchObject({ needsApiKey: true });
    expect(res.body.source).toBeUndefined();
    expect(respondJson).not.toHaveBeenCalled();
  });

  it('AI failure returns 500 with an error and no canned data', async () => {
    getKey.mockResolvedValue({ apiKey: 'sk-test', model: null });
    respondJson.mockRejectedValue(new Error('upstream exploded'));
    const res = await request(app).post(route).send({ timeOfDay: 'morning' });
    expect(res.status).toBe(500);
    expect(res.body).toEqual({ error: 'upstream exploded' });
  });

  it('a key lookup error is a 500, not a canned success', async () => {
    getKey.mockRejectedValue(new Error('db down'));
    const res = await request(app).post(route).send({ timeOfDay: 'morning' });
    expect(res.status).toBe(500);
    expect(res.body.source).toBeUndefined();
  });
});
