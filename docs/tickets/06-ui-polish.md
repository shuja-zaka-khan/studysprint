# 06: Polished UI (frontend-design skill)

Status: done
Blocked by: 03, 04, 05
GitHub issue: #7
PRD: `docs/prd.md` (all screens)

## What to build

Restyle every screen with the `frontend-design` skill. Visual direction: calm study app, warm off-white
background, one strong accent colour, a big readable card in the centre of study mode that flips to show
the answer, and clear **Got it** / **Missed it** buttons. Must work on a phone screen (375px wide).

- Plan first and list the components before coding.
- No change to behaviour, server actions or validation rules.
- Flip animation respects `prefers-reduced-motion`.

## Acceptance criteria

- [ ] Home, deck, study and end screens restyled consistently.
- [ ] Usable at 375px width with no horizontal scroll; buttons at least 44px tall.
- [ ] Keyboard: every action reachable with Tab/Enter; visible focus styles.
- [ ] All existing tests still pass unchanged; `npm run lint` and `npm run build` pass.

## Out of scope

Dark mode, new features, new npm packages unless approved.
