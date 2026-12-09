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

import FormsSurveysDashboard from '../FormsSurveysDashboard';

const form = {
  id: 'f1',
  title: 'Customer Pulse',
  description: 'Quarterly',
  status: 'draft',
  responses: 4,
  completionRate: 0.5,
  createdDate: '2026-12-01T00:00:00Z',
  lastModified: '2026-12-01T00:00:00Z',
  fields: [{ id: 'n', type: 'text', label: 'Name', required: true }],
};
const stats = {
  totalForms: 1,
  activeForms: 0,
  totalResponses: 4,
  averageCompletionRate: 0.5,
  monthlyGrowth: null,
  aiOptimizationScore: null,
  trends: { thisWeek: 3, lastWeek: 1, thisMonth: 4, lastMonth: 0 },
};
let calls: { url: string; method: string; body?: string }[];

beforeEach(() => {
  calls = [];
  vi.stubGlobal(
    'fetch',
    vi.fn(async (url: string, init?: RequestInit) => {
      calls.push({ url, method: init?.method ?? 'GET', body: init?.body as string | undefined });
      const ok = (d: unknown) => ({ ok: true, json: async () => d });
      if (url === '/api/forms' && !init?.method) return ok([form]);
      if (url === '/api/forms/stats') return ok(stats);
      return ok({ ...form, status: 'published' });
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
      <FormsSurveysDashboard />
    </QueryClientProvider>
  );

describe('FormsSurveysDashboard', () => {
  it('shows real response numbers, not the old fixed ones', async () => {
    const user = userEvent.setup();
    renderPage();
    expect(await screen.findByText('Customer Pulse')).toBeInTheDocument();
    await user.click(screen.getByText('Analytics'));
    expect(await screen.findByText('Response Trends')).toBeInTheDocument();
    expect(screen.queryByText(/156 responses|623 responses/)).not.toBeInTheDocument();
    expect(screen.getByText('3 responses')).toBeInTheDocument();
  });

  it('creates a form with a field through the API', async () => {
    const user = userEvent.setup();
    renderPage();
    await screen.findByText('Customer Pulse');
    await user.click(screen.getByRole('button', { name: /Create Form/i }));
    await user.type(await screen.findByLabelText('Title'), 'Exit survey');
    await user.click(screen.getByRole('button', { name: /Add field/i }));
    await user.type(screen.getByLabelText('Field 1 label'), 'Why leave?');
    await user.click(screen.getByRole('button', { name: 'Create form' }));
    await waitFor(() => {
      const post = calls.find((c) => c.url === '/api/forms' && c.method === 'POST');
      const body = JSON.parse(post!.body!);
      expect(body).toMatchObject({ title: 'Exit survey', status: 'draft' });
      expect(body.fields[0]).toMatchObject({ label: 'Why leave?', type: 'text', required: false });
    });
  });

  it('starts from a template', async () => {
    const user = userEvent.setup();
    renderPage();
    await screen.findByText('Customer Pulse');
    await user.click(screen.getByText('Templates'));
    await user.click(await screen.findByText('Event Registration'));
    expect(await screen.findByLabelText('Title')).toHaveValue('Event Registration');
    expect(screen.getByLabelText('Field 1 label')).toHaveValue('Full name');
  });

  it('duplicates, publishes and deletes through the API', async () => {
    const user = userEvent.setup();
    renderPage();
    await user.click(await screen.findByRole('button', { name: 'Duplicate Customer Pulse' }));
    await waitFor(() =>
      expect(calls.some((c) => c.url === '/api/forms/f1/duplicate' && c.method === 'POST')).toBe(
        true
      )
    );
    await user.click(screen.getByRole('button', { name: 'View Customer Pulse' }));
    await user.click(await screen.findByRole('button', { name: 'Publish' }));
    await waitFor(() => {
      const patch = calls.find((c) => c.url === '/api/forms/f1' && c.method === 'PATCH');
      expect(JSON.parse(patch!.body!)).toEqual({ status: 'published' });
    });
    expect(await screen.findByLabelText('Share link')).toHaveValue(
      `${window.location.origin}/f/f1`
    );
    await user.click(screen.getByRole('button', { name: 'Delete form' }));
    await waitFor(() =>
      expect(calls.some((c) => c.url === '/api/forms/f1' && c.method === 'DELETE')).toBe(true)
    );
  });
});
