import { describe, expect, it } from "vitest";
import { cardCountLabel } from "./format";

describe("cardCountLabel", () => {
  it("uses the plural for zero", () => {
    expect(cardCountLabel(0)).toBe("0 cards");
  });

  it("uses the singular for one", () => {
    expect(cardCountLabel(1)).toBe("1 card");
  });

  it("uses the plural for more than one", () => {
    expect(cardCountLabel(2)).toBe("2 cards");
  });
});
