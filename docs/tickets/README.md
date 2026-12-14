# Tickets

Vertical slices, numbered in build order. Each works end to end (screen + server + database) on its own.
Source of truth is these files; each is mirrored as a GitHub Issue.

| # | Ticket | Blocked by | Issue |
|---|---|---|---|
| 01 | [App skeleton + create and list decks](01-skeleton-and-decks.md) | none | #2 |
| 02 | [Deploy to Vercel](02-deploy-to-vercel.md) | 01 | #3 |
| 03 | [Add cards to a deck, with validation](03-add-cards.md) | 01 | #4 |
| 04 | [Study mode with Leitner boxes](04-study-mode-leitner.md) | 03 | #5 |
| 05 | [Delete a deck (with confirmation)](05-delete-deck.md) | 01 | #6 |
| 06 | [Polished UI (frontend-design)](06-ui-polish.md) | 03, 04, 05 | #7 |

```
01 ──┬── 02 (deploy early; every later push to main redeploys)
     ├── 03 ── 04 ──┐
     └── 05 ────────┴── 06
```

PRD: [`../prd.md`](../prd.md) (issue #1).
