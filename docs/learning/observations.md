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
| 2026-12-30 | `web/test/App.test.tsx` empty-state tests (`fcc4129`) | Wrote both empty-state tests and the `mockEarthquake` helper; first fake returned a bare `[]` where the hook reads `data.earthquakes`. Proved one red by changing the message and the filter one by making the filter return every quake. | Match the fake's shape to what the consumer reads; break the logic, not the copy, to prove a test | practising |
| 2026-12-30 | `web/src/App.tsx` `searchText` rename (`00e8c00`) | First renamed `input` in the tests (the element) instead of the `value` state; wrote `setsearchText`. Fixed both after one hint each. | Rename the thing the name describes; setter is `set` + PascalCase | practising |
| 2026-12-31 | `server/src/cache.ts` `createCache` (`5765055`) | Put `let value = null` inside the returned function, then dropped `let` entirely; marked `createCache` `async`, so the test got a promise, not the function; called `createCache` twice in the test. Each fixed after one hint. | Closures: state lives in the outer function; build once, call the returned function many times | practising |
| 2026-12-31 | `server/test/cache.test.ts` (`5765055`) | `mock.fn()` with no body returned `undefined`, so the cache refetched; `mock.timers.enable` without `()`; global `mock.timers` leaked between tests until `t.mock.timers`; `callCount` without `()`. | A fake must return something real; call methods; scope fakes to the test | practising |
| 2026-12-31 | `server/test/cache.test.ts` failed-fetch test (`5765055`) | Rejected a promise in the test body, then awaited `mockImplementationOnce(...)` as if it ran the fake. Fixed to a plain setup line after one hint. | Setup vs act: configuring a fake doesn't call it | practising |
| 2026-12-31 | `server/src/cache.ts` `createCache` (`5765055`) | Typed `fetchFn` as `() => void` and `value` as `unknown`; `assert.rejects` refused the result until both became promise types, and the fake needed `async` to match. | Type a function by what it really returns (`async` gives a `Promise`) | practising |
| 2026-12-31 | `server/test/cache.test.ts` ten-calls test (`94e7bac`) | Left a trailing `.` after `Array.from(...)`, joining it to the next line; first wrote the array without naming it. | A statement ends where the chain ends; name a value you hand on | practising |
| 2026-12-31 | Voice call (Ashley, 2026-12-31) | Followed the type fixes but asked "why are we doing this… as a beginner"; a plain explanation (a promise is a receipt for data still coming) clicked. | Promises as values | practising |
| 2026-12-31 | `server/test/cache.test.ts` stale test (`2efe8cc`) | First copy failed before succeeding, so no old data existed; then kept `assert.rejects` around the call and got `undefined`; missed that a call within 60 s never reaches the fake. Fixed after one hint each. | Arrange the state the behaviour needs; `assert.rejects` returns nothing | practising |
| 2026-12-31 | `server/src/cache.ts` fallback (`2efe8cc`, `cfd5d70`) | Called `fetchFn()` a second time to fill `lastgood`; returned `!lastgood` (a boolean), then a reversed ternary; wrapped `throw Error(error)`; destructured names (`staleData`) that didn't match the returned keys; typed `state` for `stale`. | A promise chain: `.then` reuses one request; return values not booleans; destructuring is by name | practising |
| 2026-12-31 | `server/src/app.ts` route (`cfd5d70`) | After the cache shape changed, the route would have sent `{ earthquakes: { data, stale } }`; no test covers the route. | Change every consumer when a return shape changes; test the route | open |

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
| 2026-12-31 | `server/src/app.ts` `fetchEarthquakes` (`5765055`) | Noticed herself that the extracted function didn't return the list; pushed back correctly when told to drop `let` from the declaration. |
| 2026-12-31 | `server/test/cache.test.ts` timer tests (`5765055`) | Wrote the 61 s and 51 s tests herself after one example and chose the boundary values. |
| 2026-12-31 | `server/test/cache.test.ts` ten-calls test (`94e7bac`) | Built it from a copy of the failed-fetch test, cut what didn't apply, and proved it red by making the cache always fetch (`true \|\|`), then restored it. Renamed all five cache tests to state their behaviour. |
| 2026-12-31 | `server/test/cache.test.ts`, `server/src/cache.ts` (`2efe8cc`, `cfd5d70`) | Asked why the cache never awaits and reasoned it out (store the promise, the caller awaits); proposed grouping cache state in one object and weighed it; renamed while destructuring (`{ data: first }`) across six tests unprompted; chained `.then().catch()` herself to fix the unhandled rejection; proved the stale test red by throwing instead of returning. |
