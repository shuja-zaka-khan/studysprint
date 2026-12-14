import { describe, expect, it } from "vitest";
import { nextBox, orderForStudy } from "./leitner";

describe("nextBox", () => {
  it("moves a box-2 card answered correctly to box 3", () => {
    expect(nextBox(2, true)).toBe(3);
  });

  it("keeps a box-5 card answered correctly in box 5", () => {
    expect(nextBox(5, true)).toBe(5);
  });

  it("sends a box-4 card answered wrong to box 1", () => {
    expect(nextBox(4, false)).toBe(1);
  });

  it("keeps a box-1 card answered wrong in box 1", () => {
    expect(nextBox(1, false)).toBe(1);
  });
});

const card = (id: string, box: number, created_at: string) => ({ id, box, created_at });

describe("orderForStudy", () => {
  it("given cards in boxes 3, 1, 2, shows the box-1 card first, then 2, then 3", () => {
    const cards = [
      card("c3", 3, "2026-01-01T00:00:00Z"),
      card("c1", 1, "2026-01-02T00:00:00Z"),
      card("c2", 2, "2026-01-03T00:00:00Z"),
    ];
    const ordered = orderForStudy(cards);
    expect(ordered[0].id).toBe("c1");
    expect(ordered.map((c) => c.box)).toEqual([1, 2, 3]);
  });

  it("shows older cards first within the same box", () => {
    const cards = [
      card("newer", 1, "2026-01-05T00:00:00Z"),
      card("older", 1, "2026-01-01T00:00:00Z"),
    ];
    expect(orderForStudy(cards).map((c) => c.id)).toEqual(["older", "newer"]);
  });

  it("breaks a full tie (same box and time) by id", () => {
    const t = "2026-01-01T00:00:00Z";
    expect(orderForStudy([card("b", 2, t), card("a", 2, t)]).map((c) => c.id)).toEqual(["a", "b"]);
  });

  it("does not mutate the input array", () => {
    const cards = [card("c2", 2, "2026-01-01T00:00:00Z"), card("c1", 1, "2026-01-01T00:00:00Z")];
    const copy = [...cards];
    orderForStudy(cards);
    expect(cards).toEqual(copy);
  });
});

describe("orderForStudy timestamp precision", () => {
  it("orders by microseconds within the same millisecond, not by id", () => {
    const cards = [
      card("a-newer", 1, "2026-01-01T00:00:00.000300+00:00"),
      card("z-older", 1, "2026-01-01T00:00:00.000100+00:00"),
    ];
    expect(orderForStudy(cards).map((c) => c.id)).toEqual(["z-older", "a-newer"]);
  });
});
