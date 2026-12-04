// Test data shared by the tests.
import type { Applicant, Application } from '../src/onboarding/types.js';

export const TODAY = new Date('2026-12-01T10:00:00Z');

export const priyaApplicant: Applicant = {
  name: 'Asha Verma',
  dob: '1990-05-14',
  residency: 'IN',
  pan: 'ABCDE1234F',
  mobile: '+919800000001',
  email: 'asha@example.com',
};

export function anApplication(overrides: Partial<Application> = {}): Application {
  return { ...priyaApplicant, id: 'app-1', status: 'STARTED', createdAt: TODAY, ...overrides };
}
