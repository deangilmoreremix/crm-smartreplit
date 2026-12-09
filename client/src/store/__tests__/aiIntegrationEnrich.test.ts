import { describe, it, expect, vi, afterEach } from 'vitest';
import { useAIIntegrationStore } from '../aiIntegrationStore';

describe('aiIntegrationStore.requestEnrichment (background job)', () => {
  afterEach(() => vi.useRealTimers());

  it('keeps checking while the server returns 202, then stores the results', async () => {
    vi.useFakeTimers();
    let calls = 0;
    globalThis.fetch = vi.fn(async () => {
      calls++;
      return calls < 2
        ? new Response(JSON.stringify({ pending: true, responseId: 'resp_x' }), { status: 202 })
        : new Response(JSON.stringify({ enriched: true, data: { industry: 'SaaS' } }), {
            status: 200,
          });
    }) as any;

    const promise = useAIIntegrationStore
      .getState()
      .requestEnrichment({ entityType: 'contact', entityId: 'c1' } as any);
    await vi.advanceTimersByTimeAsync(3000);
    const id = await promise;

    const req = useAIIntegrationStore.getState().enrichmentRequests.find((r) => r.id === id)!;
    expect(calls).toBe(2);
    expect(req.status).toBe('completed');
    expect(req.results).toEqual([expect.objectContaining({ field: 'industry', value: 'SaaS' })]);
  });
});
