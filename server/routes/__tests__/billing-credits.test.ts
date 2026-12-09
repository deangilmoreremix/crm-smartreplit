import { describe, it, expect, vi, beforeEach } from 'vitest';
import express from 'express';
import request from 'supertest';

const { create, credit } = vi.hoisted(() => {
  process.env.STRIPE_SECRET_KEY = 'sk_test_real_looking_key';
  process.env.SUPABASE_URL = 'http://test.supabase.co';
  process.env.SUPABASE_SERVICE_ROLE_KEY = 'test-key';
  return {
    create: vi.fn(),
    credit: {
      packages: vi.fn(),
      findPurchase: vi.fn(),
      purchase: vi.fn(),
    },
  };
});

vi.mock('stripe', () => ({
  default: class {
    paymentIntents = { create };
  },
}));
vi.mock('@supabase/supabase-js', () => ({ createClient: vi.fn(() => ({})) }));
vi.mock('../auth', () => ({
  requireAuth: () => (req: any, res: any, next: any) => {
    if (!req.headers.authorization) return res.status(401).json({ error: 'Unauthorized' });
    req.userId = 'user-1';
    next();
  },
}));
vi.mock('../../middleware/entitlements', () => ({
  requireEntitlement: () => (_q: any, _s: any, next: any) => next(),
}));
vi.mock('../../services/creditService', () => ({
  bonusFor: (c: number) => Math.floor(c * 0.25),
  CreditService: {
    getCreditPackages: credit.packages,
    findPurchaseByStripeId: credit.findPurchase,
    purchaseCredits: credit.purchase,
  },
}));

import { billingRoutes } from '../billing';

const app = () => {
  const a = express();
  a.use(express.json());
  a.use('/api/billing', billingRoutes);
  return a;
};
const authed = (r: request.Test) => r.set('Authorization', 'Bearer x');
const pkg = {
  id: 'plan-1',
  planName: 'starter',
  displayName: 'Starter',
  description: '',
  basePriceCents: 2900,
  credits: 1000,
  bonusCredits: 250,
  features: [],
};
const body = { planId: 'plan-1', stripePaymentMethodId: 'pm_1' };

beforeEach(() => {
  create.mockReset();
  credit.packages.mockReset().mockResolvedValue([pkg]);
  credit.findPurchase.mockReset().mockResolvedValue(null);
  credit.purchase
    .mockReset()
    .mockResolvedValue({
      success: true,
      creditsPurchased: 1250,
      newBalance: 1250,
      transactionId: 't1',
    });
});

describe('GET /api/billing/credit-packages', () => {
  it('needs a login', async () => {
    expect((await request(app()).get('/api/billing/credit-packages')).status).toBe(401);
  });
  it('returns the packages the owner set up, with bonus credits', async () => {
    const res = await authed(request(app()).get('/api/billing/credit-packages'));
    expect(res.body).toEqual({ packages: [pkg] });
  });
  it('returns an empty list when none are set up', async () => {
    credit.packages.mockResolvedValue([]);
    expect((await authed(request(app()).get('/api/billing/credit-packages'))).body).toEqual({
      packages: [],
    });
  });
});

describe('POST /api/billing/purchase-credits', () => {
  it('needs a login', async () => {
    expect((await request(app()).post('/api/billing/purchase-credits').send(body)).status).toBe(
      401
    );
  });

  it.each([
    [{}],
    [{ planId: 'plan-1' }],
    [{ stripePaymentMethodId: 'pm_1' }],
    [{ planId: 5, stripePaymentMethodId: 'pm' }],
  ])('rejects %j', async (b) => {
    expect(
      (await authed(request(app()).post('/api/billing/purchase-credits')).send(b)).status
    ).toBe(400);
    expect(create).not.toHaveBeenCalled();
  });

  it('404s for a package that does not exist and never charges', async () => {
    credit.packages.mockResolvedValue([]);
    expect(
      (await authed(request(app()).post('/api/billing/purchase-credits')).send(body)).status
    ).toBe(404);
    expect(create).not.toHaveBeenCalled();
  });

  it('charges the package price and credits the plan plus bonus once', async () => {
    create.mockResolvedValue({ id: 'pi_1', status: 'succeeded' });
    const res = await authed(request(app()).post('/api/billing/purchase-credits')).send(body);
    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ success: true, creditsPurchased: 1250 });
    expect(create.mock.calls[0][0]).toMatchObject({
      amount: 2900,
      currency: 'usd',
      payment_method: 'pm_1',
      confirm: true,
      metadata: { userId: 'user-1', planId: 'plan-1' },
    });
    expect(credit.purchase).toHaveBeenCalledWith({
      userId: 'user-1',
      planId: 'plan-1',
      stripeTransactionId: 'pi_1',
      bonusCredits: 250,
    });
  });

  it('does not credit a payment that was already credited', async () => {
    create.mockResolvedValue({ id: 'pi_1', status: 'succeeded' });
    credit.findPurchase.mockResolvedValue({ id: 'old' });
    const res = await authed(request(app()).post('/api/billing/purchase-credits')).send(body);
    expect(res.body).toMatchObject({ success: true, alreadyCredited: true });
    expect(credit.purchase).not.toHaveBeenCalled();
  });

  it('returns the card error and credits nothing when the card is declined', async () => {
    create.mockRejectedValue(new Error('Your card was declined.'));
    const res = await authed(request(app()).post('/api/billing/purchase-credits')).send(body);
    expect(res.status).toBe(402);
    expect(res.body.error).toBe('Your card was declined.');
    expect(credit.purchase).not.toHaveBeenCalled();
  });

  it('credits nothing when the payment needs more steps', async () => {
    create.mockResolvedValue({ id: 'pi_2', status: 'requires_action' });
    expect(
      (await authed(request(app()).post('/api/billing/purchase-credits')).send(body)).status
    ).toBe(402);
    expect(credit.purchase).not.toHaveBeenCalled();
  });

  it('names the payment when it was charged but crediting failed', async () => {
    create.mockResolvedValue({ id: 'pi_3', status: 'succeeded' });
    credit.purchase.mockRejectedValue(new Error('db down'));
    const res = await authed(request(app()).post('/api/billing/purchase-credits')).send(body);
    expect(res.status).toBe(500);
    expect(res.body.error).toContain('pi_3');
  });
});
