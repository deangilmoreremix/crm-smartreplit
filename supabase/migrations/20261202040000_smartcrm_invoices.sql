-- SmartCRM (deangilmoreremix/crm-smartreplit): Invoicing (invoices and their line items)

CREATE TABLE IF NOT EXISTS public.smartcrm_invoices (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  invoice_number text NOT NULL,
  client_name text NOT NULL,
  client_email text NOT NULL DEFAULT '',
  currency text NOT NULL DEFAULT 'usd' CHECK (currency IN ('usd','eur','gbp','cad')),
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','sent','paid','cancelled')),
  due_date date NOT NULL,
  notes text NOT NULL DEFAULT '',
  sent_at timestamptz,
  paid_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (profile_id, invoice_number)
);

CREATE TABLE IF NOT EXISTS public.smartcrm_invoice_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_id uuid NOT NULL REFERENCES public.smartcrm_invoices(id) ON DELETE CASCADE,
  description text NOT NULL,
  quantity numeric(12,2) NOT NULL DEFAULT 1 CHECK (quantity > 0),
  rate_cents integer NOT NULL DEFAULT 0 CHECK (rate_cents >= 0),
  position integer NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS smartcrm_invoices_profile_idx ON public.smartcrm_invoices (profile_id, created_at DESC);
CREATE INDEX IF NOT EXISTS smartcrm_invoice_items_invoice_idx ON public.smartcrm_invoice_items (invoice_id, position);

COMMENT ON TABLE public.smartcrm_invoices IS 'SmartCRM (deangilmoreremix/crm-smartreplit): invoices owned by profile_id; the total is the sum of the items';
COMMENT ON TABLE public.smartcrm_invoice_items IS 'SmartCRM (deangilmoreremix/crm-smartreplit): invoice line items (money in cents)';

ALTER TABLE public.smartcrm_invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.smartcrm_invoice_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "smartcrm owner all" ON public.smartcrm_invoices
  FOR ALL TO authenticated USING (profile_id = (select auth.uid())) WITH CHECK (profile_id = (select auth.uid()));
CREATE POLICY "smartcrm owner all" ON public.smartcrm_invoice_items
  FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM public.smartcrm_invoices i WHERE i.id = invoice_id AND i.profile_id = (select auth.uid())))
  WITH CHECK (EXISTS (SELECT 1 FROM public.smartcrm_invoices i WHERE i.id = invoice_id AND i.profile_id = (select auth.uid())));
