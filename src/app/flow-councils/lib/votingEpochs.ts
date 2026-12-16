// Must match EPOCH_START_TIMESTAMP and EPOCH_INTERVAL_SECONDS in the jobs repo
// (lib/gb5/constants.ts), which is what grants the votes.
const EPOCH_START_MS = Date.UTC(2026, 10, 18, 11, 55);
const EPOCH_INTERVAL_MS = 14 * 24 * 60 * 60 * 1000;

export function getNextEpochCutoff(now: Date): Date {
  const closedEpochs = Math.max(
    0,
    Math.floor((now.getTime() - EPOCH_START_MS) / EPOCH_INTERVAL_MS),
  );

  return new Date(EPOCH_START_MS + (closedEpochs + 1) * EPOCH_INTERVAL_MS);
}
