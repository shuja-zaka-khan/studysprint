# Issue tracker: local markdown, mirrored to GitHub Issues

The **source of truth** for the PRD and tickets is markdown files in this repo.
Each ticket is also mirrored as a GitHub Issue so progress is visible on GitHub.

## Files

- **PRD**: `docs/prd.md`
- **Tickets**: `docs/tickets/NN-short-name.md` (e.g. `docs/tickets/01-decks.md`), one file per ticket.
  Each ticket file starts with a header block:

  ```
  Status: todo | in-progress | done
  Blocked by: 01, 02        (or "none")
  GitHub issue: #N
  ```

## Conventions

- **Create a ticket**: write the markdown file first, then mirror it:
  `gh issue create --title "NN: <title>" --body-file docs/tickets/NN-short-name.md`, and record the
  issue number in the ticket's header.
- **Read a ticket**: read the markdown file. The file wins if it and the issue disagree.
- **Update a ticket**: edit the file, then `gh issue edit <n> --body-file <file>` to keep the mirror in step.
- **Close**: set `Status: done` in the file and reference the issue in the commit (`Closes #N`), or
  `gh issue close <n> --comment "..."`.

Infer the repo from `git remote -v`; `gh` does this automatically when run inside a clone.

## When a skill says "publish to the issue tracker"

Write the markdown file under `docs/` (PRD) or `docs/tickets/` (tickets), then mirror it as a GitHub Issue.

## When a skill says "fetch the relevant ticket"

Read `docs/tickets/<NN>-*.md`.
