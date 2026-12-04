import { describe, expect, it } from 'vitest';
import { FakeEkycClient } from '../src/fakes/ekyc.js';
import { verifyIdentity } from '../src/onboarding/kyc.js';
import { anApplication } from './helpers.js';

describe('verifyIdentity', () => {
  it('moves to SCREENING when eKYC matches exactly', async () => {
    const ekyc = new FakeEkycClient({ ABCDE1234F: { name: 'Asha Verma', dob: '1990-05-14' } });
    const result = await verifyIdentity(anApplication({ status: 'IN_KYC' }), ekyc);
    expect(result.status).toBe('SCREENING');
  });
});
