import { describe, it, expect, vi } from 'vitest';
import { handleAIStream } from '../aiStream';

const request = (body: unknown, token = 'good') =>
  new Request('http://localhost/api/ai/stream', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(token ? { authorization: `Bearer ${token}` } : {}) },
    body: JSON.stringify(body),
  });

async function* events(list: any[]) {
  for (const e of list) yield e;
}

const deps = (create = vi.fn()) => ({
  verifyToken: vi.fn(async (t: string) => (t === 'good' ? { id: 'u1', email: 'u@x.com' } : null)),
  checkEntitlement: vi.fn(async () => null),
  getApiKey: vi.fn(async () => ({ apiKey: 'sk-test', model: 'gpt-6.2-sol' })),
  createClient: () => ({ responses: { create } }) as any,
});

describe('POST /api/ai/stream handler', () => {
  it('rejects requests without a valid token', async () => {
    const res = await handleAIStream(request({ messages: [{ role: 'user', content: 'hi' }] }, ''), deps());
    expect(res.status).toBe(401);
  });

  it('asks for a key when the user has none', async () => {
    const d = { ...deps(), getApiKey: vi.fn(async () => null) };
    const res = await handleAIStream(request({ messages: [{ role: 'user', content: 'hi' }] }), d);
    expect(res.status).toBe(400);
    expect(await res.json()).toMatchObject({ code: 'NO_API_KEY' });
  });

  it('streams text deltas as server-sent events, then [DONE]', async () => {
    const create = vi.fn(async () =>
      events([
        { type: 'response.created' },
        { type: 'response.output_text.delta', delta: 'Hel' },
        { type: 'response.output_text.delta', delta: 'lo' },
        { type: 'response.completed' },
      ])
    );
    const res = await handleAIStream(
      request({ messages: [{ role: 'system', content: 'Be brief' }, { role: 'user', content: 'hi' }], tier: 'advanced' }),
      deps(create)
    );
    expect(res.headers.get('content-type')).toMatch(/text\/event-stream/);
    expect(await res.text()).toBe('data: {"content":"Hel"}\n\ndata: {"content":"lo"}\n\ndata: [DONE]\n\n');
    expect(create).toHaveBeenCalledWith(
      expect.objectContaining({
        model: 'gpt-6.2-astra',
        instructions: 'Be brief',
        input: [{ role: 'user', content: 'hi' }],
        stream: true,
        store: false,
      })
    );
  });

  it('reports an error that happens mid-stream', async () => {
    const create = vi.fn(async () =>
      (async function* () {
        yield { type: 'response.output_text.delta', delta: 'Hi' };
        throw new Error('connection reset');
      })()
    );
    const res = await handleAIStream(request({ messages: [{ role: 'user', content: 'hi' }] }), deps(create));
    expect(await res.text()).toBe('data: {"content":"Hi"}\n\ndata: {"error":"connection reset"}\n\ndata: [DONE]\n\n');
  });
});
