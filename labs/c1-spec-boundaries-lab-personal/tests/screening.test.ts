import { describe, expect, it } from 'vitest';
import { FakeSanctionsClient } from '../src/fakes/sanctions.js';
import { screen } from '../src/onboarding/screening.js';
import { anApplication } from './helpers.js';

describe('screen', () => {
  it('moves to AWAITING_DEPOSIT when nobody on the list matches', async () => {
    const result = await screen(anApplication({ status: 'SCREENING' }), new FakeSanctionsClient());
    expect(result.status).toBe('AWAITING_DEPOSIT');
  });
});
