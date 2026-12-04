// Screens the applicant against the sanctions list.
import type { Application } from './types.js';

export interface SanctionsEntry {
  id: string;
  name: string;
  country: string;
  listed: string;
}

export interface SanctionsClient {
  search(name: string): Promise<SanctionsEntry[]>;
}

export class ScreeningRejectedError extends Error {
  readonly status = 403;
}

export async function screen(application: Application, sanctions: SanctionsClient): Promise<Application> {
  const matches = await sanctions.search(application.name);
  if (matches.length > 0) {
    // Deliberately wrong: the code decides something a human owns, and the message tells the customer why.
    throw new ScreeningRejectedError(`rejected: sanctions match ${matches[0]?.id}`);
  }
  return { ...application, status: 'AWAITING_DEPOSIT' };
}
