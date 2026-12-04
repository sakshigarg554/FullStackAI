// Fake sanctions service: searches sanctions-list.json (made-up names), no network.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { SanctionsClient, SanctionsEntry } from '../onboarding/screening.js';

const LIST: SanctionsEntry[] = JSON.parse(readFileSync(join(import.meta.dirname, 'sanctions-list.json'), 'utf8'));

export class FakeSanctionsClient implements SanctionsClient {
  constructor(private readonly list: SanctionsEntry[] = LIST) {}

  async search(name: string): Promise<SanctionsEntry[]> {
    const wanted = name.trim().toLowerCase();
    return this.list.filter((entry) => entry.name.toLowerCase() === wanted);
  }
}
