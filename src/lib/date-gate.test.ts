import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  getLondonCalendarState,
  getUnlockTimestampIso,
  isDayUnlocked,
} from "./date-gate.ts";

describe("Europe/London Advent Calendar Date Gating", () => {
  it("keeps all 24 days locked before December 1", () => {
    const nov30 = new Date("2026-11-30T23:59:59.000Z");
    const state = getLondonCalendarState(nov30);

    assert.equal(state.unlockedUpToDay, 0);
    assert.equal(state.nextUnlockDay, 1);
    assert.equal(state.nextUnlockAtIso, "2026-12-01T00:00:00.000Z");
    assert.equal(isDayUnlocked(1, nov30), false);
    assert.equal(isDayUnlocked(24, nov30), false);
  });

  it("unlocks Day 1 at exactly midnight GMT on December 1", () => {
    const dec1Midnight = new Date("2026-12-01T00:00:00.000Z");
    const state = getLondonCalendarState(dec1Midnight);

    assert.equal(state.unlockedUpToDay, 1);
    assert.equal(state.nextUnlockDay, 2);
    assert.equal(isDayUnlocked(1, dec1Midnight), true);
    assert.equal(isDayUnlocked(2, dec1Midnight), false);
  });

  it("unlocks past and current days mid-December while sealing future days", () => {
    const dec15 = new Date("2026-12-15T14:30:00.000Z");
    const state = getLondonCalendarState(dec15);

    assert.equal(state.unlockedUpToDay, 15);
    assert.equal(state.nextUnlockDay, 16);
    assert.equal(isDayUnlocked(1, dec15), true);
    assert.equal(isDayUnlocked(15, dec15), true);
    assert.equal(isDayUnlocked(16, dec15), false);
    assert.equal(isDayUnlocked(24, dec15), false);
  });

  it("unlocks all 24 days on December 24 and December 25+", () => {
    const dec24 = new Date("2026-12-24T23:59:59.000Z");
    const dec25 = new Date("2026-12-25T09:00:00.000Z");

    assert.equal(getLondonCalendarState(dec24).unlockedUpToDay, 24);
    assert.equal(getLondonCalendarState(dec24).nextUnlockDay, null);
    assert.equal(getLondonCalendarState(dec25).unlockedUpToDay, 24);
    assert.equal(isDayUnlocked(24, dec25), true);
  });

  it("rejects out-of-bounds day numbers", () => {
    const dec24 = new Date("2026-12-24T12:00:00.000Z");
    assert.equal(isDayUnlocked(0, dec24), false);
    assert.equal(isDayUnlocked(-3, dec24), false);
    assert.equal(isDayUnlocked(25, dec24), false);
    assert.equal(isDayUnlocked(1.5, dec24), false);
  });

  it("formats unlock timestamps accurately", () => {
    assert.equal(
      getUnlockTimestampIso(9, 2026),
      "2026-12-09T00:00:00.000Z"
    );
  });
});
