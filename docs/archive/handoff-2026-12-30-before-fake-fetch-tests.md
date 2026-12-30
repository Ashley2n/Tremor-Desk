# Handoff

Rewrite this file at the end of every session. Keep it to what the next session needs.

**As of:** 2026-12-09, branch `feature/earthquakes-ui`, last commit `7dee664`, plus the uncommitted work below.

## Context
The Node pairing session was on 2026-12-09 and went okay (Ashley). She now wants to make her fundamentals solid on this project. Goals for the day, in order:

1. Get the web tests passing again. Skill: fake data in tests. **← current**
2. Finish the `App.tsx` list rewrite without looking at the old version. Write test 6 from the plan first.
3. Make `/api/earthquakes` testable: pass `fetch` in, build the URL with `URLSearchParams`, add a timeout with `AbortSignal.timeout`.
4. Add `GET /api/earthquakes/:id` with a 404 for unknown IDs.

Extra, if time is left: the 60-second cache (plan tests 3 and 4). Not today: the Render deploy and the filter tabs.

## State
- **Server:** `npm test` passes (3 tests).
- **Web:** `npm test` fails: 6 of the 7 tests in `test/App.test.tsx`. There are two causes:
  - The tests look for the old page text. The header now shows a `Status:` badge.
  - One fake `fetch` answers both `/api/health` and `/api/earthquakes`, and StrictMode doubles the calls (4, not 2).
- **Uncommitted:** Ashley's own rewrite of the list section in `web/src/App.tsx`. It has open bugs, listed in `docs/learning/observations.md`. Leave them for goal 2.

## Next step
Ashley sets up a fake `fetch` that answers by URL, following `docs/learning/notes/fake-fetch.md`. You coach with hints only.

## Open questions
- ⚠ Vague: "local docs" can mean files kept in this repo and committed, or files on this machine only, left out of Git. The repo is public. Ashley hasn't chosen yet.
