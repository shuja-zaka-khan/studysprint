# 03: Add cards to a deck, with validation

Status: todo
Blocked by: 01
GitHub issue: #4
PRD: `docs/prd.md` (stories 3–4, AC-C1…C5)

## What to build (vertical slice)

The deck page `/decks/[id]`: an add-card form that saves to Supabase, and the list of the deck's cards.

- Pure function `validateCard({ front, back })` in `lib/validation.ts` (trim, then 1–200 each).
- Server Action to insert a card (box defaults to 1); revalidates the deck page.
- Deck page shows the deck name, the add-card form with field-level error messages, and every card's
  front with a `Box N` badge (oldest first).
- Unknown deck id → Next.js `notFound()`.

## Acceptance criteria

- [ ] AC-C1…AC-C5 from the PRD pass by hand.
- [ ] Field errors appear next to the right field; valid input is kept when the other field fails.
- [ ] Home page card counts update after adding a card.
- [ ] `npm test`, `npm run lint`, `npm run build` pass.

## Tests first (Vitest)

- Empty front → `Front is required`.
- Whitespace-only back → `Back is required`.
- 201-char front → `Front must be 200 characters or fewer`.
- 201-char back → `Back must be 200 characters or fewer`.
- 200-char front and back → ok.
- Both empty → both errors returned.
- Values are returned trimmed.

## Out of scope

Editing or deleting cards, study mode.
