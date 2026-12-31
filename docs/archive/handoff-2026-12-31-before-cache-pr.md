# Handoff

**As of:** 2026-12-31, branch `feature/Server-Cache` (from `origin/main` `7ee167f`), no commits yet; work is uncommitted.

## Goal
Solid Node, React and testing fundamentals. Ashley codes; Claude coaches.

## State
- Goals 1 and 2 merged to `main` (PR #5, `7ee167f`).
- New `server/src/cache.ts`: `createCache(fetchFn)` returns a function that keeps `value` and `startTime` in a closure and refetches after 60 s. `server/src/app.ts` builds `getEarthquakes = createCache(fetchEarthquakes)` once and the route awaits it.
- `server/test/cache.test.ts`: four tests green (fetches once, returns the data, refetches after 61 s, still cached at 51 s), using `mock.fn` and `t.mock.timers`.
- Fifth test "Does not cache a failed fetch" is red and half written; tsc error at line 57 because the fake returns a plain object but the rejection is a promise.

## Next
Finish the failed-fetch test: `mockImplementationOnce(...)` as a plain setup line, an `async` fake, `assert.rejects(fetch1())`, then the next call fetches again. Fix `cache.ts` so a rejection isn't kept. Then test 4 (ten calls at once hit USGS once), then commit.

Start prompt: "Read docs/handoff.md and coach me through finishing the failed-fetch cache test."

## Open
- Open a PR for `voice-coaching-rule` in my-workflow (`75d21c4`, pushed).
- ⚠ Vague: "local docs" means either committed files in this repo or files kept on this machine only. The repo is public. Not chosen yet.
- `.playwright-mcp/` (screenshots and logs from 2026-12-09) is untracked in the repo root: delete it or add it to `.gitignore`.

## Read first
- `docs/learning/observations.md`
- `docs/learning/learning-style.md`
- `server/test/cache.test.ts`
