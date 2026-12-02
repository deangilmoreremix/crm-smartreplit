// Feature management: which features a user has = the features of their package, changed by per-user
// overrides (grant or revoke, optionally until a date). A package with the '*' key has every feature.

export type CatalogFeature = {
  id: number;
  featureKey: string | null;
  name: string;
  description: string | null;
  category: string | null;
  isEnabled: boolean | null;
};

export type Override = {
  id: number;
  featureId: number;
  enabled: boolean;
  expiresAt: Date | null;
  grantedBy: string | null;
  grantedAt: Date | null;
};

export type EffectiveFeature = {
  featureId: number;
  overrideId?: number;
  featureKey: string | null;
  name: string | null;
  description: string | null;
  category: string | null;
  enabled: boolean;
  source: 'tier' | 'override';
  expiresAt?: Date | null;
  grantedBy?: string | null;
  grantedAt?: Date | null;
};

const KEY = /^[a-z0-9][a-z0-9_]{0,63}$/;

export type FeatureInput = {
  featureKey: string;
  name: string;
  description: string | null;
  category: string | null;
  isEnabled: boolean;
  dependsOn: string[];
  config: Record<string, unknown>;
};

/** Validate the body of a create (full) or update (partial) request. */
export function parseFeature(
  body: any,
  partial: boolean
): { value: Partial<FeatureInput> } | { error: string } {
  const out: Partial<FeatureInput> = {};
  const b = body && typeof body === 'object' ? body : {};

  if (b.featureKey !== undefined || !partial) {
    if (typeof b.featureKey !== 'string' || !KEY.test(b.featureKey)) {
      return { error: 'featureKey must be lowercase letters, numbers and underscores (max 64)' };
    }
    out.featureKey = b.featureKey;
  }
  if (b.name !== undefined || !partial) {
    if (typeof b.name !== 'string' || !b.name.trim() || b.name.length > 120) {
      return { error: 'name is required (max 120 characters)' };
    }
    out.name = b.name.trim();
  }
  if (b.description !== undefined) out.description = b.description ? String(b.description).slice(0, 1000) : null;
  if (b.category !== undefined) out.category = b.category ? String(b.category).slice(0, 60) : null;
  if (b.isEnabled !== undefined) {
    if (typeof b.isEnabled !== 'boolean') return { error: 'isEnabled must be true or false' };
    out.isEnabled = b.isEnabled;
  }
  if (b.dependsOn !== undefined) {
    if (!Array.isArray(b.dependsOn) || !b.dependsOn.every((k: unknown) => typeof k === 'string' && KEY.test(k))) {
      return { error: 'dependsOn must be a list of feature keys' };
    }
    out.dependsOn = b.dependsOn;
  }
  if (b.metadata !== undefined) {
    if (b.metadata === null || typeof b.metadata !== 'object' || Array.isArray(b.metadata)) {
      return { error: 'metadata must be an object' };
    }
    out.config = b.metadata;
  }
  return { value: out };
}

/**
 * Combine the catalog, the user's package and their overrides.
 * An override that has expired is ignored. A disabled catalog feature is never effective.
 */
export function effectiveFeatures(args: {
  catalog: CatalogFeature[];
  packageKeys: string[];
  overrides: Override[];
  now?: Date;
}): EffectiveFeature[] {
  const now = args.now ?? new Date();
  const everything = args.packageKeys.includes('*');
  const keys = new Set(args.packageKeys);
  const live = new Map<number, Override>();
  for (const o of args.overrides) {
    if (o.expiresAt && o.expiresAt.getTime() <= now.getTime()) continue;
    live.set(o.featureId, o);
  }

  return args.catalog.map((f) => {
    const o = live.get(f.id);
    const base: EffectiveFeature = {
      featureId: f.id,
      featureKey: f.featureKey,
      name: f.name,
      description: f.description,
      category: f.category,
      enabled: false,
      source: 'tier',
    };
    if (f.isEnabled === false) return base;
    if (o) {
      return {
        ...base,
        overrideId: o.id,
        enabled: o.enabled,
        source: 'override',
        expiresAt: o.expiresAt,
        grantedBy: o.grantedBy,
        grantedAt: o.grantedAt,
      };
    }
    return { ...base, enabled: everything || (f.featureKey !== null && keys.has(f.featureKey)) };
  });
}
