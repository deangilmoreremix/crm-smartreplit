import { describe, it, expect, vi, beforeEach } from 'vitest';
import { cachedAI, readAICache, writeAICache, hashInput } from '../aiResultCache';

describe('aiResultCache', () => {
  beforeEach(() => sessionStorage.clear());

  it('returns the cached result for the same user, feature and input', async () => {
    const load = vi.fn(async () => ({ greeting: 'Hi' }));
    expect(await cachedAI('u1', 'greeting', { a: 1 }, load)).toEqual({ greeting: 'Hi' });
    expect(await cachedAI('u1', 'greeting', { a: 1 }, load)).toEqual({ greeting: 'Hi' });
    expect(load).toHaveBeenCalledTimes(1);
    await cachedAI('u2', 'greeting', { a: 1 }, load); // another user
    await cachedAI('u1', 'greeting', { a: 2 }, load); // other input
    await cachedAI('u1', 'greeting', { a: 1 }, load, { refresh: true }); // Refresh button
    expect(load).toHaveBeenCalledTimes(4);
  });

  it('shares one request between identical calls made at the same time', async () => {
    let resolve!: (v: string) => void;
    const load = vi.fn(() => new Promise<string>((r) => (resolve = r)));
    const a = cachedAI('u1', 'kpi', { n: 1 }, load);
    const b = cachedAI('u1', 'kpi', { n: 1 }, load);
    resolve('done');
    expect(await Promise.all([a, b])).toEqual(['done', 'done']);
    expect(load).toHaveBeenCalledTimes(1);
  });

  it('expires entries after the TTL and does not cache errors', async () => {
    writeAICache('k', 1, 1000, 0);
    expect(readAICache('k', 500)).toBe(1);
    expect(readAICache('k', 1500)).toBeUndefined();
    const failing = vi.fn(async () => {
      throw new Error('boom');
    });
    await expect(cachedAI('u', 'f', 1, failing)).rejects.toThrow('boom');
    await expect(cachedAI('u', 'f', 1, failing)).rejects.toThrow('boom');
    expect(failing).toHaveBeenCalledTimes(2);
  });

  it('still works when storage throws', async () => {
    const spy = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    expect(await cachedAI('u', 'f', 1, async () => 'ok')).toBe('ok');
    spy.mockRestore();
    vi.restoreAllMocks();
    expect(hashInput({ a: 1 })).toBe(hashInput({ a: 1 }));
  });
});
