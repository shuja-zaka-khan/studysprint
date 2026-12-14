# StudySprint

A small flashcard app: create decks, add cards, and study them with Leitner boxes.

**Live:** https://studysprint-hazel.vercel.app/

- PRD: [`docs/prd.md`](docs/prd.md)
- Tickets: [`docs/tickets/`](docs/tickets/README.md)
- Database schema: [`supabase/schema.sql`](supabase/schema.sql)

## Stack

Next.js (App Router, TypeScript), Tailwind, Supabase Postgres, Vitest. Deployed on Vercel.

## Run locally

1. `npm install`
2. Copy `.env.example` to `.env.local` and fill in your Supabase project URL and secret key.
3. Run `supabase/schema.sql` once in the Supabase SQL Editor.
4. `npm run dev`, then open http://localhost:3000

| Command | What it does |
|---|---|
| `npm run dev` | Dev server |
| `npm test` | Unit tests (Vitest) |
| `npm run lint` | ESLint |
| `npm run build` | Production build |

## Deployment

Every push to `main` deploys to production on Vercel. `SUPABASE_URL` and `SUPABASE_SECRET_KEY` are set
as Vercel environment variables, never committed.
