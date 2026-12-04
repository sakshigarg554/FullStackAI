// Takes the opening deposit. Amounts are in paise (integers): ₹10,000 = 1,000,000 paise.
import type { Application } from './types.js';

export const MIN_DEPOSIT_PAISE = 1_000_000;

export class DepositTooSmallError extends Error {
  readonly status = 422;
}

export function fundAccount(application: Application, amountPaise: number): Application {
  if (!Number.isInteger(amountPaise) || amountPaise < MIN_DEPOSIT_PAISE) {
    throw new DepositTooSmallError(`Minimum opening deposit is ₹10,000 (got ${amountPaise} paise)`);
  }
  return { ...application, status: 'ACTIVE' };
}
