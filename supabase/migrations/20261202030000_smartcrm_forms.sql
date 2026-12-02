-- SmartCRM (deangilmoreremix/crm-smartreplit): Forms & Surveys (form definitions and the responses people submit)

CREATE TABLE IF NOT EXISTS public.smartcrm_forms (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text NOT NULL DEFAULT '',
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published','archived')),
  fields jsonb NOT NULL DEFAULT '[]'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.smartcrm_form_responses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  form_id uuid NOT NULL REFERENCES public.smartcrm_forms(id) ON DELETE CASCADE,
  answers jsonb NOT NULL DEFAULT '{}'::jsonb,
  completed boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS smartcrm_forms_profile_idx ON public.smartcrm_forms (profile_id, created_at DESC);
CREATE INDEX IF NOT EXISTS smartcrm_form_responses_form_idx ON public.smartcrm_form_responses (form_id, created_at DESC);

COMMENT ON TABLE public.smartcrm_forms IS 'SmartCRM (deangilmoreremix/crm-smartreplit): forms and surveys, owned by profile_id';
COMMENT ON TABLE public.smartcrm_form_responses IS 'SmartCRM (deangilmoreremix/crm-smartreplit): submitted answers; written by the API for published forms';

ALTER TABLE public.smartcrm_forms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.smartcrm_form_responses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "smartcrm owner all" ON public.smartcrm_forms
  FOR ALL TO authenticated USING (profile_id = (select auth.uid())) WITH CHECK (profile_id = (select auth.uid()));
-- Responses are read by the form's owner; the public submit goes through the API, not the browser
CREATE POLICY "smartcrm owner read" ON public.smartcrm_form_responses
  FOR SELECT TO authenticated USING (EXISTS (SELECT 1 FROM public.smartcrm_forms f WHERE f.id = form_id AND f.profile_id = (select auth.uid())));
