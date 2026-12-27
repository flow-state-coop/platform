// Must match the epoch constants in the jobs repo (lib/gb5/constants.ts), which
// is what grants the votes.
const EPOCH_START_MS = Date.UTC(2026, 10, 18, 11, 55);
const EPOCH_INTERVAL_MS = 14 * 24 * 60 * 60 * 1000;
const FIRST_DELAYED_BOUNDARY = 3;
const BOUNDARY_DELAY_MS = 7 * 24 * 60 * 60 * 1000;

function epochBoundary(index: number): number {
  const delay = index >= FIRST_DELAYED_BOUNDARY ? BOUNDARY_DELAY_MS : 0;

  return EPOCH_START_MS + index * EPOCH_INTERVAL_MS + delay;
}

export function getNextEpochCutoff(now: Date): Date {
  let nextBoundary = 1;

  while (now.getTime() >= epochBoundary(nextBoundary)) nextBoundary++;

  return new Date(epochBoundary(nextBoundary));
}
