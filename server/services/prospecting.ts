// Circle Prospecting: input checks and the numbers shown on the page, all computed from the rows.
export const STATUSES = ['prospect', 'contacted', 'engaged', 'qualified', 'converted'] as const;
export type ProspectStatus = (typeof STATUSES)[number];

const str = (v: unknown, max: number) =>
  typeof v === 'string' ? v.trim().slice(0, max) : undefined;
const SOCIAL = ['linkedin', 'twitter', 'website'] as const;

export type ProspectInput = {
  name: string;
  company: string;
  title: string;
  location: string;
  industry: string;
  connections: number;
  engagement: string;
  status: ProspectStatus;
  socialProfiles: Record<string, string>;
  circleId: string | null;
};

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function parseProspect(
  body: any,
  partial: boolean
): { value: Partial<ProspectInput> } | { error: string } {
  const b = body && typeof body === 'object' ? body : {};
  const out: Partial<ProspectInput> = {};

  if (b.name !== undefined || !partial) {
    const name = str(b.name, 120);
    if (!name) return { error: 'name is required' };
    out.name = name;
  }
  for (const [key, max] of [
    ['company', 120],
    ['title', 120],
    ['location', 120],
    ['industry', 80],
  ] as const) {
    if (b[key] !== undefined) {
      const v = str(b[key], max);
      if (v === undefined) return { error: `${key} must be text` };
      out[key] = v;
    }
  }
  if (b.connections !== undefined) {
    if (!Number.isInteger(b.connections) || b.connections < 0 || b.connections > 1_000_000) {
      return { error: 'connections must be a whole number of 0 or more' };
    }
    out.connections = b.connections;
  }
  if (b.engagement !== undefined) {
    const n = Number(b.engagement);
    if (!Number.isFinite(n) || n < 0 || n > 1)
      return { error: 'engagement must be between 0 and 1' };
    out.engagement = n.toFixed(3);
  }
  if (b.status !== undefined) {
    if (!STATUSES.includes(b.status))
      return { error: `status must be one of ${STATUSES.join(', ')}` };
    out.status = b.status;
  }
  if (b.socialProfiles !== undefined) {
    if (
      !b.socialProfiles ||
      typeof b.socialProfiles !== 'object' ||
      Array.isArray(b.socialProfiles)
    ) {
      return { error: 'socialProfiles must be an object' };
    }
    const social: Record<string, string> = {};
    for (const k of SOCIAL) {
      const v = str(b.socialProfiles[k], 300);
      if (v) social[k] = v;
    }
    out.socialProfiles = social;
  }
  if (b.circleId !== undefined) {
    if (b.circleId !== null && !(typeof b.circleId === 'string' && UUID.test(b.circleId))) {
      return { error: 'circleId must be a circle id or null' };
    }
    out.circleId = b.circleId;
  }
  return { value: out };
}

export function parseCircle(
  body: any,
  partial: boolean
): { value: { name?: string; industries?: string[] } } | { error: string } {
  const b = body && typeof body === 'object' ? body : {};
  const out: { name?: string; industries?: string[] } = {};
  if (b.name !== undefined || !partial) {
    const name = str(b.name, 120);
    if (!name) return { error: 'name is required' };
    out.name = name;
  }
  if (b.industries !== undefined) {
    if (
      !Array.isArray(b.industries) ||
      b.industries.length > 30 ||
      !b.industries.every((i: unknown) => typeof i === 'string')
    ) {
      return { error: 'industries must be a list of text' };
    }
    out.industries = Array.from(
      new Set(b.industries.map((i: string) => i.trim().slice(0, 80)).filter(Boolean))
    );
  }
  return { value: out };
}

type Row = {
  status: string;
  connections: number;
  engagement: string | number;
  createdAt: Date;
  circleId?: string | null;
};
const DAY = 24 * 60 * 60 * 1000;
const avg = (rows: Row[]) =>
  rows.length ? rows.reduce((s, r) => s + Number(r.engagement), 0) / rows.length : 0;

/** New prospects in the last 30 days compared with the 30 days before; null when there is no earlier period to compare with. */
export function growth(rows: Pick<Row, 'createdAt'>[], now: Date = new Date()): number | null {
  const t = now.getTime();
  const recent = rows.filter((r) => t - r.createdAt.getTime() < 30 * DAY).length;
  const before = rows.filter(
    (r) => t - r.createdAt.getTime() >= 30 * DAY && t - r.createdAt.getTime() < 60 * DAY
  ).length;
  return before === 0 ? null : (recent - before) / before;
}

export function prospectStats(rows: Row[], circleCount: number, now: Date = new Date()) {
  const total = rows.length;
  return {
    totalProspects: total,
    activeCircles: circleCount,
    conversionRate: total ? rows.filter((r) => r.status === 'converted').length / total : 0,
    engagementRate: avg(rows),
    monthlyGrowth: growth(rows, now),
    aiAccuracy: null as number | null, // nothing measures prediction accuracy, so it is reported as unknown
  };
}

export function circleSummary(
  circle: { id: string; name: string; industries: string[] },
  rows: Row[],
  now: Date = new Date()
) {
  const members = rows.filter((r) => r.circleId === circle.id);
  return {
    id: circle.id,
    name: circle.name,
    industries: circle.industries,
    members: members.length,
    connections: members.reduce((s, r) => s + r.connections, 0),
    engagement: avg(members),
    growth: growth(members, now),
  };
}
