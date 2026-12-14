// Pure validation rules (PRD section 3). Shared by Server Actions; no I/O here.

export const DECK_NAME_MAX = 80;

/** Characters as Postgres char_length counts them (code points), not UTF-16 units. */
function charCount(value: string): number {
  return [...value].length;
}

export type DeckNameResult = { ok: true; value: string } | { ok: false; error: string };

export function validateDeckName(raw: string): DeckNameResult {
  const value = raw.trim();
  if (value.length === 0) return { ok: false, error: "Deck name is required" };
  if (charCount(value) > DECK_NAME_MAX) {
    return { ok: false, error: `Deck name must be ${DECK_NAME_MAX} characters or fewer` };
  }
  return { ok: true, value };
}

export const CARD_SIDE_MAX = 200;

export type CardInput = { front: string; back: string };
export type CardErrors = { front?: string; back?: string };
export type CardResult = { ok: true; value: CardInput } | { ok: false; errors: CardErrors };

function checkSide(label: "Front" | "Back", value: string): string | undefined {
  if (value.length === 0) return `${label} is required`;
  if (charCount(value) > CARD_SIDE_MAX) return `${label} must be ${CARD_SIDE_MAX} characters or fewer`;
  return undefined;
}

export function validateCard(raw: CardInput): CardResult {
  const front = raw.front.trim();
  const back = raw.back.trim();
  const errors: CardErrors = {};
  const frontError = checkSide("Front", front);
  const backError = checkSide("Back", back);
  if (frontError) errors.front = frontError;
  if (backError) errors.back = backError;
  if (frontError || backError) return { ok: false, errors };
  return { ok: true, value: { front, back } };
}
