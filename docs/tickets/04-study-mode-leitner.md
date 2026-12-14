# 04: Study mode with Leitner boxes

Status: done
Blocked by: 03
GitHub issue: #5
PRD: `docs/prd.md` (stories 5–6, AC-S1…S7, section 5)

## What to build (vertical slice)

`/decks/[id]/study`: one pass through the deck in Leitner order; each answer saves the card's new box.

- Pure functions in `lib/leitner.ts`:
  - `nextBox(box, correct)`: correct → `min(box + 1, 5)`; wrong → `1`.
  - `orderForStudy(cards)`: sort by box asc, then `created_at` asc, then `id` asc; does not mutate input.
- Server Action `answerCard(cardId, correct)`: reads the current box, applies `nextBox`, saves.
- Study page loads the cards on the server, orders them once, and passes them to a small client component
  that shows the front → **Show answer** → back + **Got it** / **Missed it** → next card.
- End screen: `Session complete: X got it, Y missed`, **Study again**, **Back to deck**.
- Deck page: Study button links here; disabled with `Add a card to start studying` when the deck has 0 cards.

## Acceptance criteria

- [ ] AC-S1…AC-S7 from the PRD pass by hand.
- [ ] Reloading the deck page after answering shows the updated `Box N` badges.
- [ ] `npm test`, `npm run lint`, `npm run build` pass.

## Tests first (Vitest)

- Box 2 + correct → 3.
- Box 5 + correct → 5.
- Box 4 + wrong → 1.
- Box 1 + wrong → 1.
- Boxes [3, 1, 2] → first card is the box-1 card; full order 1, 2, 3.
- Same box → older `created_at` first.
- Input array is not mutated.

## Out of scope

Due dates, saved session history, statistics.
