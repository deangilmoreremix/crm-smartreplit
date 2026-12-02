/**
 * Short-lived cache for AI results that pages request on load (dashboard greeting, KPI insights, deal
 * intelligence), so reloads and page switches don't repeat paid AI calls for the same input.
 * Stored in sessionStorage (per tab, gone when the tab closes); every access is guarded because storage
 * can be unavailable (private mode, blocked site data).
 */
const PREFIX = 'ai-cache:';
export const AI_CACHE_TTL_MS = 30 * 60 * 1000;

/** Small stable string hash (FNV-1a) of any JSON-serialisable input. */
export function hashInput(input: unknown): string {
  const text = JSON.stringify(input) ?? '';
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(36);
}

export function readAICache<T>(key: string, now = Date.now()): T | undefined {
  try {
    const raw = sessionStorage.getItem(PREFIX + key);
    if (!raw) return undefined;
    const entry = JSON.parse(raw) as { expires: number; value: T };
    if (entry.expires <= now) {
      sessionStorage.removeItem(PREFIX + key);
      return undefined;
    }
    return entry.value;
  } catch {
    return undefined;
  }
}

export function writeAICache(key: string, value: unknown, ttlMs = AI_CACHE_TTL_MS, now = Date.now()): void {
  try {
    sessionStorage.setItem(PREFIX + key, JSON.stringify({ expires: now + ttlMs, value }));
  } catch {
    // Storage full or unavailable: the result just isn't cached
  }
}

/**
 * Returns the cached result for (scope, feature, input), or runs `load` and caches what it returns.
 * Errors are not cached. Pass `refresh: true` to skip the cache read (e.g. a Refresh button).
 */
export async function cachedAI<T>(
  scope: string,
  feature: string,
  input: unknown,
  load: () => Promise<T>,
  options: { refresh?: boolean } = {}
): Promise<T> {
  const key = `${scope}:${feature}:${hashInput(input)}`;
  if (!options.refresh) {
    const hit = readAICache<T>(key);
    if (hit !== undefined) return hit;
    // The same request already running (e.g. two panels mounting together): share its result
    const running = inFlight.get(key);
    if (running) return running as Promise<T>;
  }
  const promise = load().then((value) => {
    writeAICache(key, value);
    return value;
  });
  inFlight.set(key, promise);
  try {
    return await promise;
  } finally {
    if (inFlight.get(key) === promise) inFlight.delete(key);
  }
}

const inFlight = new Map<string, Promise<unknown>>();
