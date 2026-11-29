-- CRM companies (additive), polymorphic note/task targets, and per-user UI preferences.
-- Idempotent and non-destructive: existing contacts keep their free-text `company` column;
-- `smartcrm_contacts.company_id` is an optional link only. Table is named smartcrm_crm_companies because the
-- tenant-admin routes (server/routes/companies.ts) already use a `companies` table with a
-- different shape (owner_user_id / company_users).

-- ---------------------------------------------------------------------------
-- smartcrm_crm_companies
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.smartcrm_crm_companies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  domain TEXT,
  industry TEXT,
  size TEXT,
  phone TEXT,
  address JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS smartcrm_idx_crm_companies_user ON public.smartcrm_crm_companies(user_id, name);

ALTER TABLE public.smartcrm_crm_companies ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS crm_companies_owner_all ON public.smartcrm_crm_companies;
CREATE POLICY crm_companies_owner_all ON public.smartcrm_crm_companies
  FOR ALL TO authenticated
  USING (user_id = (SELECT auth.uid()))
  WITH CHECK (user_id = (SELECT auth.uid()));

-- ---------------------------------------------------------------------------
-- smartcrm_contacts.company_id (nullable link; guarded in case smartcrm_contacts is not in this schema)
-- ---------------------------------------------------------------------------
DO $$
BEGIN
  IF to_regclass('public.smartcrm_contacts') IS NOT NULL THEN
    ALTER TABLE public.smartcrm_contacts
      ADD COLUMN IF NOT EXISTS company_id UUID REFERENCES public.smartcrm_crm_companies(id) ON DELETE SET NULL;
    CREATE INDEX IF NOT EXISTS smartcrm_idx_contacts_company_id ON public.smartcrm_contacts(company_id);
  END IF;
END $$;

-- ---------------------------------------------------------------------------
-- note_targets / task_targets: attach a note or task to any record (contact, company, deal)
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.smartcrm_note_targets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  note_id UUID NOT NULL,
  object_type TEXT NOT NULL CHECK (object_type IN ('contact', 'company', 'deal')),
  record_id TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (note_id, object_type, record_id)
);
CREATE INDEX IF NOT EXISTS smartcrm_idx_note_targets_record ON public.smartcrm_note_targets(user_id, object_type, record_id);

CREATE TABLE IF NOT EXISTS public.smartcrm_task_targets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  task_id INTEGER NOT NULL,
  object_type TEXT NOT NULL CHECK (object_type IN ('contact', 'company', 'deal')),
  record_id TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (task_id, object_type, record_id)
);
CREATE INDEX IF NOT EXISTS smartcrm_idx_task_targets_record ON public.smartcrm_task_targets(user_id, object_type, record_id);

-- Foreign keys to smartcrm_notes/smartcrm_tasks are added only when those tables exist with matching key types.
DO $$
BEGIN
  IF to_regclass('public.smartcrm_notes') IS NOT NULL AND NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'smartcrm_note_targets_note_id_fkey'
  ) THEN
    BEGIN
      ALTER TABLE public.smartcrm_note_targets
        ADD CONSTRAINT smartcrm_note_targets_note_id_fkey FOREIGN KEY (note_id) REFERENCES public.smartcrm_notes(id) ON DELETE CASCADE;
    EXCEPTION WHEN datatype_mismatch OR undefined_column THEN
      RAISE NOTICE 'smartcrm_note_targets.note_id FK skipped (smartcrm_notes.id type differs)';
    END;
  END IF;
  IF to_regclass('public.smartcrm_tasks') IS NOT NULL AND NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'smartcrm_task_targets_task_id_fkey'
  ) THEN
    BEGIN
      ALTER TABLE public.smartcrm_task_targets
        ADD CONSTRAINT smartcrm_task_targets_task_id_fkey FOREIGN KEY (task_id) REFERENCES public.smartcrm_tasks(id) ON DELETE CASCADE;
    EXCEPTION WHEN datatype_mismatch OR undefined_column THEN
      RAISE NOTICE 'smartcrm_task_targets.task_id FK skipped (smartcrm_tasks.id type differs)';
    END;
  END IF;
END $$;

ALTER TABLE public.smartcrm_note_targets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.smartcrm_task_targets ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS note_targets_owner_all ON public.smartcrm_note_targets;
CREATE POLICY note_targets_owner_all ON public.smartcrm_note_targets
  FOR ALL TO authenticated
  USING (user_id = (SELECT auth.uid()))
  WITH CHECK (user_id = (SELECT auth.uid()));

DROP POLICY IF EXISTS task_targets_owner_all ON public.smartcrm_task_targets;
CREATE POLICY task_targets_owner_all ON public.smartcrm_task_targets
  FOR ALL TO authenticated
  USING (user_id = (SELECT auth.uid()))
  WITH CHECK (user_id = (SELECT auth.uid()));

-- ---------------------------------------------------------------------------
-- user_ui_preferences: per-user JSON UI state (record layouts, dashboard layouts, ...)
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.smartcrm_user_ui_preferences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  kind TEXT NOT NULL,
  key TEXT NOT NULL,
  value JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, kind, key)
);

ALTER TABLE public.smartcrm_user_ui_preferences ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS user_ui_preferences_owner_all ON public.smartcrm_user_ui_preferences;
CREATE POLICY user_ui_preferences_owner_all ON public.smartcrm_user_ui_preferences
  FOR ALL TO authenticated
  USING (user_id = (SELECT auth.uid()))
  WITH CHECK (user_id = (SELECT auth.uid()));
