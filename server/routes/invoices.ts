import type { Express, Request, Response } from 'express';
import { and, asc, desc, eq, inArray } from 'drizzle-orm';
import { requireAuth } from './auth';
import { db } from '../db';
import { invoices, invoiceItems } from '../../shared/schema';
import * as svc from '../services/invoices';

// Invoicing: invoices with line items, owned by the signed-in user. Nothing here emails the client or
// takes payment; "sent" and "paid" are statuses you set.
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
type Item = typeof invoiceItems.$inferSelect;

const present = (inv: typeof invoices.$inferSelect, items: Item[]) => {
  const mine = items.filter((i) => i.invoiceId === inv.id).sort((a, b) => a.position - b.position);
  return {
    id: inv.id,
    invoiceNumber: inv.invoiceNumber,
    clientName: inv.clientName,
    clientEmail: inv.clientEmail,
    currency: inv.currency,
    notes: inv.notes,
    amount: svc.totalCents(mine) / 100,
    status: svc.effectiveStatus(inv.status, inv.dueDate),
    dueDate: inv.dueDate,
    createdDate: inv.createdAt.toISOString(),
    items: mine.map((i) => ({
      id: i.id,
      description: i.description,
      quantity: Number(i.quantity),
      rate: i.rateCents / 100,
      amount: Math.round(Number(i.quantity) * i.rateCents) / 100,
    })),
  };
};

export function registerInvoiceRoutes(app: Express): void {
  const auth = requireAuth({ checkEntitlement: false });
  const guard =
    (h: (req: any, res: Response) => Promise<unknown>) => async (req: Request, res: Response) => {
      try {
        if (!db) return res.status(503).json({ error: 'Database not configured' });
        await h(req, res);
      } catch (error: any) {
        if (error?.code === '23505')
          return res.status(409).json({ error: 'You already have an invoice with that number' });
        console.error('Invoices error:', error);
        if (!res.headersSent) res.status(500).json({ error: 'Request failed' });
      }
    };
  const idOk = (req: Request, res: Response) => {
    if (!UUID.test(req.params.id)) {
      res.status(400).json({ error: 'Invalid id' });
      return false;
    }
    return true;
  };
  const itemsOf = async (ids: string[]) =>
    ids.length
      ? await db!
          .select()
          .from(invoiceItems)
          .where(inArray(invoiceItems.invoiceId, ids))
          .orderBy(asc(invoiceItems.position))
      : [];
  const mine = (id: string, userId: string) =>
    and(eq(invoices.id, id), eq(invoices.profileId, userId));

  app.get(
    '/api/invoices',
    auth,
    guard(async (req, res) => {
      const rows = await db!
        .select()
        .from(invoices)
        .where(eq(invoices.profileId, req.userId))
        .orderBy(desc(invoices.createdAt));
      const items = await itemsOf(rows.map((r) => r.id));
      res.json(rows.map((r) => present(r, items)));
    })
  );

  // Registered before /:id
  app.get(
    '/api/invoices/stats',
    auth,
    guard(async (req, res) => {
      const rows = await db!.select().from(invoices).where(eq(invoices.profileId, req.userId));
      const items = await itemsOf(rows.map((r) => r.id));
      res.json(
        svc.invoiceStats(
          rows.map((r) => ({
            status: r.status,
            dueDate: r.dueDate,
            cents: svc.totalCents(items.filter((i) => i.invoiceId === r.id)),
            sentAt: r.sentAt,
            paidAt: r.paidAt,
            createdAt: r.createdAt,
          }))
        )
      );
    })
  );

  app.get(
    '/api/invoices/:id',
    auth,
    guard(async (req, res) => {
      if (!idOk(req, res)) return;
      const [inv] = await db!.select().from(invoices).where(mine(req.params.id, req.userId));
      if (!inv) return res.status(404).json({ error: 'Invoice not found' });
      res.json(present(inv, await itemsOf([inv.id])));
    })
  );

  app.post(
    '/api/invoices',
    auth,
    guard(async (req, res) => {
      const parsed = svc.parseInvoice(req.body, false);
      if ('error' in parsed) return res.status(400).json({ error: parsed.error });
      const { items, status, ...fields } = parsed.value as svc.InvoiceInput;
      if (status && status !== 'draft' && status !== 'sent')
        return res.status(400).json({ error: 'A new invoice is a draft or sent' });
      const existing = await db!
        .select({ n: invoices.invoiceNumber })
        .from(invoices)
        .where(eq(invoices.profileId, req.userId));
      const invoiceNumber = fields.invoiceNumber ?? svc.nextInvoiceNumber(existing.map((e) => e.n));
      const created = await db!.transaction(async (tx) => {
        const [inv] = await tx
          .insert(invoices)
          .values({
            ...fields,
            invoiceNumber,
            status: status ?? 'draft',
            sentAt: status === 'sent' ? new Date() : null,
            profileId: req.userId,
          } as any)
          .returning();
        const rows = await tx
          .insert(invoiceItems)
          .values(
            items.map((i, position) => ({
              invoiceId: inv.id,
              description: i.description,
              quantity: String(i.quantity),
              rateCents: i.rateCents,
              position,
            }))
          )
          .returning();
        return present(inv, rows);
      });
      res.status(201).json(created);
    })
  );

  app.patch(
    '/api/invoices/:id',
    auth,
    guard(async (req, res) => {
      if (!idOk(req, res)) return;
      const parsed = svc.parseInvoice(req.body, true);
      if ('error' in parsed) return res.status(400).json({ error: parsed.error });
      if (Object.keys(parsed.value).length === 0)
        return res.status(400).json({ error: 'Nothing to update' });
      const [current] = await db!.select().from(invoices).where(mine(req.params.id, req.userId));
      if (!current) return res.status(404).json({ error: 'Invoice not found' });

      const { items, status, ...fields } = parsed.value as Partial<svc.InvoiceInput>;
      const editsContent = items !== undefined || Object.keys(fields).length > 0;
      if (editsContent && current.status !== 'draft')
        return res.status(409).json({ error: 'Only a draft invoice can be edited' });
      if (status && !svc.canMove(current.status, status)) {
        return res
          .status(409)
          .json({ error: `A ${current.status} invoice cannot become ${status}` });
      }
      const stamps: Record<string, Date | null> = {};
      if (status === 'sent' && current.status !== 'sent') stamps.sentAt = new Date();
      if (status === 'draft') stamps.sentAt = null;
      if (status === 'paid') stamps.paidAt = new Date();

      const updated = await db!.transaction(async (tx) => {
        const [inv] = await tx
          .update(invoices)
          .set({
            ...fields,
            ...(status ? { status } : {}),
            ...stamps,
            updatedAt: new Date(),
          } as any)
          .where(mine(req.params.id, req.userId))
          .returning();
        if (items) {
          await tx.delete(invoiceItems).where(eq(invoiceItems.invoiceId, inv.id));
          await tx
            .insert(invoiceItems)
            .values(
              items.map((i, position) => ({
                invoiceId: inv.id,
                description: i.description,
                quantity: String(i.quantity),
                rateCents: i.rateCents,
                position,
              }))
            );
        }
        const rows = await tx.select().from(invoiceItems).where(eq(invoiceItems.invoiceId, inv.id));
        return present(inv, rows);
      });
      res.json(updated);
    })
  );

  app.delete(
    '/api/invoices/:id',
    auth,
    guard(async (req, res) => {
      if (!idOk(req, res)) return;
      const [current] = await db!
        .select({ status: invoices.status })
        .from(invoices)
        .where(mine(req.params.id, req.userId));
      if (!current) return res.status(404).json({ error: 'Invoice not found' });
      if (current.status === 'paid')
        return res.status(409).json({ error: 'A paid invoice cannot be deleted' });
      await db!.delete(invoices).where(mine(req.params.id, req.userId));
      res.json({ success: true });
    })
  );
}
