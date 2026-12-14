// Pure validation rules (PRD section 3). Shared by Server Actions; no I/O here.

export const DECK_NAME_MAX = 80;

export type DeckNameResult = { ok: true; value: string } | { ok: false; error: string };

export function validateDeckName(raw: string): DeckNameResult {
  const value = raw.trim();
  if (value.length === 0) return { ok: false, error: "Deck name is required" };
  if (value.length > DECK_NAME_MAX) {
    return { ok: false, error: `Deck name must be ${DECK_NAME_MAX} characters or fewer` };
  }
  return { ok: true, value };
}
