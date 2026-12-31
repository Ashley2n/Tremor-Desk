# Handoff

**As of:** 2026-12-31, branch `feature/server-stale-data` at `bd7dccc`, pushed; PR #7 merged (`8ed8ab3`); PR #8 open into `main`.

## Goal
Solid Node, React and testing fundamentals. Ashley codes; Claude coaches.

## State
- Server cache merged to `main` (PR #6, `5c21896`).
- Vault plan test 5 done: `server/src/cache.ts` keeps `lastgood` and returns `{ data, stale }`; on a failed refetch it returns the last good data with `stale: true`, and with none it rejects so the route sends 502 (`2efe8cc`, `cfd5d70`).
- `server/src/app.ts` exports `createApp(fetchFn)` (defaults to USGS). `server/test/index.test.ts` passes a fake: the route returns exactly its list with `stale: false`, and 502 when it throws; both proved red (`b3d1329`, `bd7dccc`). 12/12 server tests, tsc clean.
- PR #7 merged; PR #8 (https://github.com/Ashley2n/Tremor-Desk/pull/8) holds the fake-fetch work and awaits Ashley's merge.

## Next
Merge PR #8. Then the next vault plan step: give the USGS fetch a timeout (`AbortSignal.timeout`), so a hung USGS call fails fast into the stale or 502 path.

Start prompt: "Read docs/handoff.md and coach me through the USGS fetch timeout."

## Open
- Open a PR for `voice-coaching-rule` in my-workflow (`75d21c4`, pushed).
- ⚠ Vague: "local docs" means either committed files in this repo or files kept on this machine only. The repo is public. Not chosen yet.
- `.playwright-mcp/` (screenshots and logs from 2026-12-09) is untracked in the repo root: delete it or add it to `.gitignore`.

## Read first
- `docs/learning/observations.md`
- `server/src/cache.ts`
- `server/test/index.test.ts`
