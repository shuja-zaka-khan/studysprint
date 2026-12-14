# Reflection

**1. Which /grill-me recommendation did you disagree with, and why?**
Q8 recommended keeping "delete a deck" out of the MVP as a stretch goal. I disagreed and made it its own
ticket: delete deck is core usability for a study app, since without it test decks and finished subjects
pile up with no way to clean them, and the cascade delete plus a confirm step made it a small, safe slice.

**2. What did you cut from scope, and why?**
Login and per-user data, editing decks or cards, typed answers, date-based spaced repetition, and any
statistics. Each one is a feature of its own (auth, fuzzy answer matching, time zones and clock-mocked
tests), and in a 2-hour budget a small app that is tested, committed and live beats a bigger one that isn't.

**3. Name one bug or mistake that a test or git diff caught (or would have caught).**
`npm run build` caught that I had exported a constant from a `"use server"` file, which Next.js forbids
(only async functions may be exported); `next dev` had not complained. Separately, the
"does not mutate the input array" test guards `orderForStudy`, because `Array.sort` sorts in place and
would silently reorder the cards passed in as React props.

**4. What's the difference between your CLAUDE.md rules and a skill like tdd?**
CLAUDE.md is always-on project context: the constraints for this repo (secret key server-only, 200-character
limit, ask before adding packages) loaded into every session. A skill like `tdd` is an on-demand, reusable
procedure (how to work: red, green, refactor) that is pulled in only when the task fits and works the same
in any project.

**5. Why must .env.local never be committed, and where do the keys live in production?**
It holds `SUPABASE_SECRET_KEY`, which bypasses row level security and can read, change or delete every row;
in a public repo bots find such keys within minutes. Locally it stays in the git-ignored `.env.local`; in
production the keys are Vercel environment variables, injected at build and run time and never in the repo.
