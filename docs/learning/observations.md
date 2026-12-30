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
| 2026-12-30 | `web/test/App.test.tsx` `fakeServer` (`ab75744`) | Returned `answer` instead of `answer()`; the record's functions returned a `Response` where `Promise<Response>` was expected (fixed with `async` after a hint); keys had no leading `/`. | A function vs calling it; reading a type signature | practising (goal 1) |
| 2026-12-30 | `web/test/App.test.tsx` `earthquakeResponse` (`ab75744`) | First sent one quake, then a bare array; the hook reads `{ earthquakes: [...] }`. Needed the real response shown before it clicked. | Data contracts: match the shape the consumer reads | practising |
| 2026-12-30 | `web/test/App.test.tsx` `renderWithTwoPendingRequests` (`ab75744`) | Used `toHaveBeenCalledTimes` on a filtered array, then copied the health `first`/`second` chain into the earthquakes entry so both URLs shared one response. | Spy matchers vs value matchers; each fake answer is its own | practising (goal 1) |
| 2026-12-30 | `web/test/App.test.tsx` fallback test (`ab75744`) | Expected the thrown value ("Plain String") on the page; the `catch` shows "Unknown error" for any non-`Error`. | Trace a value through each branch before writing the expected text | practising |
| 2026-12-30 | Voice call (Ashley, 2026-12-30) | Ran `npm test` in `server/` and took its green for the web tests. | Each package runs only its own tests | open |

## Strengths

| Date | Where (as of) | What I saw |
|---|---|---|
| 2026-12-09 | `server/test/earthquake.test.ts` (`7dee664`) | Arrange, Act, Assert layout; the null `place` and `mag` case has its own test. |
| 2026-12-09 | `web/src/hooks/useEarthquakes.ts` (`7dee664`, probably hers) | Uses the `ignore` cleanup flag so a late response can't overwrite a newer one; narrows `unknown` before reading `.message`. |
| 2026-12-30 | `web/test/App.test.tsx` fallback test (`ab75744`) | Built the rejecting fake (`rejectedResponse`, `fakeServer`, `stubGlobal`) with no hint, after one worked example; named helpers (`failedHealthResponse`) for readability. |
| 2026-12-30 | `web/src/hooks/useServerhealth.ts` guard check (voice call) | Predicted that removing `ignore = true` turns exactly the last three tests red, and it did; then restored it to 7 green. |
| 2026-12-30 | `web/src/App.tsx` `filteredEarthquakes` (`3fa7d13`) | Chose `!value \|\|` herself to keep placeless quakes on an empty search, after the failing test was written first. |
| 2026-12-30 | `web/test/App.test.tsx` "hides a quake with no place…" (`3fa7d13`) | Called bare `fireEvent(...)` instead of `fireEvent.change(...)`; used `toBeFalsy` where `toBeNull` is exact. Proved the test by breaking the filter with `true \|\|`. |
| 2026-12-30 | `web/src/App.tsx` featured card (`0d481c2`) | Spotted herself that `earthquakes[0]` belongs inside the results branch, so the card can use `filteredEarthquakes[0]` safely. Needed help with JSX bracket balance and with `level: 2` to narrow a multiple-match query. Proved the test red with the old bug. |
| 2026-12-30 | `web/test/App.test.tsx` empty-state tests (`fcc4129`) | Wrote both empty-state tests and the `mockEarthquake` helper; first fake returned a bare `[]` where the hook reads `data.earthquakes`. Proved one red by changing the message and the filter one by making the filter return every quake. | Match the fake's shape to what the consumer reads; break the logic, not the copy, to prove a test | practising |
| 2026-12-30 | `web/src/App.tsx` `searchText` rename (`00e8c00`) | First renamed `input` in the tests (the element) instead of the `value` state; wrote `setsearchText`. Fixed both after one hint each. | Rename the thing the name describes; setter is `set` + PascalCase | practising |
