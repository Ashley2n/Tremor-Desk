# Observations from Ashley's code

This file holds evidence, not opinions. Each entry names the file and symbol and the commit it was seen at. `uncommitted` means the working copy on that date. The aim is to find patterns across sessions, so her weak spots are measured, not guessed.

**Authorship:** some commits carry a Claude co-author line, and `7dee664` came with a layout that had placeholders. Judge with confidence only code that is clearly Ashley's: the uncommitted rewrite, and the places that answer a TODO. Mark anything else *probably hers*.

**Status:** `open` · `practising` (a goal is working on it) · `solid` (right without hints on two separate days).

## Gaps

| Date | Where (as of) | What I saw | Fundamental | Status |
|---|---|---|---|---|
| 2026-12-09 | `web/src/App.tsx` `App` (uncommitted) | The big card reads `earthquakes[0]`, but the list reads `filteredEarthquakes`. A search doesn't change the big card, and the newest quake appears twice. | One source of truth; values worked out from other data | practising (goal 2) |
| 2026-12-09 | `web/src/App.tsx` `App` (uncommitted) | An empty API list shows "No results"; the "no match" check sits inside the success branch. The screen states got mixed up. | Write down the screen states (loading, error, empty, no match, results) before writing the JSX | practising (goal 2) |
| 2026-12-09 | `web/test/App.test.tsx` (`7dee664`, probably hers) | The commit changed what the page shows and left 6 tests failing, with a note to fix them later. | Tests change together with the behaviour they check | practising (goal 1) |
| 2026-12-09 | Self-report (Ashley, 2026-12-09) | "I don't feel confident in fake mocks." | Test doubles: stub, fake, spy | practising (goal 1) |
| 2026-12-09 | `server/src/app.ts` `/api/earthquakes` handler (`7dee664`, probably hers) | The USGS URL is built by joining strings, with a vague name (`ext1`). The handler calls the global `fetch`, so it has no test. | `URLSearchParams`; pass dependencies in so tests can replace them | open (goal 3) |
| 2026-12-09 | `web/src/App.tsx` (uncommitted) | Renamed `query` to `value`, a less descriptive name. A stale TODO is left at the top. | Naming; tidy up after a change | open |

## Strengths

| Date | Where (as of) | What I saw |
|---|---|---|
| 2026-12-09 | `server/test/earthquake.test.ts` (`7dee664`) | Arrange, Act, Assert layout; the null `place` and `mag` case has its own test. |
| 2026-12-09 | `web/src/hooks/useEarthquakes.ts` (`7dee664`, probably hers) | Uses the `ignore` cleanup flag so a late response can't overwrite a newer one; narrows `unknown` before reading `.message`. |
