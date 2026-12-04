// Checks the applicant's identity against the eKYC service.
import type { Application } from './types.js';

export interface EkycRecord {
  name: string;
  dob: string;
}

export interface EkycClient {
  lookup(pan: string): Promise<EkycRecord | null>;
}

export async function verifyIdentity(application: Application, ekyc: EkycClient): Promise<Application> {
  const record = await ekyc.lookup(application.pan);
  // Names are compared exactly: "Ravi Kumar" and "RAVI  KUMAR" do not match.
  if (record && record.name === application.name && record.dob === application.dob) {
    return { ...application, status: 'SCREENING' };
  }
  return { ...application, status: 'DECLINED' };
}
