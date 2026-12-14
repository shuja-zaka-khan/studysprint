# PRD: StudySprint

Status: approved · Source: `/grilling` session (8 questions), decisions logged below.

## 1. Problem and users

Students preparing for a test need a quick way to memorise facts, but re-reading notes treats every fact
the same, so time is wasted on things they already know. StudySprint is a tiny web flashcard app: a
student creates a deck, adds question/answer cards, and studies them. A Leitner box system puts the cards
they keep missing at the front of every session and pushes the ones they know to the back. Users are
individual students on a laptop or phone. There is no login: everyone using the URL shares one workspace.

## 2. User stories

1. As a student, I can create a deck by giving it a name, so I can group cards by subject.
2. As a student, I can see a list of all decks with how many cards each has, so I can pick one.
3. As a student, I can add a card (front = question, back = answer) to a deck.
4. As a student, I can see the cards in a deck and which box each card is in.
5. As a student, I can study a deck: see a card's front, flip it to see the back, and mark it
   "Got it" or "Missed it".
6. As a student, I see the cards I struggle with first, and cards I know well last.
7. As a student, I can delete a deck I no longer need, after confirming.

## 3. Acceptance criteria

All text inputs are trimmed of leading/trailing whitespace before validation. Validation runs on the
server; the database `CHECK` constraints are a second line of defence.

### Decks
- **AC-D1** Creating a deck named `Biology` adds it to the deck list and it is still there after a page reload.
- **AC-D2** Creating a deck with an empty or whitespace-only name shows `Deck name is required` and saves nothing.
- **AC-D3** Creating a deck with an 81-character name shows `Deck name must be 80 characters or fewer`; an 80-character name is accepted.
- **AC-D4** Two decks may have the same name.
- **AC-D5** The deck list is ordered newest first and shows each deck's name and card count (e.g. `3 cards`, `1 card`, `0 cards`).
- **AC-D6** With no decks, the home page shows `No decks yet. Create your first one above.`

### Cards
- **AC-C1** Saving a card with an empty (or whitespace-only) front shows `Front is required`; nothing is saved.
- **AC-C2** Saving a card with an empty back shows `Back is required`; nothing is saved.
- **AC-C3** Saving a card with a 201-character front shows `Front must be 200 characters or fewer`; same for back with `Back must be 200 characters or fewer`. Exactly 200 characters is accepted.
- **AC-C4** A valid new card appears in the deck's card list in **Box 1**, and the form clears.
- **AC-C5** The deck page lists every card's front and a `Box N` badge.

### Study (Leitner rules in section 5)
- **AC-S1** A deck with 0 cards shows a disabled Study button and the hint `Add a card to start studying`.
- **AC-S2** Study shows one card's front; clicking **Show answer** reveals the back and the buttons **Got it** / **Missed it**.
- **AC-S3** Clicking **Got it** on a Box 2 card saves it in Box 3 immediately (visible on the deck page after reload, even if the session is abandoned).
- **AC-S4** Clicking **Got it** on a Box 5 card leaves it in Box 5.
- **AC-S5** Clicking **Missed it** on a Box 4 card saves it in Box 1.
- **AC-S6** Given cards in boxes 3, 1, 2, the first card shown is the Box 1 card, then Box 2, then Box 3.
- **AC-S7** Each card is shown exactly once per session. After the last card the page shows `Session complete: X got it, Y missed` with **Study again** and **Back to deck**.

### Delete deck
- **AC-X1** Clicking **Delete deck** does not delete; it changes to `Are you sure?` with **Yes, delete** and **Cancel**.
- **AC-X2** **Cancel** returns to the normal state and the deck still exists.
- **AC-X3** **Yes, delete** removes the deck and all its cards, returns to the deck list, and the deck is gone after reload.

### Errors and security
- **AC-E1** If the database call fails, the user sees `Something went wrong. Please try again.`; details are logged on the server only.
- **AC-E2** No Supabase key appears in any browser bundle or network response; the browser never calls Supabase directly.

## 4. Data model (Supabase Postgres)

```sql
create table decks (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 80),
  created_at timestamptz not null default now()
);

create table cards (
  id uuid primary key default gen_random_uuid(),
  deck_id uuid not null references decks(id) on delete cascade,
  front text not null check (char_length(front) between 1 and 200),
  back text not null check (char_length(back) between 1 and 200),
  box int not null default 1 check (box between 1 and 5),
  created_at timestamptz not null default now()
);

create index cards_deck_id_idx on cards (deck_id);

-- No policies: only the server (secret key) can read or write.
alter table decks enable row level security;
alter table cards enable row level security;

-- Newer Supabase projects don't auto-grant table privileges to the API roles.
-- Grant only the server's role; anon/authenticated (the browser) get nothing.
grant select, insert, update, delete on table decks, cards to service_role;
```

## 5. Leitner rules (exact)

- There are 5 boxes, numbered 1–5. Every new card starts in **Box 1**.
- **Correct ("Got it")**: box becomes `min(box + 1, 5)`. A Box 5 card stays in Box 5.
- **Wrong ("Missed it")**: box becomes `1`, from any box.
- The new box is saved to the database immediately after each answer.
- **Study order**: a session is one pass over every card in the deck, sorted by `box` ascending, then
  `created_at` ascending (oldest first), then `id` ascending as a final tie-break. The order is fixed when
  the session starts; answering a card does not reorder the rest of that session.
- "Comes back less often" is achieved purely by order: high-box cards are at the end of every pass. There
  are no dates or scheduling.

## 6. Architecture and test seams

- Next.js App Router with Server Components for reads and Server Actions for writes. All Supabase access
  lives in server-only modules that read `SUPABASE_URL` and `SUPABASE_SECRET_KEY` from `process.env`.
- Logic lives in pure functions, unit-tested with Vitest. These are the test seams:
  - `nextBox(box, correct): number`
  - `orderForStudy(cards): Card[]`
  - `validateCard({ front, back }): { ok: true, value } | { ok: false, errors }`
  - `validateDeckName(name): { ok: true, value } | { ok: false, error }`
- Minimum tests: box 2 correct → 3; box 5 correct → 5; box 4 wrong → 1; boxes [3,1,2] → box 1 first;
  empty front → `Front is required`; 201-char back rejected; plus deck-name rules.

## 7. Out of scope

- Login, accounts, per-user data or sharing between users
- Editing decks or cards; deleting individual cards
- Images, rich text, Markdown, import/export
- Statistics pages, charts, streaks, reminders, saved session history
- Date-based spaced repetition (due dates, intervals)
- Typed answers or answer checking
- Any paid service or API key other than Supabase; no AI
- Stretch only (not MVP): card count per box per deck, GitHub Action running `npm test`, `/code-review` pass

## 8. Known limitations

- One shared workspace: anyone with the URL can see, add to and delete any deck.
- Supabase free projects pause after inactivity and must be restored from the dashboard.

## 9. Decision log (from grilling)

| # | Question | Decision |
|---|---|---|
| Q1 | How is an answer judged? | Self-graded: flip, then Got it / Missed it. Accepted recommendation. |
| Q2 | What is a session? | One pass, box ascending then oldest first; no due dates. Accepted. |
| Q3 | When is the box saved? | Immediately per answer. Accepted. |
| Q4 | Validation rules | Trim; card 1–200; deck name 1–80; duplicates allowed. Accepted. |
| Q5 | No login | One shared workspace, RLS on, server-only key. Accepted. |
| Q6 | Deck page | Add + list cards with box badge; no card edit/delete. Accepted. |
| Q7 | Empty deck / session end | Study disabled when empty; end summary not persisted. Accepted. |
| Q8 | Delete deck | **Disagreed with recommendation (stretch goal).** Moved into the MVP as its own ticket: "delete deck is core usability for a study app". |
| Defaults | Deck list newest first with card counts; inline two-step delete confirm; plain text only; generic error message. | Accepted. |
