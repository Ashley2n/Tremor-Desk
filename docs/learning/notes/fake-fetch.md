# Fake `fetch` in component tests

Written 2026-12-09 for goal 1. The examples use a **Library Desk** app on purpose, so the pattern is shown but the Tremor Desk fix is left for you.

## 1. Words

| Word | What it is | C# version |
|---|---|---|
| Test double | Anything that stands in for the real thing during a test | Same word |
| Stub | Returns a ready-made answer and doesn't check anything | `mock.Setup(x => x.Get()).Returns(...)` |
| Spy | Records how it was called, so you can check afterwards | `mock.Verify(x => x.Get(), Times.Once)` |
| Fake | A small working version, like an in-memory store, or a fetch that answers by URL | A hand-written `FakeRepository` |

`vi.fn(...)` gives you a **spy** whose behaviour you choose. `vi.stubGlobal("fetch", ...)` puts it where the real `fetch` was, so the component calls it without knowing.

## 2. Why one answer for everything stops working

```
            ONE ANSWER FOR EVERY URL                    ANSWER BY URL
render(<Page/>)                            render(<Page/>)
  ├─ fetch("/api/branch") ─┐                 ├─ fetch("/api/branch") ──► branch hours ✓
  │                        ├─► branch hours  │
  └─ fetch("/api/books") ──┘    ✗ no books   └─ fetch("/api/books")  ──► book list    ✓
                                                fetch("/anything-else") ► throws: loud ✓
```

StrictMode adds a second layer, because each effect runs, is cleaned up, then runs again:

```
<StrictMode>
  mount     → fetch(branch) #1   fetch(books) #1
  cleanup   → ignore = true for both #1s
  mount     → fetch(branch) #2   fetch(books) #2
                                             total calls = 2 components × 2 mounts = 4
```

So "it was called 2 times" stops being true as soon as the page makes a second kind of request. **Count the calls for one URL**, not all calls.

## 3. The shape, in the library app

```ts
// A fake that answers by URL. Each test can swap in its own answers.
function fakeServer(answers: Record<string, () => Promise<Response>>) {
  return vi.fn(async (url: string) => {
    const answer = answers[url];
    if (!answer) throw new Error(`Unexpected fetch: ${url}`); // loud, never silent
    return answer();
  });
}

test("shows today's opening hours", async () => {
  vi.stubGlobal("fetch", fakeServer({
    "/api/branch": async () => Response.json({ opensAt: "09:00" }),
    "/api/books":  async () => Response.json({ books: [] }),   // harmless answer
  }));
  render(<LibraryDesk />);
  expect(await screen.findByText("Open from 09:00")).toBeTruthy();
});
```

Three decisions are built into this shape:

1. **Every URL the page calls gets an answer, even in tests that don't care about it.** Otherwise the other part of the page fails and hides what you're testing.
2. **Unknown URLs throw.** A typo in a URL then fails loudly, instead of quietly returning the wrong data.
3. **The answers are functions, not values.** A `Response` body can only be read once, and StrictMode reads it twice, so each call needs a fresh one.

### Controlling *when* an answer arrives (for race tests)

```ts
const slowBooks = Promise.withResolvers<Response>();
vi.stubGlobal("fetch", fakeServer({
  "/api/branch": async () => Response.json({ opensAt: "09:00" }),
  "/api/books":  () => slowBooks.promise,     // waits until the test says so
}));
render(<LibraryDesk />);
// ...check the loading state, then:
slowBooks.resolve(Response.json({ books: [{ title: "Dune" }] }));
```

## 4. When to split instead

If a test only cares about the opening hours, you could also test an `<OpeningHours/>` component on its own, so it only makes one request. That is cleaner in the long run. But **don't restructure code while tests are failing**: get back to green first, then split in a separate step if it's still worth it.

## 5. Steps for Tremor Desk (you do these)

0. Run `npm test` in `web`. Read each failure out loud and put it in one of two groups: **A** (the page text changed) or **B** (fetch calls or counts).
1. Write your own URL-answering fake in `test/App.test.tsx`. Decide what the earthquakes URL answers by default.
2. Fix tests 1 to 3: the right page text and the right fake. Make them pass one at a time.
3. Fix tests 4 to 6: give each URL its own promise where needed, and count only the health calls. To count, look up how a `vi.fn` records its calls in the Vitest docs ("Mock functions").
4. **Prove the guard:** comment out the `if (!ignore)` in `useServerHealth`, watch tests 4 to 6 go red, then put it back. (Your review log, 2026-12-02: a guard test that never went red proves nothing.)
5. Commit. Keep this as a separate commit from the `App.tsx` rewrite.

**Done when:** all 7 web tests pass, step 4 went red and then green, and you can answer these out loud:
- Why did the count become 4?
- Why should an unknown URL throw instead of returning something?
- Why is each answer a function?
