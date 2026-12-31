# Handoff

**As of:** 2026-12-31, `main` at `b0c801f` (PRs #7, #8, #9 merged). Wrap-up docs on `docs/wrap-up-after-timeout`, pushed, no PR.

## Goal
Solid Node, React and testing fundamentals. Ashley codes; Claude coaches.

## State
- Server cache with stale fallback merged (PR #7): `server/src/cache.ts` returns `{ data, stale }`; 502 only when nothing is saved.
- `server/src/app.ts` exports `createApp(fetchFn)` and `fetchEarthquakes` by name (PR #8, #9). Route tests in `server/test/index.test.ts` pass a fake fetch: exact list plus `stale: false`, and 502 on a throw.
- USGS fetch times out after `USGS_TIMEOUT_MS` (10000) via `AbortSignal.timeout`; a test mocks global `fetch` and checks a signal is passed (PR #9). 13/13 server tests, tsc clean.

## Next
Details route `GET /api/quakes/:id`: one quake, or 404 when the id isn't in the list (vault plan route table). Write the 404 test first with a fake fetch.

Start prompt: "Read docs/handoff.md and coach me through the quake details route, test first."

## Open
- Merge `docs/wrap-up-after-timeout` (these notes) into `main`.
- Open a PR for `voice-coaching-rule` in my-workflow (`75d21c4`, pushed).
- ⚠ Vague: "local docs" means either committed files in this repo or files kept on this machine only. The repo is public. Not chosen yet.
- `.playwright-mcp/` (screenshots and logs from 2026-12-09) is untracked in the repo root: delete it or add it to `.gitignore`.

## Read first
- `docs/learning/observations.md`
- `server/src/app.ts`
- `server/test/index.test.ts`
