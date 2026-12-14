# 01: App skeleton + create and list decks

Status: done
Blocked by: none
GitHub issue: #2
PRD: `docs/prd.md` (stories 1–2, AC-D1…D6, AC-E1, AC-E2, section 4)

## What to build (vertical slice)

The thinnest end-to-end path: a home page where you type a deck name, save it to Supabase, and see it in
the list.

- Scaffold Next.js (App Router, TypeScript), Tailwind, Vitest, ESLint. Scripts: `dev`, `test`, `lint`, `build`.
- `supabase/schema.sql` with the exact SQL from PRD section 4 (both tables, RLS on). Run it once in the Supabase SQL Editor.
- Server-only Supabase client (`lib/db.ts`, `import "server-only"`) reading `SUPABASE_URL` and `SUPABASE_SECRET_KEY` from `process.env`.
- `.env.example` with the two variable names and placeholder values only.
- Pure function `validateDeckName(name)` in `lib/validation.ts`.
- Home page (`/`): create-deck form (Server Action), deck list newest first with card counts, empty state.
- Each deck in the list links to `/decks/[id]` (a placeholder page showing the deck name is enough here).

## Acceptance criteria

- [ ] AC-D1…AC-D6 from the PRD pass by hand on `npm run dev`.
- [ ] AC-E1: a failed DB call shows `Something went wrong. Please try again.`
- [ ] AC-E2: `grep` of `.next/static` finds no `SUPABASE_SECRET_KEY` value; no client component imports `lib/db.ts`.
- [ ] `npm test`, `npm run lint`, `npm run build` all pass.

## Tests first (Vitest)

- `validateDeckName`: empty → `Deck name is required`; whitespace-only → required; 81 chars → `Deck name must be 80 characters or fewer`; 80 chars → ok; `"  Bio  "` → ok with value `"Bio"`.

## Out of scope

Cards, study, delete, visual polish (ticket 06).
