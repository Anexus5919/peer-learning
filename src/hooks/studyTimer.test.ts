import { describe, it, expect } from "vitest";
import { computeStudyRemaining } from "./studyTimer";

const iso = (msFromNow: number, now: number) => new Date(now + msFromNow).toISOString();

describe("computeStudyRemaining", () => {
  const now = 1_700_000_000_000;

  it("counts down from the scheduled start using the real duration", () => {
    const session = {
      scheduled_at: iso(-10 * 60 * 1000, now), // started 10 minutes ago
      created_at: iso(-5 * 60 * 60 * 1000, now),
      duration_minutes: 60,
    };
    expect(computeStudyRemaining(session, now)).toBe(50 * 60);
  });

  it("uses duration_minutes, not a hardcoded hour", () => {
    const session = {
      scheduled_at: iso(-10 * 60 * 1000, now),
      duration_minutes: 30,
    };
    expect(computeStudyRemaining(session, now)).toBe(20 * 60);
  });

  it("shows the full duration before the session starts", () => {
    const session = {
      scheduled_at: iso(5 * 60 * 1000, now), // starts in 5 minutes
      duration_minutes: 45,
    };
    expect(computeStudyRemaining(session, now)).toBe(45 * 60);
  });

  it("returns 0 once the session has ended", () => {
    const session = {
      scheduled_at: iso(-2 * 60 * 60 * 1000, now), // started 2 hours ago
      duration_minutes: 60,
    };
    expect(computeStudyRemaining(session, now)).toBe(0);
  });

  it("falls back to created_at when scheduled_at is missing", () => {
    const session = {
      scheduled_at: null,
      created_at: iso(-15 * 60 * 1000, now),
      duration_minutes: 60,
    };
    expect(computeStudyRemaining(session, now)).toBe(45 * 60);
  });
});
