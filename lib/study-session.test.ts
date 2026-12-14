import { describe, expect, it } from "vitest";
import { initSession, isDone, sessionReducer } from "./study-session";

describe("study session", () => {
  it("starts on the first card, front side up, with zero counts", () => {
    expect(initSession(3)).toEqual({ index: 0, revealed: false, gotIt: 0, missed: 0, total: 3 });
  });

  it("'reveal' shows the back of the current card", () => {
    const s = sessionReducer(initSession(2), { type: "reveal" });
    expect(s.revealed).toBe(true);
    expect(s.index).toBe(0);
  });

  it("ignores an answer before the card is revealed", () => {
    const s = initSession(2);
    expect(sessionReducer(s, { type: "answer", correct: true })).toEqual(s);
  });

  it("'Got it' counts and moves to the next card, front side up", () => {
    let s = sessionReducer(initSession(2), { type: "reveal" });
    s = sessionReducer(s, { type: "answer", correct: true });
    expect(s).toEqual({ index: 1, revealed: false, gotIt: 1, missed: 0, total: 2 });
  });

  it("'Missed it' counts a miss", () => {
    let s = sessionReducer(initSession(2), { type: "reveal" });
    s = sessionReducer(s, { type: "answer", correct: false });
    expect(s.missed).toBe(1);
    expect(s.gotIt).toBe(0);
  });

  it("is done after the last card, showing each card exactly once", () => {
    let s = initSession(2);
    for (const correct of [true, false]) {
      s = sessionReducer(s, { type: "reveal" });
      s = sessionReducer(s, { type: "answer", correct });
    }
    expect(isDone(s)).toBe(true);
    expect(s).toMatchObject({ gotIt: 1, missed: 1, index: 2 });
    expect(sessionReducer(s, { type: "reveal" })).toEqual(s); // nothing left to show
  });
});
