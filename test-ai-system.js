#!/usr/bin/env node

// Runs the AI unit tests (server AI routes and services, client AI services and components).
//   node test-ai-system.js
// For a live check against the OpenAI API, follow docs/AI_TEST_CHECKLIST.md on a deploy preview.
import { spawnSync } from 'child_process';

const tests = [
  'server/services/__tests__',
  'server/routes/__tests__',
  'client/src/services/__tests__',
  'client/src/hooks/__tests__/useContactStoreEnrich.test.ts',
  'client/src/store/__tests__/aiIntegrationEnrich.test.ts',
  'client/src/lib/__tests__',
  'client/src/components/shared/__tests__',
  'client/src/components/contacts/__tests__',
  'client/src/components/ai/__tests__',
  'client/src/components/twenty/__tests__/ContactsBoardActions.test.tsx',
];

const result = spawnSync('npx', ['vitest', 'run', ...tests, '--pool=forks'], { stdio: 'inherit' });
process.exit(result.status ?? 1);
