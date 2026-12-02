import { describe, it, expect, vi, beforeEach } from 'vitest';

const { generateAI } = vi.hoisted(() => ({ generateAI: vi.fn() }));
vi.mock('../aiGenerate', async (importOriginal) => ({ ...(await importOriginal<any>()), generateAI }));

import { streamAI } from '../openaiStreamService';

const sse = (frames: string[]) => {
  const encoder = new TextEncoder();
  return new Response(
    new ReadableStream({
      start(controller) {
        // split one frame across chunks to exercise buffering
        frames.forEach((f) => controller.enqueue(encoder.encode(f)));
        controller.close();
      },
    }),
    { status: 200, headers: { 'Content-Type': 'text/event-stream' } }
  );
};

describe('streamAI', () => {
  beforeEach(() => generateAI.mockReset());

  it('calls onDelta for each streamed piece and sends the tier', async () => {
    let body: any;
    globalThis.fetch = vi.fn(async (_url: string, init: any) => {
      body = JSON.parse(init.body);
      return sse(['data: {"content":"Hel"}\n\nda', 'ta: {"content":"lo"}\n\n', 'data: [DONE]\n\n']);
    }) as any;
    const deltas: string[] = [];
    const full = await streamAI([{ role: 'user', content: 'hi' }], (d) => deltas.push(d), { model: 'gpt-6.2-astra' });
    expect(deltas).toEqual(['Hel', 'lo']);
    expect(full).toBe('Hello');
    expect(body).toMatchObject({ tier: 'advanced', messages: [{ role: 'user', content: 'hi' }] });
    expect(generateAI).not.toHaveBeenCalled();
  });

  it('falls back to a single request when streaming fails before any text', async () => {
    globalThis.fetch = vi.fn(async () => new Response(JSON.stringify({ error: 'nope' }), { status: 502 })) as any;
    generateAI.mockResolvedValue({ content: 'Fallback reply' });
    const deltas: string[] = [];
    const full = await streamAI(
      [
        { role: 'system', content: 'Be brief' },
        { role: 'user', content: 'hi' },
      ],
      (d) => deltas.push(d)
    );
    expect(full).toBe('Fallback reply');
    expect(deltas).toEqual(['Fallback reply']);
    expect(generateAI).toHaveBeenCalledWith(expect.objectContaining({ system: 'Be brief', prompt: 'user: hi' }));
  });

  it('reports an error after partial text instead of repeating the reply', async () => {
    globalThis.fetch = vi.fn(async () => sse(['data: {"content":"Hi"}\n\n', 'data: {"error":"cut off"}\n\n'])) as any;
    await expect(streamAI([{ role: 'user', content: 'hi' }], () => {})).rejects.toThrow('cut off');
    expect(generateAI).not.toHaveBeenCalled();
  });
});
