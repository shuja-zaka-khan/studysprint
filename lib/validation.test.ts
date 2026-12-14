import { describe, expect, it } from "vitest";
import { validateCard, validateDeckName } from "./validation";

describe("validateDeckName", () => {
  it("rejects an empty name with 'Deck name is required'", () => {
    expect(validateDeckName("")).toEqual({ ok: false, error: "Deck name is required" });
  });

  it("rejects a whitespace-only name as required", () => {
    expect(validateDeckName("   ")).toEqual({ ok: false, error: "Deck name is required" });
  });

  it("rejects an 81-character name", () => {
    expect(validateDeckName("a".repeat(81))).toEqual({
      ok: false,
      error: "Deck name must be 80 characters or fewer",
    });
  });

  it("accepts an 80-character name", () => {
    const name = "a".repeat(80);
    expect(validateDeckName(name)).toEqual({ ok: true, value: name });
  });

  it("trims surrounding whitespace before saving", () => {
    expect(validateDeckName("  Bio  ")).toEqual({ ok: true, value: "Bio" });
  });

  it("checks the length after trimming", () => {
    const name = "a".repeat(80);
    expect(validateDeckName(`  ${name}  `)).toEqual({ ok: true, value: name });
  });
});

describe("validateCard", () => {
  it("rejects an empty front with 'Front is required'", () => {
    expect(validateCard({ front: "", back: "Mitochondria" })).toEqual({
      ok: false,
      errors: { front: "Front is required" },
    });
  });

  it("rejects a whitespace-only back with 'Back is required'", () => {
    expect(validateCard({ front: "Powerhouse of the cell?", back: "   " })).toEqual({
      ok: false,
      errors: { back: "Back is required" },
    });
  });

  it("rejects a 201-character front", () => {
    expect(validateCard({ front: "a".repeat(201), back: "ok" })).toEqual({
      ok: false,
      errors: { front: "Front must be 200 characters or fewer" },
    });
  });

  it("rejects a 201-character back", () => {
    expect(validateCard({ front: "ok", back: "b".repeat(201) })).toEqual({
      ok: false,
      errors: { back: "Back must be 200 characters or fewer" },
    });
  });

  it("accepts exactly 200 characters on both sides", () => {
    const front = "a".repeat(200);
    const back = "b".repeat(200);
    expect(validateCard({ front, back })).toEqual({ ok: true, value: { front, back } });
  });

  it("returns both errors when both sides are empty", () => {
    expect(validateCard({ front: "", back: "" })).toEqual({
      ok: false,
      errors: { front: "Front is required", back: "Back is required" },
    });
  });

  it("trims both sides before saving", () => {
    expect(validateCard({ front: "  Q?  ", back: "\tA\n" })).toEqual({
      ok: true,
      value: { front: "Q?", back: "A" },
    });
  });
});

describe("character counting (matches Postgres char_length)", () => {
  const emoji = "🧪"; // one character, two UTF-16 code units

  it("accepts a card side of 200 emoji", () => {
    const side = emoji.repeat(200);
    expect(validateCard({ front: side, back: "ok" })).toEqual({
      ok: true,
      value: { front: side, back: "ok" },
    });
  });

  it("rejects a card side of 201 emoji", () => {
    expect(validateCard({ front: "ok", back: emoji.repeat(201) })).toEqual({
      ok: false,
      errors: { back: "Back must be 200 characters or fewer" },
    });
  });

  it("accepts a deck name of 80 emoji", () => {
    const name = emoji.repeat(80);
    expect(validateDeckName(name)).toEqual({ ok: true, value: name });
  });
});
