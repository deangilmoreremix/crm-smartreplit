import { supabase } from './supabase';

/**
 * Attach the signed-in user's Supabase access token to same-origin API requests
 * (/api/* and /.netlify/functions/*) that don't already carry an Authorization header.
 * The server verifies this token; most client services call fetch('/api/...') without it.
 */
const isApiPath = (pathname: string): boolean =>
  pathname.startsWith('/api/') || pathname.startsWith('/.netlify/functions/');

export function installApiAuthFetch(): void {
  if (typeof window === 'undefined' || !supabase) return;

  const originalFetch = window.fetch.bind(window);

  window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = new URL(
      typeof input === 'string' ? input : input instanceof URL ? input.href : input.url,
      window.location.href
    );
    const isApiCall = url.origin === window.location.origin && isApiPath(url.pathname);
    if (!isApiCall) return originalFetch(input, init);

    const headers = new Headers(init?.headers ?? (input instanceof Request ? input.headers : undefined));
    if (!headers.has('Authorization')) {
      const { data } = await supabase.auth.getSession();
      const token = data?.session?.access_token;
      if (token) headers.set('Authorization', `Bearer ${token}`);
    }
    return originalFetch(input, { ...init, headers });
  };
}
