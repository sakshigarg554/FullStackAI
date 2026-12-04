// In-memory application store, so tests need no database.
import type { Application, ApplicationStore } from '../onboarding/types.js';

export class InMemoryApplicationStore implements ApplicationStore {
  readonly applications: Application[] = [];

  async findByPan(pan: string): Promise<Application[]> {
    await tick();
    return this.applications.filter((a) => a.pan === pan);
  }

  async insert(application: Application): Promise<Application> {
    await tick();
    this.applications.push(application);
    return application;
  }
}

// A real database answers later, not instantly; this makes races possible, as they would be.
const tick = () => new Promise((resolve) => setTimeout(resolve, 1));
