-- SmartCRM (deangilmoreremix/crm-smartreplit): Circle Prospecting (circles of prospects, and the prospects)

CREATE TABLE IF NOT EXISTS public.smartcrm_prospect_circles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  name text NOT NULL,
  industries text[] NOT NULL DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.smartcrm_prospects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  circle_id uuid REFERENCES public.smartcrm_prospect_circles(id) ON DELETE SET NULL,
  name text NOT NULL,
  company text NOT NULL DEFAULT '',
  title text NOT NULL DEFAULT '',
  location text NOT NULL DEFAULT '',
  industry text NOT NULL DEFAULT '',
  connections integer NOT NULL DEFAULT 0 CHECK (connections >= 0),
  engagement numeric(4,3) NOT NULL DEFAULT 0 CHECK (engagement >= 0 AND engagement <= 1),
  status text NOT NULL DEFAULT 'prospect' CHECK (status IN ('prospect','contacted','engaged','qualified','converted')),
  social_profiles jsonb NOT NULL DEFAULT '{}'::jsonb,
  last_activity_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS smartcrm_prospect_circles_profile_idx ON public.smartcrm_prospect_circles (profile_id);
CREATE INDEX IF NOT EXISTS smartcrm_prospects_profile_idx ON public.smartcrm_prospects (profile_id, created_at DESC);
CREATE INDEX IF NOT EXISTS smartcrm_prospects_circle_idx ON public.smartcrm_prospects (circle_id);

COMMENT ON TABLE public.smartcrm_prospect_circles IS 'SmartCRM (deangilmoreremix/crm-smartreplit): named groups of prospects (Circle Prospecting page)';
COMMENT ON TABLE public.smartcrm_prospects IS 'SmartCRM (deangilmoreremix/crm-smartreplit): people being prospected, owned by profile_id';

ALTER TABLE public.smartcrm_prospect_circles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.smartcrm_prospects ENABLE ROW LEVEL SECURITY;

CREATE POLICY "smartcrm owner all" ON public.smartcrm_prospect_circles
  FOR ALL TO authenticated USING (profile_id = (select auth.uid())) WITH CHECK (profile_id = (select auth.uid()));
CREATE POLICY "smartcrm owner all" ON public.smartcrm_prospects
  FOR ALL TO authenticated USING (profile_id = (select auth.uid())) WITH CHECK (profile_id = (select auth.uid()));
