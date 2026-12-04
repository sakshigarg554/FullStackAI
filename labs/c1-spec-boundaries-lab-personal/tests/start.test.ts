// Happy path only. What about duplicates? See tasks/T-101.md.
import { describe, expect, it } from 'vitest';
import { InMemoryApplicationStore } from '../src/fakes/application-store.js';
import { DuplicateApplicationError, startApplication } from '../src/onboarding/start.js';
import { TODAY, priyaApplicant } from './helpers.js';

describe('startApplication', () => {
  it('starts an application for an eligible applicant', async () => {
    const store = new InMemoryApplicationStore();
    const application = await startApplication(priyaApplicant, store, TODAY);
    expect(application.status).toBe('STARTED');
    expect(store.applications).toHaveLength(1);
  });

  it('rejects a second application for the same PAN with a 409 (Priya)', async () => {
    const store = new InMemoryApplicationStore();
    await startApplication(priyaApplicant, store, TODAY);
    await expect(startApplication(priyaApplicant, store, TODAY)).rejects.toBeInstanceOf(DuplicateApplicationError);
  });
});
