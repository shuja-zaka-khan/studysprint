# 02: Deploy to Vercel

Status: done
Blocked by: 01
GitHub issue: #3
PRD: `docs/prd.md` (AC-D1 on the live URL, AC-E2)

## What to build

Ship ticket 01 to production early so every later merge to `main` redeploys itself.

- Import the GitHub repo `studysprint` in Vercel (framework preset: Next.js, default build settings).
- Add `SUPABASE_URL` and `SUPABASE_SECRET_KEY` as Vercel environment variables (Production + Preview).
- Deploy, and record the live URL in `README.md`.

## Acceptance criteria

- [ ] The live URL loads the home page.
- [ ] Creating a deck on the live URL saves it, and it is still there after reload.
- [ ] No `.env*` file or key value is in the GitHub repo (`git log -p | grep sb_secret_` finds nothing).
- [ ] Pushing a commit to `main` triggers a new production deployment automatically.

## Tests

No new unit tests; `npm run build` must pass locally before importing.

## Out of scope

Custom domain, preview-deployment protection, CI workflows.
