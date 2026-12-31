import test, { mock } from "node:test";
import createCache from "../src/cache.ts";
import assert from "node:assert";

test("Fetchs once when two calls", async (t) => {
  const fakeData = { earthquakes: [] };
  const fakeFetch = mock.fn(async() => fakeData);

  const fetch1 = createCache(fakeFetch);

  const first = await fetch1();
  const second = await fetch1();

  assert.equal(fakeFetch.mock.callCount(), 1);
  assert.deepEqual(second, fakeData);
});

test("Fetchs once when two calls withing 60 seconds", async (t) => {
  const fakeData = { earthquakes: [] };
  const fakeFetch = mock.fn(async() => fakeData);
  t.mock.timers.enable({ apis: ["Date"] });

  const fetch1 = createCache(fakeFetch);

  const first = await fetch1();
  t.mock.timers.tick(61000);
  const second = await fetch1();

  assert.equal(fakeFetch.mock.callCount(), 2);
  assert.deepEqual(second, fakeData);
});


test("Fetch Call is still cached after 60 seconds", async (t) => {
  const fakeData = { earthquakes: [] };
  const fakeFetch = mock.fn(async() => fakeData);
  t.mock.timers.enable({ apis: ["Date"] });

  const fetch1 = createCache(fakeFetch);

  const first = await fetch1();
  t.mock.timers.tick(51000);
  const second = await fetch1();

  assert.equal(fakeFetch.mock.callCount(), 1);
  assert.deepEqual(second, fakeData);
});


test("Does not cache a failed fetch", async (t) => {
  const fakeData = { earthquakes: [] };
  const fakeFetch = mock.fn(async() => fakeData);
  t.mock.timers.enable({ apis: ["Date"] });

  const fetch1 = createCache(fakeFetch);

  fakeFetch.mock.mockImplementationOnce(() => Promise.reject(new Error("USGS down")))
  await assert.rejects(fetch1())
  t.mock.timers.tick(51000);
  const second = await fetch1();

  assert.equal(fakeFetch.mock.callCount(), 2);
  assert.deepEqual(second, fakeData);
});
