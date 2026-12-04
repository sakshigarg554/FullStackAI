// Fake eKYC service: answers from a fixed table, no network.
import type { EkycClient, EkycRecord } from '../onboarding/kyc.js';

export class FakeEkycClient implements EkycClient {
  constructor(private readonly records: Record<string, EkycRecord>) {}

  async lookup(pan: string): Promise<EkycRecord | null> {
    return this.records[pan] ?? null;
  }
}
