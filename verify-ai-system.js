#!/usr/bin/env node

// Checks that the AI pieces a deploy needs are built and wired. Run after `npm run build`:
//   node verify-ai-system.js
// AI runs on each user's own OpenAI key (Settings → API Keys); no server or VITE_ key is needed.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.dirname(fileURLToPath(import.meta.url));
let failed = false;

function check(label, ok) {
  console.log(`${ok ? '✅' : '❌'} ${label}`);
  if (!ok) failed = true;
}

const read = (file) => {
  try {
    return fs.readFileSync(path.join(root, file), 'utf8');
  } catch {
    return '';
  }
};

console.log('🧪 Verifying AI system components...\n');

const api = read('netlify/functions/api/index.mjs');
check('API function bundle exists (netlify/functions/api/index.mjs)', api.length > 0);
check('API bundle includes the Responses API route (/api/ai/generate)', api.includes('/api/ai/generate'));
check('API bundle includes GPT Image 2.6 (/api/ai/image)', api.includes('/api/ai/image'));

const stream = read('netlify/functions/ai-stream/index.mjs');
check('Streaming chat function exists (netlify/functions/ai-stream/index.mjs)', stream.length > 0);
check('Streaming function is routed at /api/ai/stream', stream.includes('/api/ai/stream'));

check('Client build exists (server/public/index.html)', read('server/public/index.html').length > 0);
check('No browser-exposed OpenAI key in client/.env.example', !read('client/.env.example').includes('VITE_OPENAI_API_KEY'));

console.log(failed ? '\n❌ Some AI checks failed. Run `npm run build` and try again.' : '\n🎯 AI system ready to deploy.');
process.exit(failed ? 1 : 0);
