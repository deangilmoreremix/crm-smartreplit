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

import InvoicingDashboard from '../InvoicingDashboard';

const invoice = {
  id: 'i1',
  invoiceNumber: 'INV-0001',
  clientName: 'Acme Co',
  clientEmail: 'a@acme.co',
  amount: 100,
  status: 'draft',
  dueDate: '2099-01-01',
  createdDate: '2026-12-01T00:00:00Z',
  notes: '',
  currency: 'usd',
  items: [{ id: 'x', description: 'Work', quantity: 2, rate: 50, amount: 100 }],
};
const stats = {
  totalRevenue: 0,
  pendingInvoices: 0,
  paidInvoices: 0,
  overdueInvoices: 0,
  averageInvoiceValue: 100,
  collectionRate: 0,
  monthlyGrowth: null,
  averagePaymentDays: null,
};
let calls: { url: string; method: string; body?: string }[];

beforeEach(() => {
  calls = [];
  vi.stubGlobal(
    'fetch',
    vi.fn(async (url: string, init?: RequestInit) => {
      calls.push({ url, method: init?.method ?? 'GET', body: init?.body as string | undefined });
      const ok = (d: unknown) => ({ ok: true, json: async () => d });
      if (url === '/api/invoices' && !init?.method) return ok([invoice]);
      if (url === '/api/invoices/stats') return ok(stats);
      return ok({ ...invoice, status: 'sent' });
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
      <InvoicingDashboard />
    </QueryClientProvider>
  );

describe('InvoicingDashboard', () => {
  it('shows invoices, and a dash instead of the old fixed 12 days', async () => {
    const user = userEvent.setup();
    renderPage();
    expect(await screen.findByText('INV-0001')).toBeInTheDocument();
    await user.click(screen.getByText('Analytics'));
    expect(await screen.findByText('Average Payment Time')).toBeInTheDocument();
    expect(screen.queryByText('12 days')).not.toBeInTheDocument();
  });

  it('creates an invoice with items through the API', async () => {
    const user = userEvent.setup();
    renderPage();
    await screen.findByText('INV-0001');
    await user.click(screen.getByRole('button', { name: /Create Invoice/i }));
    await user.type(await screen.findByLabelText('Client name'), 'Globex');
    await user.type(screen.getByLabelText('Item 1 description'), 'Consulting');
    await user.type(screen.getByLabelText('Item 1 rate'), '75.5');
    expect(screen.getByText('Total: $75.50')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Create invoice' }));
    await waitFor(() => {
      const post = calls.find((c) => c.url === '/api/invoices' && c.method === 'POST');
      expect(JSON.parse(post!.body!)).toMatchObject({
        clientName: 'Globex',
        currency: 'usd',
        items: [{ description: 'Consulting', quantity: 1, rate: 75.5 }],
      });
    });
  });

  it('starts from a template with its items filled in', async () => {
    const user = userEvent.setup();
    renderPage();
    await screen.findByText('INV-0001');
    await user.click(screen.getByText('Templates'));
    await user.click(await screen.findByText('Modern'));
    expect(await screen.findByLabelText('Item 2 description')).toHaveValue('Expenses');
  });

  it('marks a draft as sent and deletes it through the API', async () => {
    const user = userEvent.setup();
    renderPage();
    await user.click(await screen.findByText('INV-0001'));
    await user.click(await screen.findByRole('button', { name: 'Mark as sent' }));
    await waitFor(() => {
      const patch = calls.find((c) => c.url === '/api/invoices/i1' && c.method === 'PATCH');
      expect(JSON.parse(patch!.body!)).toEqual({ status: 'sent' });
    });
    await user.click(await screen.findByRole('button', { name: 'Delete invoice' }));
    await waitFor(() =>
      expect(calls.some((c) => c.url === '/api/invoices/i1' && c.method === 'DELETE')).toBe(true)
    );
  });
});
