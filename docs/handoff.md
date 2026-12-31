# Handoff

**As of:** 2026-12-31, branch `feature/server-stale-data` at `b3d1329`, pushed; PR #7 open into `main`.

## Goal
Solid Node, React and testing fundamentals. Ashley codes; Claude coaches.

## State
- Server cache merged to `main` (PR #6, `5c21896`).
- Vault plan test 5 done: `server/src/cache.ts` keeps `lastgood` and returns `{ data, stale }`; on a failed refetch it returns the last good data with `stale: true`, and with none it rejects so the route sends 502 (`2efe8cc`, `cfd5d70`).
- `server/src/app.ts` `/api/earthquakes` sends `{ earthquakes, stale }`. `server/test/index.test.ts` checks it is an array plus `stale: false`, proved red by nesting (`b3d1329`). 11/11 server tests, tsc clean.
- PR #7 (https://github.com/Ashley2n/Tremor-Desk/pull/7) awaits Ashley's merge.

## Next
Merge PR #7. Then make the route test independent of USGS: the route test calls live USGS, so it fails offline and never covers the 502. Pass a fake fetch into the app, then test the 502 when the fetch fails with nothing saved.

Start prompt: "Read docs/handoff.md and coach me through passing a fake fetch into the app."

## Open
- Open a PR for `voice-coaching-rule` in my-workflow (`75d21c4`, pushed).
- ⚠ Vague: "local docs" means either committed files in this repo or files kept on this machine only. The repo is public. Not chosen yet.
- `.playwright-mcp/` (screenshots and logs from 2026-12-09) is untracked in the repo root: delete it or add it to `.gitignore`.

## Read first
- `docs/learning/observations.md`
- `server/src/cache.ts`
- `server/test/index.test.ts`
