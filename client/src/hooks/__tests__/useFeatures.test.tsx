import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import React from 'react';
import { useFeatures, useTierFeatures, useUserFeatures, useEffectiveFeatures, useFeatureAccess } from '../useFeatures';

// The app-wide default query function only fetches queryKey[0], so each hook has to pass its own url.
const wrapper = ({ children }: { children: React.ReactNode }) => {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
};

describe('useFeatures hooks request the full url', () => {
  const fetchMock = vi.fn();
  beforeEach(() => {
    fetchMock.mockReset();
    fetchMock.mockResolvedValue({ ok: true, json: async () => [] });
    vi.stubGlobal('fetch', fetchMock);
  });
  const urlCalled = () => fetchMock.mock.calls.map((c) => c[0]);

  it('features with filters', async () => {
    renderHook(() => useFeatures({ category: 'ai', isEnabled: true }), { wrapper });
    await waitFor(() => expect(urlCalled()).toContain('/api/admin/features?category=ai&isEnabled=true'));
  });

  it('tier features include the tier', async () => {
    renderHook(() => useTierFeatures('regular'), { wrapper });
    await waitFor(() => expect(urlCalled()).toContain('/api/admin/tier-features/regular'));
  });

  it('user overrides and effective features include the user', async () => {
    renderHook(() => useUserFeatures('u1'), { wrapper });
    renderHook(() => useEffectiveFeatures('u1'), { wrapper });
    await waitFor(() => {
      expect(urlCalled()).toContain('/api/admin/users/u1/features');
      expect(urlCalled()).toContain('/api/admin/users/u1/features/effective');
    });
  });

  it('feature check includes the key', async () => {
    renderHook(() => useFeatureAccess('ai_tools'), { wrapper });
    await waitFor(() => expect(urlCalled()).toContain('/api/features/check/ai_tools'));
  });
});
