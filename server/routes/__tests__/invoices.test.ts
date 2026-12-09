import { describe, it, expect, vi, beforeEach } from 'vitest';
import express from 'express';
import request from 'supertest';
import { registerInvoiceRoutes } from '../invoices';
import {
  canMove,
  effectiveStatus,
  invoiceStats,
  nextInvoiceNumber,
  parseInvoice,
  totalCents,
} from '../../services/invoices';

const ME = '11111111-1111-4111-8111-111111111111';
const ID = '66666666-6666-4666-8666-666666666666';

vi.mock('../auth', () => ({
  requireAuth: () => (req: any, res: any, next: any) => {
    if (!req.headers.authorization) return res.status(401).json({ error: 'Unauthorized' });
    req.userId = ME;
    next();
  },
}));
const { queue, inserted, mockDb } = vi.hoisted(() => {
  const queue: unknown[] = [];
  const inserted: unknown[] = [];
  const chain: any = new Proxy(
    {},
    {
      get(_t, prop) {
        if (prop === 'then') return (r: (v: unknown) => void) => r(queue.shift() ?? []);
        if (prop === 'transaction') return async (cb: (tx: unknown) => unknown) => cb(chain);
        if (prop === 'values')
          return (v: unknown) => {
            inserted.push(v);
            return chain;
          };
        return () => chain;
      },
    }
  );
  return { queue, inserted, mockDb: chain };
});
vi.mock('../../db', () => ({ db: mockDb }));

const app = () => {
  const a = express();
  a.use(express.json());
  registerInvoiceRoutes(a);
  return a;
};
const authed = (r: request.Test) => r.set('Authorization', 'Bearer x');
const inv = (o: any = {}) => ({
  id: ID,
  invoiceNumber: 'INV-0001',
  clientName: 'Acme',
  clientEmail: '',
  currency: 'usd',
  notes: '',
  status: 'draft',
  dueDate: '2099-01-01',
  sentAt: null,
  paidAt: null,
  createdAt: new Date('2026-12-01T00:00:00Z'),
  updatedAt: new Date(),
  ...o,
});
const item = (o: any = {}) => ({
  id: 'i1',
  invoiceId: ID,
  description: 'Work',
  quantity: '2.00',
  rateCents: 5000,
  position: 0,
  ...o,
});
const valid = {
  clientName: 'Acme',
  dueDate: '2099-01-01',
  items: [{ description: 'Work', quantity: 2, rate: 50 }],
};
beforeEach(() => {
  queue.length = 0;
  inserted.length = 0;
});

describe('invoice routes', () => {
  it.each([
    ['get', '/api/invoices'],
    ['post', '/api/invoices'],
    ['get', '/api/invoices/stats'],
    ['get', `/api/invoices/${ID}`],
    ['patch', `/api/invoices/${ID}`],
    ['delete', `/api/invoices/${ID}`],
  ])('%s %s needs a login', async (m, u) => {
    expect((await (request(app()) as any)[m](u).send({})).status).toBe(401);
  });

  it('lists invoices with the total worked out from the items', async () => {
    queue.push(
      [inv()],
      [
        item(),
        item({ id: 'i2', description: 'More', quantity: '1.00', rateCents: 1250, position: 1 }),
      ]
    );
    const res = await authed(request(app()).get('/api/invoices'));
    expect(res.body[0]).toMatchObject({
      invoiceNumber: 'INV-0001',
      amount: 112.5,
      status: 'draft',
    });
    expect(res.body[0].items[0]).toMatchObject({ rate: 50, amount: 100 });
  });

  it('shows a sent invoice past its due date as overdue', async () => {
    queue.push([inv({ status: 'sent', dueDate: '2000-01-01' })], [item()]);
    expect((await authed(request(app()).get('/api/invoices'))).body[0].status).toBe('overdue');
  });

  it('creates an invoice with the next number and stores money in cents', async () => {
    queue.push(
      [{ n: 'INV-0003' }, { n: 'custom' }],
      [inv({ invoiceNumber: 'INV-0004' })],
      [item()]
    );
    const res = await authed(request(app()).post('/api/invoices')).send(valid);
    expect(res.status).toBe(201);
    expect(inserted[0]).toMatchObject({
      invoiceNumber: 'INV-0004',
      profileId: ME,
      status: 'draft',
    });
    expect((inserted[1] as any)[0]).toMatchObject({ rateCents: 5000, quantity: '2' });
  });

  it.each([
    [{}],
    [{ ...valid, items: [] }],
    [{ ...valid, dueDate: 'soon' }],
    [{ ...valid, clientEmail: 'nope' }],
    [{ ...valid, items: [{ description: '', rate: 1 }] }],
    [{ ...valid, items: [{ description: 'x', quantity: 0, rate: 1 }] }],
    [{ ...valid, items: [{ description: 'x', rate: -5 }] }],
    [{ ...valid, currency: 'yen' }],
    [{ ...valid, status: 'paid' }],
  ])('rejects invalid invoice %j', async (b) => {
    queue.push([]);
    expect((await authed(request(app()).post('/api/invoices')).send(b)).status).toBe(400);
    expect(inserted).toHaveLength(0);
  });

  it('404s for an invoice that is not yours and 400s for a bad id', async () => {
    queue.push([]);
    expect((await authed(request(app()).get(`/api/invoices/${ID}`))).status).toBe(404);
    queue.push([]);
    expect(
      (await authed(request(app()).patch(`/api/invoices/${ID}`)).send({ status: 'sent' })).status
    ).toBe(404);
    queue.push([]);
    expect((await authed(request(app()).delete(`/api/invoices/${ID}`))).status).toBe(404);
    expect((await authed(request(app()).get('/api/invoices/x'))).status).toBe(400);
    expect((await authed(request(app()).patch(`/api/invoices/${ID}`)).send({})).status).toBe(400);
  });

  it('moves a draft to sent and then paid, but never edits or deletes a paid one', async () => {
    queue.push([inv()], [inv({ status: 'sent' })], [item()]);
    expect(
      (await authed(request(app()).patch(`/api/invoices/${ID}`)).send({ status: 'sent' })).body
        .status
    ).toBe('sent');

    queue.push([inv({ status: 'paid' })]);
    expect(
      (await authed(request(app()).patch(`/api/invoices/${ID}`)).send({ status: 'draft' })).status
    ).toBe(409);
    queue.push([inv({ status: 'paid' })]);
    expect(
      (await authed(request(app()).patch(`/api/invoices/${ID}`)).send({ clientName: 'New' })).status
    ).toBe(409);
    queue.push([{ status: 'paid' }]);
    expect((await authed(request(app()).delete(`/api/invoices/${ID}`))).status).toBe(409);
  });

  it('only lets a draft be edited', async () => {
    queue.push([inv({ status: 'sent' })]);
    expect(
      (await authed(request(app()).patch(`/api/invoices/${ID}`)).send({ clientName: 'Changed' }))
        .status
    ).toBe(409);
  });

  it('computes stats from invoices and items', async () => {
    queue.push(
      [
        inv({ status: 'paid', paidAt: new Date(), sentAt: new Date(Date.now() - 4 * 86400000) }),
        inv({ id: 'b', status: 'sent', dueDate: '2000-01-01' }),
        inv({ id: 'c', status: 'sent' }),
      ],
      [item(), item({ invoiceId: 'b' }), item({ invoiceId: 'c' })]
    );
    const res = await authed(request(app()).get('/api/invoices/stats'));
    expect(res.body).toMatchObject({
      totalRevenue: 100,
      paidInvoices: 1,
      overdueInvoices: 1,
      pendingInvoices: 1,
      collectionRate: 1 / 3,
    });
    expect(res.body.averagePaymentDays).toBeCloseTo(4, 0);
  });
});

describe('invoice service', () => {
  it('numbers invoices', () => {
    expect(nextInvoiceNumber([])).toBe('INV-0001');
    expect(nextInvoiceNumber(['INV-0009', 'x'])).toBe('INV-0010');
  });
  it('adds up items in cents without float drift', () => {
    expect(
      totalCents([
        { quantity: '3.00', rateCents: 1010 },
        { quantity: 0.5, rateCents: 333 },
      ])
    ).toBe(3030 + 167);
  });
  it('only sent invoices go overdue', () => {
    const now = new Date('2026-12-10T00:00:00Z');
    expect(effectiveStatus('sent', '2026-12-09', now)).toBe('overdue');
    expect(effectiveStatus('sent', '2026-12-10', now)).toBe('sent');
    expect(effectiveStatus('draft', '2020-01-01', now)).toBe('draft');
    expect(effectiveStatus('paid', '2020-01-01', now)).toBe('paid');
  });
  it('allows only sensible status moves', () => {
    expect(canMove('draft', 'sent')).toBe(true);
    expect(canMove('sent', 'paid')).toBe(true);
    expect(canMove('paid', 'draft')).toBe(false);
    expect(canMove('cancelled', 'sent')).toBe(false);
    expect(canMove('draft', 'paid')).toBe(false);
  });
  it('stats of nothing, with unknown figures as null', () => {
    expect(invoiceStats([])).toEqual({
      totalRevenue: 0,
      pendingInvoices: 0,
      paidInvoices: 0,
      overdueInvoices: 0,
      averageInvoiceValue: 0,
      collectionRate: 0,
      monthlyGrowth: null,
      averagePaymentDays: null,
    });
  });
  it('keeps only what was sent when partial', () => {
    expect(parseInvoice({ clientName: ' Bo ' }, true)).toEqual({ value: { clientName: 'Bo' } });
  });
});
