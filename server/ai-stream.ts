/**
 * Netlify streaming function for POST /api/ai/stream (see server/services/aiStream.ts).
 * It is a separate function because the main API's serverless-http wrapper buffers whole responses.
 * Built to netlify/functions/ai-stream/index.mjs by `npm run build:ai-stream`.
 */
import './polyfills'; // must be first: Node 20 has no global WebSocket (see polyfills.ts)
import { handleAIStream } from './services/aiStream';

export default async (request: Request) => handleAIStream(request);

export const config = { path: '/api/ai/stream' };
