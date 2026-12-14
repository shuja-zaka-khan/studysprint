# 05: Delete a deck (with confirmation)

Status: done
Blocked by: 01
GitHub issue: #6
PRD: `docs/prd.md` (story 7, AC-X1…X3; decision Q8)

## What to build (vertical slice)

A **Delete deck** control on the deck page that needs a second, explicit confirmation.

- Small client component with two states: `Delete deck` → `Are you sure?` + **Yes, delete** / **Cancel**.
- Server Action `deleteDeck(deckId)`: deletes the deck (cards go via `on delete cascade`), revalidates `/`,
  then redirects to `/`.
- Pure helper for the confirm state (e.g. `confirmReducer(state, action)`) so the two-step flow is unit-tested.

## Acceptance criteria

- [ ] AC-X1…AC-X3 from the PRD pass by hand.
- [ ] Deleting a deck that has cards leaves no orphan cards (check in the Supabase table editor).
- [ ] `npm test`, `npm run lint`, `npm run build` pass.

## Tests first (Vitest)

- Initial state is `idle`; `request` → `confirming`; `cancel` → `idle`; `confirm` from `idle` does nothing.

## Out of scope

Undo, deleting individual cards, editing decks.
