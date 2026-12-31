# Handoff

**As of:** 2026-12-31, branch `feature/server-stale-data` at `cfd5d70`, pushed; no PR yet.

## Goal
Solid Node, React and testing fundamentals. Ashley codes; Claude coaches.

## State
- Server cache merged to `main` (PR #6, `5c21896`).
- Vault plan test 5 done: `server/src/cache.ts` keeps `lastgood` and returns `{ data, stale }`; on a failed refetch it returns the last good data with `stale: true`, and with none it rejects so the route sends 502 (`2efe8cc`, `cfd5d70`).
- `server/src/app.ts` `/api/earthquakes` sends `{ earthquakes, stale }`; checked live: 10 quakes, `stale: false`. 10/10 server tests, tsc clean.
- No test covers the route, so a nesting bug there (`{ earthquakes: { data, stale } }`) slipped past the cache tests; caught by review.

## Next
Route test for `GET /api/earthquakes` (Ashley started it on 2026-12-31): pass in a fake fetch, assert the response is `{ earthquakes: [...], stale }`, and 502 when the fetch fails with nothing saved. Then open the PR.

Start prompt: "Read docs/handoff.md and coach me through the earthquakes route test."

## Open
- Open a PR for `voice-coaching-rule` in my-workflow (`75d21c4`, pushed).
- ⚠ Vague: "local docs" means either committed files in this repo or files kept on this machine only. The repo is public. Not chosen yet.
- `.playwright-mcp/` (screenshots and logs from 2026-12-09) is untracked in the repo root: delete it or add it to `.gitignore`.

## Read first
- `docs/learning/observations.md`
- `server/src/cache.ts`
- `server/test/index.test.ts`
