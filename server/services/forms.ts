import { randomUUID } from 'node:crypto';
import { growth } from './prospecting';

export const FIELD_TYPES = [
  'text',
  'email',
  'select',
  'radio',
  'checkbox',
  'textarea',
  'rating',
] as const;
export const FORM_STATUSES = ['draft', 'published', 'archived'] as const;
type FieldType = (typeof FIELD_TYPES)[number];
const CHOICE: FieldType[] = ['select', 'radio', 'checkbox'];

export type FormField = {
  id: string;
  type: FieldType;
  label: string;
  required: boolean;
  options?: string[];
  placeholder?: string;
};

const text = (v: unknown, max: number) =>
  typeof v === 'string' ? v.trim().slice(0, max) : undefined;

export function parseFields(input: unknown): { value: FormField[] } | { error: string } {
  if (!Array.isArray(input) || input.length > 50)
    return { error: 'fields must be a list of at most 50 fields' };
  const out: FormField[] = [];
  const ids = new Set<string>();
  for (const f of input) {
    if (!f || typeof f !== 'object') return { error: 'each field must be an object' };
    const label = text((f as any).label, 200);
    if (!label) return { error: 'every field needs a label' };
    if (!FIELD_TYPES.includes((f as any).type))
      return { error: `field type must be one of ${FIELD_TYPES.join(', ')}` };
    const type = (f as any).type as FieldType;
    const id = text((f as any).id, 64) || randomUUID();
    if (ids.has(id)) return { error: 'field ids must be unique' };
    ids.add(id);
    const field: FormField = { id, type, label, required: (f as any).required === true };
    if (CHOICE.includes(type)) {
      const options = Array.isArray((f as any).options)
        ? (f as any).options.map((o: unknown) => text(o, 200)).filter(Boolean)
        : [];
      if (options.length === 0) return { error: `"${label}" needs at least one option` };
      field.options = options as string[];
    }
    const placeholder = text((f as any).placeholder, 200);
    if (placeholder) field.placeholder = placeholder;
    out.push(field);
  }
  return { value: out };
}

export type FormInput = {
  title: string;
  description: string;
  status: (typeof FORM_STATUSES)[number];
  fields: FormField[];
};

export function parseForm(
  body: any,
  partial: boolean
): { value: Partial<FormInput> } | { error: string } {
  const b = body && typeof body === 'object' ? body : {};
  const out: Partial<FormInput> = {};
  if (b.title !== undefined || !partial) {
    const title = text(b.title, 200);
    if (!title) return { error: 'title is required' };
    out.title = title;
  }
  if (b.description !== undefined) {
    const d = text(b.description, 2000);
    if (d === undefined) return { error: 'description must be text' };
    out.description = d;
  }
  if (b.status !== undefined) {
    if (!FORM_STATUSES.includes(b.status))
      return { error: `status must be one of ${FORM_STATUSES.join(', ')}` };
    out.status = b.status;
  }
  if (b.fields !== undefined) {
    const f = parseFields(b.fields);
    if ('error' in f) return f;
    out.fields = f.value;
  }
  return { value: out };
}

/**
 * Check a submitted response against the form's fields. Required fields must be answered.
 * `completed` is true when every field (required or not) was answered.
 */
export function validateAnswers(
  fields: FormField[],
  answers: unknown
): { value: Record<string, string | string[] | number>; completed: boolean } | { error: string } {
  if (!answers || typeof answers !== 'object' || Array.isArray(answers))
    return { error: 'answers must be an object' };
  const given = answers as Record<string, unknown>;
  const known = new Set(fields.map((f) => f.id));
  if (Object.keys(given).some((k) => !known.has(k)))
    return { error: 'answers include a field this form does not have' };

  const out: Record<string, string | string[] | number> = {};
  let answered = 0;
  for (const f of fields) {
    const raw = given[f.id];
    const empty =
      raw === undefined || raw === null || raw === '' || (Array.isArray(raw) && raw.length === 0);
    if (empty) {
      if (f.required) return { error: `"${f.label}" is required` };
      continue;
    }
    if (f.type === 'rating') {
      const n = Number(raw);
      if (!Number.isInteger(n) || n < 1 || n > 5)
        return { error: `"${f.label}" must be a rating from 1 to 5` };
      out[f.id] = n;
    } else if (f.type === 'checkbox') {
      if (
        !Array.isArray(raw) ||
        !raw.every((v) => typeof v === 'string' && f.options!.includes(v))
      ) {
        return { error: `"${f.label}" has an answer that is not one of its options` };
      }
      out[f.id] = raw as string[];
    } else if (f.type === 'select' || f.type === 'radio') {
      if (typeof raw !== 'string' || !f.options!.includes(raw))
        return { error: `"${f.label}" has an answer that is not one of its options` };
      out[f.id] = raw;
    } else {
      if (typeof raw !== 'string') return { error: `"${f.label}" must be text` };
      const v = raw.trim().slice(0, 5000);
      if (f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))
        return { error: `"${f.label}" must be an email address` };
      out[f.id] = v;
    }
    answered += 1;
  }
  return { value: out, completed: fields.length > 0 && answered === fields.length };
}

type Resp = { formId: string; completed: boolean; createdAt: Date };
const DAY = 24 * 60 * 60 * 1000;

export function formSummary(form: { id: string; fields: unknown }, responses: Resp[]) {
  const mine = responses.filter((r) => r.formId === form.id);
  return {
    responses: mine.length,
    completionRate: mine.length ? mine.filter((r) => r.completed).length / mine.length : 0,
  };
}

export function formStats(forms: { status: string }[], responses: Resp[], now: Date = new Date()) {
  const t = now.getTime();
  const within = (from: number, to: number) =>
    responses.filter((r) => t - r.createdAt.getTime() >= from && t - r.createdAt.getTime() < to)
      .length;
  return {
    totalForms: forms.length,
    activeForms: forms.filter((f) => f.status === 'published').length,
    totalResponses: responses.length,
    averageCompletionRate: responses.length
      ? responses.filter((r) => r.completed).length / responses.length
      : 0,
    monthlyGrowth: growth(responses, now),
    // Nothing scores forms, so this is reported as unknown rather than invented
    aiOptimizationScore: null as number | null,
    trends: {
      thisWeek: within(0, 7 * DAY),
      lastWeek: within(7 * DAY, 14 * DAY),
      thisMonth: within(0, 30 * DAY),
      lastMonth: within(30 * DAY, 60 * DAY),
    },
  };
}
