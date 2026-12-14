# Reflection

**1. Which /grill-me recommendation did you disagree with, and why?**
The grilling recommended leaving "delete a deck" out of the MVP as a stretch goal. I disagreed because users
expect it: any app that lets you create something has to let you remove it, or it feels broken. A study app
where a typo'd or finished deck can never go away fails that basic expectation, so delete became its own
ticket, with a confirm step so it can't happen by accident.

**2. What did you cut from scope, and why?**
Login and per-user data, editing decks or cards, typed answers, date-based scheduling ("due tomorrow") and
statistics. The main reason was the time budget: with two hours, I would rather ship a small app that is
tested, committed and live than a bigger one that is half finished. Every cut is listed in the PRD's
out-of-scope section, so it is a decision on record rather than something forgotten.

**3. Name one bug or mistake that a test or git diff caught (or would have caught).**
The `/code-review` pass flagged that card length was checked with JavaScript's `.length`, which counts
UTF-16 units, while Postgres `char_length` counts characters, so a card of 150 emoji was rejected as "over
200 characters". I wrote the test first ("accepts a card side of 200 emoji"), watched it fail, then changed
the validator to count characters and it passed. Without that test the app and the database would have
disagreed about the same rule, and nobody would have noticed until a user typed emoji.

**4. What's the difference between your CLAUDE.md rules and a skill like tdd?**
CLAUDE.md says *what* must be true in this project: the secret key stays server-only, card sides are 1–200
characters, ask before adding a package, one ticket at a time. A skill like `tdd` says *how* to work: write
a failing test, make it pass, then refactor. The rules are this repo's constraints; the skill is a reusable
way of working that I can apply to any task, here or in another project.

**5. Why must .env.local never be committed, and where do the keys live in production?**
Code and secrets have different jobs and different owners. The repo holds code and configuration that anyone
on the team may read, so it must never hold `SUPABASE_SECRET_KEY`, which bypasses row level security and can
change or delete every row. Locally the key sits in the git-ignored `.env.local`; in production it lives in
Vercel's environment variables and is injected at run time. That separation also means each environment can
have its own key, rotated without touching the code.
