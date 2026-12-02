-- SmartCRM (deangilmoreremix/crm-smartreplit): feature management admin screen.
-- Additive only: new nullable columns and one unique index per table.

ALTER TABLE public.smartcrm_features
  ADD COLUMN IF NOT EXISTS feature_key text,
  ADD COLUMN IF NOT EXISTS depends_on text[] NOT NULL DEFAULT '{}';

CREATE UNIQUE INDEX IF NOT EXISTS smartcrm_features_feature_key_uidx
  ON public.smartcrm_features (feature_key);

ALTER TABLE public.smartcrm_user_features
  ADD COLUMN IF NOT EXISTS expires_at timestamptz,
  ADD COLUMN IF NOT EXISTS granted_by uuid,
  ADD COLUMN IF NOT EXISTS granted_at timestamptz DEFAULT now();

CREATE UNIQUE INDEX IF NOT EXISTS smartcrm_user_features_user_feature_uidx
  ON public.smartcrm_user_features (user_id, feature_id);
CREATE INDEX IF NOT EXISTS smartcrm_package_features_package_idx
  ON public.smartcrm_package_features (package);

COMMENT ON COLUMN public.smartcrm_features.feature_key IS 'SmartCRM (deangilmoreremix/crm-smartreplit): stable key matched against smartcrm_package_features.feature_key';

-- One catalog row for every feature key the packages already reference (name is the key made readable)
INSERT INTO public.smartcrm_features (feature_key, name, category)
SELECT DISTINCT pf.feature_key, initcap(replace(pf.feature_key, '_', ' ')), 'core_crm'
FROM public.smartcrm_package_features pf
WHERE pf.feature_key <> '*'
  AND NOT EXISTS (SELECT 1 FROM public.smartcrm_features f WHERE f.feature_key = pf.feature_key OR f.name = initcap(replace(pf.feature_key, '_', ' ')))
ON CONFLICT DO NOTHING;
