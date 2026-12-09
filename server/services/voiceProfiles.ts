import { growth } from './prospecting';

export const VOICE_TYPES = ['male', 'female', 'neutral'] as const;
export const VOICE_STATUSES = ['active', 'training', 'inactive'] as const;

export type VoiceProfileInput = {
  name: string;
  description: string;
  voiceType: (typeof VOICE_TYPES)[number];
  language: string;
  accent: string;
  age: string;
  personality: string;
  useCase: string;
  status: (typeof VOICE_STATUSES)[number];
};

const text = (v: unknown, max: number) =>
  typeof v === 'string' ? v.trim().slice(0, max) : undefined;
const TEXT_FIELDS = [
  ['description', 1000],
  ['language', 40],
  ['accent', 40],
  ['age', 40],
  ['personality', 60],
  ['useCase', 60],
] as const;

export function parseVoiceProfile(
  body: any,
  partial: boolean
): { value: Partial<VoiceProfileInput> } | { error: string } {
  const b = body && typeof body === 'object' ? body : {};
  const out: Partial<VoiceProfileInput> = {};
  if (b.name !== undefined || !partial) {
    const name = text(b.name, 100);
    if (!name) return { error: 'name is required' };
    out.name = name;
  }
  for (const [key, max] of TEXT_FIELDS) {
    if (b[key] !== undefined) {
      const v = text(b[key], max);
      if (v === undefined) return { error: `${key} must be text` };
      out[key] = v;
    }
  }
  if (b.voiceType !== undefined) {
    if (!VOICE_TYPES.includes(b.voiceType))
      return { error: `voiceType must be one of ${VOICE_TYPES.join(', ')}` };
    out.voiceType = b.voiceType;
  }
  if (b.status !== undefined) {
    if (!VOICE_STATUSES.includes(b.status))
      return { error: `status must be one of ${VOICE_STATUSES.join(', ')}` };
    out.status = b.status;
  }
  return { value: out };
}

type Row = { name: string; status: string; language: string; usageCount: number; createdAt: Date };

export function voiceStats(rows: Row[], now: Date = new Date()) {
  const used = rows.filter((r) => r.usageCount > 0).sort((a, b) => b.usageCount - a.usageCount);
  return {
    totalProfiles: rows.length,
    activeProfiles: rows.filter((r) => r.status === 'active').length,
    totalUsage: rows.reduce((sum, r) => sum + r.usageCount, 0),
    mostUsedProfile: used[0]?.name ?? '-',
    languageSupport: new Set(rows.map((r) => r.language.toLowerCase())).size,
    monthlyGrowth: growth(rows, now),
    // Nothing measures voice quality or optimisation, so these are reported as unknown rather than invented
    averageQuality: null,
    aiOptimizationScore: null,
  };
}
