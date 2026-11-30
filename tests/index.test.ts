import { describe, expect, it } from 'vitest';
import { wallis } from 'wallis-product';

describe('wallis', () => {
  it('is a function', () => {
    expect(wallis).toBeTypeOf('function');
  });

  it('approaches pi from below', () => {
    let last = 1;
    for (let i = 0; i < 101; i++) {
      const w = wallis(i);

      // greater than last approximation
      expect(w).toBeGreaterThan(last);

      // underestimation of pi
      expect(w).toBeLessThan(Math.PI);

      last = w;
    }
  });
});
