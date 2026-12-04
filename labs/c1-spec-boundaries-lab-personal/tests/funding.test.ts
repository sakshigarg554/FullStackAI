import { describe, expect, it } from 'vitest';
import { fundAccount } from '../src/onboarding/funding.js';
import { anApplication } from './helpers.js';

describe('fundAccount', () => {
  it('activates the account on a ₹10,000 deposit', () => {
    const result = fundAccount(anApplication({ status: 'AWAITING_DEPOSIT' }), 1_000_000);
    expect(result.status).toBe('ACTIVE');
  });
});
