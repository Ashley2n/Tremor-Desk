# Handoff

**As of:** 2026-12-31, branch `feature/Server-Cache` at `94e7bac`, pushed. PR for it: see Next.

## Goal
Solid Node, React and testing fundamentals. Ashley codes; Claude coaches.

## State
- Goals 1 and 2 merged to `main` (PR #5, `7ee167f`).
- `server/src/cache.ts` `createCache(fetchFn)` keeps the fetch promise for 60 s, so concurrent calls share one fetch; a rejected fetch is cleared so the next call retries (`5765055`). `server/src/app.ts` builds `getEarthquakes` once and the route awaits it.
- `server/test/cache.test.ts`: five tests green, covering vault plan tests 3 and 4 plus "a failed fetch should not be cached"; names state behaviour (`94e7bac`). 8/8 server tests, tsc clean.

## Next
Open the PR for `feature/Server-Cache` if it isn't open yet. Then vault plan test 5: when USGS fails and old data exists, return it marked `stale: true`; with none, 502.

Start prompt: "Read docs/handoff.md and coach me through the stale-data cache test."

## Open
- Open a PR for `voice-coaching-rule` in my-workflow (`75d21c4`, pushed).
- ⚠ Vague: "local docs" means either committed files in this repo or files kept on this machine only. The repo is public. Not chosen yet.
- `.playwright-mcp/` (screenshots and logs from 2026-12-09) is untracked in the repo root: delete it or add it to `.gitignore`.

## Read first
- `docs/learning/observations.md`
- `docs/learning/learning-style.md`
- `server/src/cache.ts`
