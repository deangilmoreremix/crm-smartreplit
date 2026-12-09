import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { MemoryRouter } from 'react-router-dom';

vi.mock('../../contexts/ThemeContext', () => ({ useTheme: () => ({ isDark: false }) }));
vi.mock('../../contexts/AuthContext', () => ({
  useAuth: () => ({ user: { id: 'u1', email: 'a@b.co' } }),
}));
vi.mock('@stripe/react-stripe-js', () => ({
  Elements: ({ children }: any) => <div>{children}</div>,
  CardElement: () => <div />,
  useStripe: () => null,
  useElements: () => null,
}));
vi.mock('@stripe/stripe-js', () => ({ loadStripe: () => Promise.resolve(null) }));

import CreditPurchasePage from '../CreditPurchasePage';

const pkg = {
  id: 'p1',
  planName: 'starter',
  displayName: 'Starter Pack',
  description: 'Small',
  basePriceCents: 2900,
  credits: 1000,
  bonusCredits: 250,
  features: [],
};
const respond = (packages: unknown[]) =>
  vi.stubGlobal(
    'fetch',
    vi.fn(async () => ({ ok: true, json: async () => ({ packages }) }))
  );
const renderPage = () =>
  render(
    <MemoryRouter>
      <CreditPurchasePage />
    </MemoryRouter>
  );

beforeEach(() => vi.unstubAllGlobals());

describe('CreditPurchasePage', () => {
  it('lists the packages from the server with the server bonus', async () => {
    respond([pkg]);
    renderPage();
    expect(await screen.findByText('Starter Pack')).toBeInTheDocument();
    expect(screen.getAllByText(/1250/).length).toBeGreaterThan(0);
  });

  it('says so when no packages are set up', async () => {
    respond([]);
    renderPage();
    expect(await screen.findByText(/No credit packages are available yet/i)).toBeInTheDocument();
  });
});
