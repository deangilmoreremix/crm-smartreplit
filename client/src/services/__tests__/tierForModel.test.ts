import { describe, it, expect } from 'vitest';
import { tierForModel } from '../aiGenerate';

describe('tierForModel', () => {
  it('sends Sol to the default tier and Astra to the advanced tier', () => {
    expect(tierForModel('gpt-6.2-sol')).toBe('default');
    expect(tierForModel('gpt-6.2-astra')).toBe('advanced');
  });

  it('keeps older advanced IDs on the advanced tier', () => {
    for (const id of ['gpt-6.1-sol', 'gpt-4o', 'gpt-4.1', 'o3', 'gemini-pro']) {
      expect(tierForModel(id)).toBe('advanced');
    }
    expect(tierForModel('gpt-6-luna')).toBe('default');
    expect(tierForModel(undefined)).toBe('default');
  });
});
