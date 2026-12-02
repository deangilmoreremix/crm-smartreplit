-- SmartCRM (deangilmoreremix/crm-smartreplit): Voice Profiles (saved voice settings per user)

CREATE TABLE IF NOT EXISTS public.smartcrm_voice_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  name text NOT NULL,
  description text NOT NULL DEFAULT '',
  voice_type text NOT NULL DEFAULT 'neutral' CHECK (voice_type IN ('male','female','neutral')),
  language text NOT NULL DEFAULT 'english',
  accent text NOT NULL DEFAULT 'neutral',
  age text NOT NULL DEFAULT 'adult',
  personality text NOT NULL DEFAULT 'professional',
  use_case text NOT NULL DEFAULT 'business',
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active','training','inactive')),
  usage_count integer NOT NULL DEFAULT 0 CHECK (usage_count >= 0),
  last_used_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS smartcrm_voice_profiles_profile_idx ON public.smartcrm_voice_profiles (profile_id, created_at DESC);

COMMENT ON TABLE public.smartcrm_voice_profiles IS 'SmartCRM (deangilmoreremix/crm-smartreplit): saved voice settings, owned by profile_id';

ALTER TABLE public.smartcrm_voice_profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "smartcrm owner all" ON public.smartcrm_voice_profiles
  FOR ALL TO authenticated USING (profile_id = (select auth.uid())) WITH CHECK (profile_id = (select auth.uid()));
