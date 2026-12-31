import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

// A published form, opened from its share link. No sign-in needed.
type Field = {
  id: string;
  type: 'text' | 'email' | 'select' | 'radio' | 'checkbox' | 'textarea' | 'rating';
  label: string;
  required: boolean;
  options?: string[];
  placeholder?: string;
};
type PublicFormData = { id: string; title: string; description: string; fields: Field[] };

export default function PublicForm() {
  const { formId } = useParams<{ formId: string }>();
  const [form, setForm] = useState<PublicFormData | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, string | string[] | number>>({});
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/public/forms/${formId}`)
      .then(async (r) => {
        const body = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(body.error || 'This form is not available');
        if (!cancelled) setForm(body);
      })
      .catch(
        (e) =>
          !cancelled && setLoadError(e instanceof Error ? e.message : 'This form is not available')
      );
    return () => {
      cancelled = true;
    };
  }, [formId]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError(null);
    try {
      const r = await fetch(`/api/public/forms/${formId}/responses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers }),
      });
      const body = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(body.error || 'Could not send your answers');
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not send your answers');
    } finally {
      setSending(false);
    }
  };

  const set = (id: string, value: string | string[] | number) =>
    setAnswers((a) => ({ ...a, [id]: value }));

  if (loadError)
    return (
      <main className="mx-auto max-w-xl p-6">
        <p role="alert">{loadError}</p>
      </main>
    );
  if (!form)
    return (
      <main className="mx-auto max-w-xl p-6">
        <p>Loading…</p>
      </main>
    );
  if (done) {
    return (
      <main className="mx-auto max-w-xl p-6">
        <h1 className="text-2xl font-semibold mb-2">{form.title}</h1>
        <p>Thank you, your answers were sent.</p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-xl p-6">
      <h1 className="text-2xl font-semibold mb-1">{form.title}</h1>
      {form.description && <p className="mb-6 text-gray-600 dark:text-gray-300">{form.description}</p>}
      <form onSubmit={submit} className="space-y-5">
        {form.fields.map((f) => {
          const id = `field-${f.id}`;
          const label = (
            <Label htmlFor={id}>
              {f.label}
              {f.required && <span aria-hidden="true"> *</span>}
            </Label>
          );
          if (f.type === 'textarea') {
            return (
              <div key={f.id}>
                {label}
                <Textarea
                  id={id}
                  placeholder={f.placeholder}
                  onChange={(e) => set(f.id, e.target.value)}
                />
              </div>
            );
          }
          if (f.type === 'select') {
            return (
              <div key={f.id}>
                {label}
                <select
                  id={id}
                  className="w-full rounded border p-2"
                  defaultValue=""
                  onChange={(e) => set(f.id, e.target.value)}
                >
                  <option value="">Choose…</option>
                  {f.options?.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </div>
            );
          }
          if (f.type === 'radio') {
            return (
              <fieldset key={f.id}>
                <legend className="text-sm font-medium">
                  {f.label}
                  {f.required && <span aria-hidden="true"> *</span>}
                </legend>
                {f.options?.map((o) => (
                  <label key={o} className="mr-4 inline-flex items-center gap-1">
                    <input type="radio" name={id} value={o} onChange={() => set(f.id, o)} /> {o}
                  </label>
                ))}
              </fieldset>
            );
          }
          if (f.type === 'checkbox') {
            const chosen = (answers[f.id] as string[] | undefined) ?? [];
            return (
              <fieldset key={f.id}>
                <legend className="text-sm font-medium">
                  {f.label}
                  {f.required && <span aria-hidden="true"> *</span>}
                </legend>
                {f.options?.map((o) => (
                  <label key={o} className="mr-4 inline-flex items-center gap-1">
                    <input
                      type="checkbox"
                      checked={chosen.includes(o)}
                      onChange={(e) =>
                        set(f.id, e.target.checked ? [...chosen, o] : chosen.filter((c) => c !== o))
                      }
                    />{' '}
                    {o}
                  </label>
                ))}
              </fieldset>
            );
          }
          if (f.type === 'rating') {
            return (
              <fieldset key={f.id}>
                <legend className="text-sm font-medium">
                  {f.label}
                  {f.required && <span aria-hidden="true"> *</span>}
                </legend>
                {[1, 2, 3, 4, 5].map((n) => (
                  <label key={n} className="mr-3 inline-flex items-center gap-1">
                    <input type="radio" name={id} value={n} onChange={() => set(f.id, n)} /> {n}
                  </label>
                ))}
              </fieldset>
            );
          }
          return (
            <div key={f.id}>
              {label}
              <Input
                id={id}
                type={f.type === 'email' ? 'email' : 'text'}
                placeholder={f.placeholder}
                onChange={(e) => set(f.id, e.target.value)}
              />
            </div>
          );
        })}
        {error && (
          <p role="alert" className="text-sm text-red-600 dark:text-red-400">
            {error}
          </p>
        )}
        <Button type="submit" disabled={sending}>
          Submit
        </Button>
      </form>
    </main>
  );
}
