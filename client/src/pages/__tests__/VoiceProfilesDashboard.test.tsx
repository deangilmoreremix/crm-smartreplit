import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import React from 'react';

vi.mock('../../contexts/ThemeContext', () => ({ useTheme: () => ({ isDark: false }) }));
vi.mock('../../services/gpt5CommunicationService', () => ({
  gpt5Communication: { optimizeContent: vi.fn() },
}));
vi.mock('../../components/CommunicationDashboard', () => ({
  default: ({ children, actionButtons, headerStats }: any) => (
    <div>
      {actionButtons}
      {headerStats}
      {children}
    </div>
  ),
}));

import VoiceProfilesDashboard from '../VoiceProfilesDashboard';

const profile = {
  usageCount: 3,
  lastUsed: '2026-12-01T00:00:00Z',
  quality: null,
  id: 'v1',
  name: 'Warm Guide',
  description: 'Friendly',
  voiceType: 'female',
  language: 'english',
  accent: 'neutral',
  age: 'adult',
  personality: 'friendly',
  useCase: 'business',
  status: 'active',
  createdDate: '2026-12-01T00:00:00Z',
};
let calls: { url: string; method: string; body?: string }[];
let list: unknown[];

beforeEach(() => {
  calls = [];
  list = [profile];
  vi.stubGlobal(
    'fetch',
    vi.fn(async (url: string, init?: RequestInit) => {
      calls.push({ url, method: init?.method ?? 'GET', body: init?.body as string | undefined });
      const ok = (d: unknown) => ({ ok: true, json: async () => d });
      if (url === '/api/voice/profiles' && !init?.method) return ok(list);
      if (url === '/api/voice/stats')
        return ok({
          totalProfiles: list.length,
          activeProfiles: list.length,
          totalUsage: 3,
          averageQuality: null,
          mostUsedProfile: 'Warm Guide',
          monthlyGrowth: null,
          aiOptimizationScore: null,
          languageSupport: 1,
        });
      return ok({});
    })
  );
});

const renderPage = () =>
  render(
    <QueryClientProvider
      client={
        new QueryClient({
          defaultOptions: {
            queries: {
              retry: false,
              queryFn: ({ queryKey }) => fetch(queryKey[0] as string).then((r) => r.json()),
            },
          },
        })
      }
    >
      <VoiceProfilesDashboard />
    </QueryClientProvider>
  );

describe('VoiceProfilesDashboard', () => {
  it('shows saved profiles with real usage, and a dash where quality is not measured', async () => {
    renderPage();
    expect(await screen.findByText('Warm Guide')).toBeInTheDocument();
    expect(screen.getAllByText('3 times').length).toBeGreaterThan(0);
    expect(screen.queryByText(/245 uses|189 uses|67 uses|85%|92%/)).not.toBeInTheDocument();
  });

  it('creates a profile through the API from the create tab', async () => {
    const user = userEvent.setup();
    renderPage();
    await screen.findByText('Warm Guide');
    await user.click(screen.getByText('Create Profile'));
    await user.type(await screen.findByLabelText('Profile Name'), 'Calm');
    await user.click(screen.getAllByRole('button', { name: /Create Voice Profile/i }).pop()!);
    await waitFor(() => {
      const post = calls.find((c) => c.url === '/api/voice/profiles' && c.method === 'POST');
      expect(JSON.parse(post!.body!)).toMatchObject({
        name: 'Calm',
        voiceType: 'male',
        language: 'english',
      });
    });
  });

  it('opens a profile and deletes it through the API', async () => {
    const user = userEvent.setup();
    renderPage();
    await user.click(await screen.findByRole('button', { name: 'Open Warm Guide' }));
    await user.click(await screen.findByRole('button', { name: 'Delete profile' }));
    await waitFor(() =>
      expect(calls.some((c) => c.url === '/api/voice/profiles/v1' && c.method === 'DELETE')).toBe(
        true
      )
    );
  });

  it('Test speaks a sample and records the use', async () => {
    const speak = vi.fn();
    vi.stubGlobal('speechSynthesis', { getVoices: () => [], cancel: vi.fn(), speak });
    vi.stubGlobal('SpeechSynthesisUtterance', function (this: any, text: string) {
      this.text = text;
    } as any);
    const user = userEvent.setup();
    renderPage();
    await user.click(await screen.findByRole('button', { name: /^Test$/ }));
    expect(speak).toHaveBeenCalled();
    await waitFor(() =>
      expect(calls.some((c) => c.url === '/api/voice/profiles/v1/use' && c.method === 'POST')).toBe(
        true
      )
    );
  });
});
