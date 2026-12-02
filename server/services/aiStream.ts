/**
 * Streaming chat (POST /api/ai/stream) on the user's own OpenAI key.
 *
 * The main API runs through serverless-http on Netlify, which buffers whole responses, so this handler
 * uses web Request/Response objects and runs as its own Netlify streaming function
 * (server/ai-stream.ts). Locally the Express app serves the same handler (server/routes/ai.ts).
 *
 * Request:  { messages: [{role, content}], system?, tier?: 'default' | 'advanced', maxTokens? }
 * Response: text/event-stream of `data: {"content": "..."}` frames, then `data: [DONE]`.
 *           Errors before the stream starts are JSON with a 4xx/5xx status; errors mid-stream are sent
 *           as `data: {"error": "..."}` before [DONE].
 */
import OpenAI from 'openai';
import { verifySupabaseToken } from '../routes/auth';
import { requireEntitlement } from '../middleware/entitlements';
import { getUserApiKey, NO_KEY_MESSAGE } from './userOpenAI';
import { ADVANCED_MODEL, mapLegacyModel } from './openaiModels';
import { waitForDb } from '../db';
import { FeatureKey } from '../types/entitlements';

type ChatMessage = { role: 'user' | 'assistant' | 'system'; content: string };

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

/** Runs the existing AI Tools entitlement middleware outside Express; returns an error response or null. */
async function checkAIToolsEntitlement(userId: string, userEmail?: string): Promise<Response | null> {
  return new Promise((resolve) => {
    const res: any = {
      statusCode: 200,
      status(code: number) {
        this.statusCode = code;
        return this;
      },
      json(body: unknown) {
        resolve(json(this.statusCode, body));
      },
    };
    requireEntitlement(FeatureKey.AI_TOOLS)({ userId, userEmail } as any, res, () => resolve(null)).catch(() =>
      resolve(json(500, { error: 'Entitlement check failed' }))
    );
  });
}

export interface StreamDeps {
  verifyToken?: typeof verifySupabaseToken;
  checkEntitlement?: typeof checkAIToolsEntitlement;
  getApiKey?: typeof getUserApiKey;
  createClient?: (apiKey: string) => Pick<OpenAI, 'responses'>;
}

export async function handleAIStream(request: Request, deps: StreamDeps = {}): Promise<Response> {
  const verifyToken = deps.verifyToken ?? verifySupabaseToken;
  const checkEntitlement = deps.checkEntitlement ?? checkAIToolsEntitlement;
  const getApiKey = deps.getApiKey ?? getUserApiKey;
  const createClient = deps.createClient ?? ((apiKey: string) => new OpenAI({ apiKey }));

  if (request.method !== 'POST') return json(405, { error: 'Method not allowed' });

  const auth = request.headers.get('authorization') || '';
  const user = auth.startsWith('Bearer ') ? await verifyToken(auth.slice(7)) : null;
  if (!user) return json(401, { error: 'Unauthorized - Not authenticated' });

  const denied = await checkEntitlement(user.id, user.email);
  if (denied) return denied;

  let body: any;
  try {
    body = await request.json();
  } catch {
    return json(400, { error: 'Invalid JSON body' });
  }
  const messages: ChatMessage[] = Array.isArray(body?.messages)
    ? body.messages.filter((m: any) => m && typeof m.content === 'string' && ['user', 'assistant', 'system'].includes(m.role))
    : [];
  if (!messages.some((m) => m.role === 'user')) return json(400, { error: 'messages must include a user message' });

  if (!deps.getApiKey) await waitForDb().catch(() => {});
  const key = await getApiKey(user.id);
  if (!key) return json(400, { success: false, error: NO_KEY_MESSAGE, code: 'NO_API_KEY' });

  const model = body.tier === 'advanced' ? ADVANCED_MODEL : mapLegacyModel(key.model);
  const system = [body.system, ...messages.filter((m) => m.role === 'system').map((m) => m.content)]
    .filter(Boolean)
    .join('\n\n');

  let upstream: AsyncIterable<any>;
  try {
    upstream = (await createClient(key.apiKey).responses.create({
      model,
      ...(system ? { instructions: system } : {}),
      input: messages
        .filter((m) => m.role !== 'system')
        .map((m) => ({ role: m.role, content: m.content })) as any,
      max_output_tokens: Math.min(Number(body.maxTokens) || 2000, 8000),
      store: false,
      stream: true,
    } as any)) as any;
  } catch (error: any) {
    return json(502, { success: false, error: error?.message || 'AI request failed' });
  }

  const encoder = new TextEncoder();
  const send = (controller: ReadableStreamDefaultController, data: unknown) =>
    controller.enqueue(encoder.encode(`data: ${typeof data === 'string' ? data : JSON.stringify(data)}\n\n`));

  const stream = new ReadableStream({
    async start(controller) {
      try {
        for await (const event of upstream) {
          if (event?.type === 'response.output_text.delta' && event.delta) {
            send(controller, { content: event.delta });
          } else if (event?.type === 'error' || event?.type === 'response.failed') {
            send(controller, { error: event.message || event.response?.error?.message || 'AI request failed' });
          }
        }
      } catch (error: any) {
        send(controller, { error: error?.message || 'AI stream interrupted' });
      }
      send(controller, '[DONE]');
      controller.close();
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      'X-Accel-Buffering': 'no',
    },
  });
}
