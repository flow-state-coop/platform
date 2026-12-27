// Must match EPOCH_START_TIMESTAMP, EPOCH_INTERVAL_SECONDS and
// MOVED_EPOCH_BOUNDARIES in the jobs repo (lib/gb5/constants.ts), which is what
// grants the votes.
const EPOCH_START_MS = Date.UTC(2026, 10, 18, 11, 55);
const EPOCH_INTERVAL_MS = 14 * 24 * 60 * 60 * 1000;
const MOVED_EPOCH_BOUNDARIES_MS: Record<number, number> = {
  3: Date.UTC(2027, 0, 6, 11, 55),
};

function epochBoundary(index: number): number {
  return (
    MOVED_EPOCH_BOUNDARIES_MS[index] ??
    EPOCH_START_MS + index * EPOCH_INTERVAL_MS
  );
}

export function getNextEpochCutoff(now: Date): Date {
  let nextBoundary = 1;

  while (now.getTime() >= epochBoundary(nextBoundary)) nextBoundary++;

  return new Date(epochBoundary(nextBoundary));
}
