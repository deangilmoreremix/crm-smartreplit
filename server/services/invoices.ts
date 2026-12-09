import { growth } from './prospecting';

export const INVOICE_STATUSES = ['draft', 'sent', 'paid', 'cancelled'] as const;
export const CURRENCIES = ['usd', 'eur', 'gbp', 'cad'] as const;
type Status = (typeof INVOICE_STATUSES)[number];

const text = (v: unknown, max: number) =>
  typeof v === 'string' ? v.trim().slice(0, max) : undefined;
const DATE = /^\d{4}-\d{2}-\d{2}$/;

export type ItemInput = { description: string; quantity: number; rateCents: number };
export type InvoiceInput = {
  invoiceNumber?: string;
  clientName: string;
  clientEmail: string;
  currency: (typeof CURRENCIES)[number];
  status: Status;
  dueDate: string;
  notes: string;
  items: ItemInput[];
};

export const toCents = (dollars: unknown): number | null => {
  const n = Number(dollars);
  return Number.isFinite(n) && n >= 0 && n <= 10_000_000 ? Math.round(n * 100) : null;
};

export function parseItems(input: unknown): { value: ItemInput[] } | { error: string } {
  if (!Array.isArray(input) || input.length === 0 || input.length > 100)
    return { error: 'An invoice needs between 1 and 100 items' };
  const out: ItemInput[] = [];
  for (const i of input) {
    const description = text(i?.description, 300);
    if (!description) return { error: 'Every item needs a description' };
    const quantity = Number(i?.quantity ?? 1);
    if (!Number.isFinite(quantity) || quantity <= 0 || quantity > 1_000_000)
      return { error: `"${description}" needs a quantity above 0` };
    const rateCents = toCents(i?.rate);
    if (rateCents === null) return { error: `"${description}" needs a rate of 0 or more` };
    out.push({ description, quantity: Math.round(quantity * 100) / 100, rateCents });
  }
  return { value: out };
}

export function parseInvoice(
  body: any,
  partial: boolean
): { value: Partial<InvoiceInput> } | { error: string } {
  const b = body && typeof body === 'object' ? body : {};
  const out: Partial<InvoiceInput> = {};
  if (b.clientName !== undefined || !partial) {
    const n = text(b.clientName, 200);
    if (!n) return { error: 'clientName is required' };
    out.clientName = n;
  }
  if (b.clientEmail !== undefined) {
    const e = text(b.clientEmail, 200);
    if (e === undefined || (e !== '' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)))
      return { error: 'clientEmail must be an email address' };
    out.clientEmail = e;
  }
  if (b.invoiceNumber !== undefined) {
    const n = text(b.invoiceNumber, 40);
    if (!n) return { error: 'invoiceNumber cannot be empty' };
    out.invoiceNumber = n;
  }
  if (b.currency !== undefined) {
    if (!CURRENCIES.includes(b.currency))
      return { error: `currency must be one of ${CURRENCIES.join(', ')}` };
    out.currency = b.currency;
  }
  if (b.status !== undefined) {
    if (!INVOICE_STATUSES.includes(b.status))
      return { error: `status must be one of ${INVOICE_STATUSES.join(', ')}` };
    out.status = b.status;
  }
  if (b.dueDate !== undefined || !partial) {
    if (
      typeof b.dueDate !== 'string' ||
      !DATE.test(b.dueDate) ||
      Number.isNaN(Date.parse(b.dueDate))
    )
      return { error: 'dueDate must be a date like 2026-12-31' };
    out.dueDate = b.dueDate;
  }
  if (b.notes !== undefined) out.notes = text(b.notes, 2000) ?? '';
  if (b.items !== undefined || !partial) {
    const items = parseItems(b.items);
    if ('error' in items) return items;
    out.items = items.value;
  }
  return { value: out };
}

/** Next number after the highest INV-#### the user has, e.g. INV-0007 */
export function nextInvoiceNumber(existing: string[]): string {
  const highest = existing.reduce((max, n) => {
    const m = /^INV-(\d+)$/.exec(n);
    return m ? Math.max(max, Number(m[1])) : max;
  }, 0);
  return `INV-${String(highest + 1).padStart(4, '0')}`;
}

export const totalCents = (items: { quantity: number | string; rateCents: number }[]) =>
  items.reduce((sum, i) => sum + Math.round(Number(i.quantity) * i.rateCents), 0);

/** A sent invoice past its due date is overdue (it is not stored, so it cannot go stale) */
export function effectiveStatus(status: string, dueDate: string, now: Date = new Date()): string {
  return status === 'sent' && dueDate < now.toISOString().slice(0, 10) ? 'overdue' : status;
}

/** Only these moves are allowed; paying or cancelling is final */
export function canMove(from: string, to: Status): boolean {
  if (from === to) return true;
  const allowed: Record<string, Status[]> = {
    draft: ['sent', 'cancelled'],
    sent: ['paid', 'cancelled', 'draft'],
    paid: [],
    cancelled: [],
  };
  return (allowed[from] ?? []).includes(to);
}

type Inv = {
  status: string;
  dueDate: string;
  cents: number;
  sentAt: Date | null;
  paidAt: Date | null;
  createdAt: Date;
};

export function invoiceStats(rows: Inv[], now: Date = new Date()) {
  const live = rows.filter((r) => r.status !== 'cancelled');
  const eff = (r: Inv) => effectiveStatus(r.status, r.dueDate, now);
  const paid = live.filter((r) => r.status === 'paid');
  const outstanding = live.filter((r) => r.status === 'sent');
  const sum = (list: Inv[]) => list.reduce((s, r) => s + r.cents, 0);
  const issuedCents = sum(paid) + sum(outstanding);
  const payDays = paid
    .filter((r) => r.sentAt && r.paidAt)
    .map((r) => (r.paidAt!.getTime() - r.sentAt!.getTime()) / 86400000);
  return {
    totalRevenue: sum(paid) / 100,
    pendingInvoices: live.filter((r) => eff(r) === 'sent').length,
    paidInvoices: paid.length,
    overdueInvoices: live.filter((r) => eff(r) === 'overdue').length,
    averageInvoiceValue: live.length ? sum(live) / live.length / 100 : 0,
    collectionRate: issuedCents ? sum(paid) / issuedCents : 0,
    monthlyGrowth: growth(
      paid.filter((r) => r.paidAt).map((r) => ({ createdAt: r.paidAt as Date })),
      now
    ),
    averagePaymentDays: payDays.length ? payDays.reduce((a, b) => a + b, 0) / payDays.length : null,
  };
}
