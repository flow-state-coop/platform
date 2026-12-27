import { describe, expect, it } from "vitest";
import { getNextEpochCutoff } from "./votingEpochs";

const cutoffAt = (now: string) =>
  getNextEpochCutoff(new Date(now)).toISOString();

describe("getNextEpochCutoff", () => {
  it("returns the first cutoff before the first epoch starts", () => {
    expect(cutoffAt("2026-11-17T12:00:00Z")).toBe("2026-12-02T11:55:00.000Z");
  });

  it("returns the end of the running epoch", () => {
    expect(cutoffAt("2026-12-16T14:15:00Z")).toBe("2027-01-06T11:55:00.000Z");
  });

  it("moves to the next epoch exactly at the cutoff", () => {
    expect(cutoffAt("2026-12-16T11:54:59Z")).toBe("2026-12-16T11:55:00.000Z");
    expect(cutoffAt("2026-12-16T11:55:00Z")).toBe("2027-01-06T11:55:00.000Z");
  });

  it("holds the delayed cutoff, then continues every two weeks from it", () => {
    expect(cutoffAt("2026-12-30T11:55:00Z")).toBe("2027-01-06T11:55:00.000Z");
    expect(cutoffAt("2027-01-06T11:54:59Z")).toBe("2027-01-06T11:55:00.000Z");
    expect(cutoffAt("2027-01-06T11:55:00Z")).toBe("2027-01-20T11:55:00.000Z");
    expect(cutoffAt("2027-01-20T11:55:00Z")).toBe("2027-02-03T11:55:00.000Z");
  });
});
