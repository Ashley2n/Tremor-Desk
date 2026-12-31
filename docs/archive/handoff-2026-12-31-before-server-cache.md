# Handoff

**As of:** 2026-12-30, branch `feature/earthquakes-ui`, last commit `65ae1b0` (pushed).

## Goal
Solid Node, React and testing fundamentals. Ashley codes; Claude coaches.

## State
- Goal 1 done: web tests use a URL-answering `fakeServer` (`ab75744`), guard proven red.
- Goal 2 done. Null-place filter (`3fa7d13`); featured card reads `filteredEarthquakes[0]` (`0d481c2`); two empty states, "No Earthquakes right now" and "No earthquakes match '…'" (`fcc4129`, `dff66af`); state renamed to `searchText` (`00e8c00`); stale TODOs removed (`65ae1b0`).
- 12/12 web tests green, tsc clean; each new test proven red. Helper `mockEarthquake(health, quakes)` in `web/test/App.test.tsx` builds the fake server. Ashley checked both empty states in the browser.
- Decision recorded in the vault README: a placeless quake is shown on an empty search and hidden when text is typed.

## Next
Open a PR for `feature/earthquakes-ui` into `main`, then compare the vault README's "Tests to write first" list with what exists. Optional: move `vi.stubGlobal` into `mockEarthquake` and use it in the older tests.

Start prompt: "Read docs/handoff.md and coach me through opening the earthquakes-ui PR."

## Open
- Open a PR for `voice-coaching-rule` in my-workflow (`75d21c4`, pushed); that checkout is on the branch, not `main`.
- ⚠ Vague: "local docs" means either committed files in this repo or files kept on this machine only. The repo is public. Not chosen yet.

## Read first
- `docs/learning/observations.md`
- `docs/learning/learning-style.md`
- `docs/learning/notes/fake-fetch.md`
