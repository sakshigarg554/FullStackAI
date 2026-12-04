import { describe, expect, it } from 'vitest';
import { isEligible } from '../src/onboarding/eligibility.js';
import { TODAY } from './helpers.js';

describe('isEligible', () => {
  it('accepts an adult living in India with a valid PAN', () => {
    expect(isEligible('1990-05-14', 'IN', 'ABCDE1234F', TODAY)).toBe(true);
  });

  it('rejects someone under 18 on the application date', () => {
    expect(isEligible('2010-01-01', 'IN', 'ABCDE1234F', TODAY)).toBe(false);
  });

  it('rejects a badly formatted PAN', () => {
    expect(isEligible('1990-05-14', 'IN', 'ABC123', TODAY)).toBe(false);
  });
});
