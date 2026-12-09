import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import React from 'react';

vi.mock('../../contexts/ThemeContext', () => ({ useTheme: () => ({ isDark: false }) }));
vi.mock('../../components/CommunicationDashboard', () => ({
  default: ({ children, actionButtons, headerStats }: any) => (
    <div>
      {actionButtons}
      {headerStats}
      {children}
    </div>
  ),
}));
vi.mock('../../services/gpt5CommunicationService', () => ({
  gpt5Communication: { optimizeContent: vi.fn() },
}));

import CircleProspectingDashboard from '../CircleProspectingDashboard';

const prospect = {
  id: 'p1',
  name: 'Ann Lee',
  company: 'Acme',
  title: 'CTO',
  location: 'Austin',
  industry: 'Technology',
  connections: 12,
  engagement: 0.5,
  lastActivity: '2026-12-01T00:00:00Z',
  status: 'prospect',
  socialProfiles: {},
};
const stats = {
  totalProspects: 1,
  activeCircles: 1,
  conversionRate: 0,
  engagementRate: 0.5,
  monthlyGrowth: null,
  aiAccuracy: null,
};

let calls: { url: string; method: string; body?: string }[];
let circles: unknown[];

beforeEach(() => {
  calls = [];
  circles = [];
  vi.stubGlobal(
    'fetch',
    vi.fn(async (url: string, init?: RequestInit) => {
      calls.push({ url, method: init?.method ?? 'GET', body: init?.body as string | undefined });
      const json = (data: unknown) => ({ ok: true, json: async () => data });
      if (url === '/api/prospects' && (!init?.method || init.method === 'GET'))
        return json([prospect]);
      if (url === '/api/circles' && (!init?.method || init.method === 'GET')) return json(circles);
      if (url === '/api/prospecting/stats') return json(stats);
      return json({});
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
      <CircleProspectingDashboard />
    </QueryClientProvider>
  );

describe('CircleProspectingDashboard', () => {
  it('shows the prospects from the server', async () => {
    renderPage();
    expect(await screen.findByText('Ann Lee')).toBeInTheDocument();
  });

  it('creates a circle through the API', async () => {
    const user = userEvent.setup();
    renderPage();
    await screen.findByText('Ann Lee');
    await user.click(screen.getByRole('button', { name: /Create Circle/i }));
    await user.type(screen.getByLabelText('Name'), 'Founders');
    await user.type(screen.getByLabelText(/Industries/i), 'Technology, Finance');
    await user.click(screen.getByRole('button', { name: 'Create' }));
    await waitFor(() => {
      const post = calls.find((c) => c.url === '/api/circles' && c.method === 'POST');
      expect(JSON.parse(post!.body!)).toEqual({
        name: 'Founders',
        industries: ['Technology', 'Finance'],
      });
    });
  });

  it('adds a prospect through the API', async () => {
    const user = userEvent.setup();
    renderPage();
    await screen.findByText('Ann Lee');
    await user.click(screen.getByRole('button', { name: /Add Prospect/i }));
    await user.type(screen.getByLabelText('Name'), 'Bo Chan');
    await user.click(screen.getByRole('button', { name: 'Add' }));
    await waitFor(() => {
      const post = calls.find((c) => c.url === '/api/prospects' && c.method === 'POST');
      expect(JSON.parse(post!.body!)).toMatchObject({ name: 'Bo Chan' });
    });
  });

  it('edits and deletes a circle, and keeps the view and edit controls', async () => {
    circles = [
      {
        id: 'c1',
        name: 'Founders',
        members: 1,
        connections: 12,
        engagement: 0.5,
        growth: null,
        industries: ['Technology'],
      },
    ];
    const user = userEvent.setup();
    renderPage();
    await screen.findByText('Ann Lee');
    await user.click(screen.getByText('Circles'));
    expect(await screen.findByText('Founders')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'View Founders members' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Edit Founders' }));
    const name = await screen.findByLabelText('Name');
    await user.clear(name);
    await user.type(name, 'Builders');
    await user.click(screen.getByRole('button', { name: 'Save' }));
    await waitFor(() => {
      const patch = calls.find((c) => c.url === '/api/circles/c1' && c.method === 'PATCH');
      expect(JSON.parse(patch!.body!)).toMatchObject({
        name: 'Builders',
        industries: ['Technology'],
      });
    });
    await user.click(screen.getByRole('button', { name: 'Delete Founders' }));
    await waitFor(() =>
      expect(calls.some((c) => c.url === '/api/circles/c1' && c.method === 'DELETE')).toBe(true)
    );
  });
});
