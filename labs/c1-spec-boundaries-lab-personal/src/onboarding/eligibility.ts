// Who may apply: an adult (18+ on the application date), living in India, with a valid PAN.

const PAN_FORMAT = /^[A-Z]{5}[0-9]{4}[A-Z]$/;

export function isEligible(dob: string, residency: string, pan: string, applicationDate = new Date()): boolean {
  return isAdult(dob, applicationDate) && residency === 'IN' && PAN_FORMAT.test(pan);
}

function isAdult(dob: string, on: Date): boolean {
  const birth = new Date(`${dob}T00:00:00Z`);
  if (Number.isNaN(birth.getTime())) return false;
  const eighteenth = new Date(Date.UTC(birth.getUTCFullYear() + 18, birth.getUTCMonth(), birth.getUTCDate()));
  return eighteenth.getTime() <= on.getTime();
}
