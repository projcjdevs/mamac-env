import { describe, expect, it } from 'vitest';
import { resolveModel } from '../src/core/resolve-models.mjs';

const claude = [
  { id: 'opus', reasoning: 'high', context: 'long', speed: 'slow', cost: 'high' },
  { id: 'sonnet', reasoning: 'high', context: 'long', speed: 'medium', cost: 'medium' },
  { id: 'haiku', reasoning: 'medium', context: 'medium', speed: 'fast', cost: 'low' },
];

describe('resolveModel', () => {
  it('picks the cheap fast model for cheap fast work', () => {
    expect(resolveModel({ reasoning: 'medium', context: 'medium', speed: 'fast', cost: 'low' }, claude).id).toBe('haiku');
  });

  it('never goes below the reasoning a job needs', () => {
    expect(resolveModel({ reasoning: 'high', context: 'medium', speed: 'any', cost: 'any' }, claude).id).toBe('sonnet');
  });

  it('respects a cost cap', () => {
    expect(resolveModel({ reasoning: 'high', context: 'long', cost: 'medium' }, claude).id).toBe('sonnet');
    expect(resolveModel({ reasoning: 'high', context: 'long', cost: 'low' }, claude).id).toBeNull();
  });

  it('returns null with a reason for an empty catalog', () => {
    const r = resolveModel({ reasoning: 'low' }, []);
    expect(r.id).toBeNull();
    expect(r.why).toMatch(/no models/);
  });

  it('prefers the cheaper of two equal models', () => {
    const cat = [
      { id: 'a', reasoning: 'high', context: 'long', speed: 'fast', cost: 'medium' },
      { id: 'b', reasoning: 'high', context: 'long', speed: 'fast', cost: 'low' },
    ];
    expect(resolveModel({ reasoning: 'high', context: 'long' }, cat).id).toBe('b');
  });
});
