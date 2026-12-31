# How Ashley learns best

Log each way of teaching you try, and how it went. A row counts only when the result field is filled from something she did: she built it without help, needed a hint, or asked for the answer. After five or more rows, write a short summary at the top: what works best, and what to stop doing.

## What she has asked for
- An outline first, then a walkthrough she can follow herself (2026-12-09).
- Examples in a different domain, so the real fix isn't given away (2026-12-09).
- Clear pictures and diagrams (2026-12-09).
- One question at a time, with a recommended answer (global preference).
- Each hint teaches as well as directs: "do this, because that", with the reason in one short clause. Keep it minimal (2026-12-30).
- On voice calls: speak slower, and say less per turn (2026-12-18 and 2026-12-30).

## Log

| Date | Topic | Way of teaching | Result (what she did) | Keep or change |
|---|---|---|---|---|
| 2026-12-09 → 2026-12-30 | Fake `fetch` (goal 1) | Outline, ASCII diagrams, library-app pattern, C# comparison (Moq); then on voice, one step per turn with the reason | Needed hints for each new piece (calling the function, `async`, response shape, spy vs array matcher); built the third test's fake alone; asked to see real data and a worked example before writing a record | Keep: one step per turn, real data shown up front, a short worked example in another domain. Change: give the shape the consumer reads before asking her to build data |
| 2026-12-30 | Null-place filter (goal 2) | Red test first, then a two-row table of the rule, then one question | Wrote the red test, saw it fail for the right reason, picked `!value \|\|` herself | Keep |
| 2026-12-30 | Empty states, rename, cleanup (goal 2) | Voice: one step per turn with its reason; I ran tests and diff after each of her saves and blocked commits on a typo or wrong rename | Fixed each issue in one try; asked for a short review before debugging and applied the fix after one shape hint | Keep: check the diff before every commit she asks for |
| 2026-12-31 | Server cache (TDD, closures, fake clock) | Voice: one step per turn; red test first; I read her file and ran tests after each save | Reached four green tests and a wired route in one sitting. She asked to slow down twice ("piece by piece"), and the voice assistant's own hints were twice wrong (drop `let`; a misheard cause), which cost turns | Keep the small steps. Change: before each hint, check it against her actual file, and give one step even when several are visible |
| 2026-12-31 (after compact) | Failed-fetch and ten-calls tests, type fixes | Voice: one step per turn with its reason; I read her file and ran tsc and tests after every save; caught the voice assistant's Jest-style hint (`expect…rejects`) before she used it | Finished both tests and the cache fix, proved the new test red by breaking the cache, renamed five tests. Asked once to slow down and once for a beginner's "why"; a plain analogy (a promise is a receipt) landed | Keep: verify each hint against her file and this repo's test runner. Add: when a step is a type fix, give the one-line "why" before she asks |
| 2026-12-31 (stale data) | Stale fallback and flag (promise chains) | Voice: one step per turn, file read and tests run after each save; one design question (return `{ data, stale }`) before coding; library hold-slip analogy for `.then`/`.catch` | Got to green with a proven red, but promise chains took many turns (boolean return, reversed ternary). When lost she asked for an example, and the voice assistant gave the finished `return` chain in this repo's code, against the other-domain rule | Keep: one design question up front; analogies for async. Change: when she asks for an example, show the pattern in a bakery or library domain, not her code |
| 2026-12-31 (route, fake fetch, timeout) | Route tests, dependency injection, mocking global `fetch` | Voice: one step per turn; after she asked to slow down, dictated new syntax one token group at a time (parenthesis, then `ok`, then `json`); gave the mock earthquake fixture when she asked | Built the Response-shaped fake right after the piece-by-piece dictation; proved three tests red on her own. Edited the wrong file twice where names overlap (`index.ts` vs `index.test.ts`); the voice assistant again suggested Jest `expect` | Keep: token-by-token dictation for new syntax. Change: always give the full path when two files share a name |
