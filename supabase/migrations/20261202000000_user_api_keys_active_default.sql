-- The key lookups (server, supabase/functions/_shared/userOpenAI.ts, meeting-transcript-processor)
-- filter on is_active and order by is_default. shared/schema.ts declares both columns; this makes
-- databases built from these migrations match. Safe to run where the columns already exist.
ALTER TABLE public.user_api_keys ADD COLUMN IF NOT EXISTS is_active boolean DEFAULT true;
ALTER TABLE public.user_api_keys ADD COLUMN IF NOT EXISTS is_default boolean DEFAULT false;
