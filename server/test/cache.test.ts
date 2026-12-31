import test, { describe, mock } from "node:test";
import createCache from "../src/cache.ts";
import assert from "node:assert";

describe("cache state", () => {
  test("fetches once when two calls are made", async (t) => {
    const fakeData = { earthquakes: [] };
    const fakeFetch = mock.fn(async () => fakeData);

    const fetch1 = createCache(fakeFetch);

    const {data: first} = await fetch1();
    const {data: second} = await fetch1();

    assert.equal(fakeFetch.mock.callCount(), 1);
    assert.deepEqual(second, fakeData);
  });

  test("fetches again after 60 seconds", async (t) => {
    const fakeData = { earthquakes: [] };
    const fakeFetch = mock.fn(async () => fakeData);
    t.mock.timers.enable({ apis: ["Date"] });

    const fetch1 = createCache(fakeFetch);

    const {data:first} = await fetch1();
    t.mock.timers.tick(61000);
    const {data: second} = await fetch1();

    assert.equal(fakeFetch.mock.callCount(), 2);
    assert.deepEqual(second, fakeData);
  });

  test("fetches once within 60 seconds", async (t) => {
    const fakeData = { earthquakes: [] };
    const fakeFetch = mock.fn(async () => fakeData);
    t.mock.timers.enable({ apis: ["Date"] });

    const fetch1 = createCache(fakeFetch);

    const {data: first} = await fetch1();
    t.mock.timers.tick(51000);
    const {data: second} = await fetch1();

    assert.equal(fakeFetch.mock.callCount(), 1);
    assert.deepEqual(second, fakeData);
  });

  test("a failed fetch should not be cached", async (t) => {
    const fakeData = { earthquakes: [] };
    const fakeFetch = mock.fn(async () => fakeData);
    t.mock.timers.enable({ apis: ["Date"] });

    const fetch1 = createCache(fakeFetch);

    fakeFetch.mock.mockImplementationOnce(() =>
      Promise.reject(new Error("USGS down")),
    );
    await assert.rejects(fetch1());
    t.mock.timers.tick(51000);
    const {data: second} = await fetch1();

    assert.equal(fakeFetch.mock.callCount(), 2);
    assert.deepEqual(second, fakeData);
  });

  test("fetches once when 10 calls are made", async (t) => {
    const fakeData = { earthquakes: [] };
    const fakeFetch = mock.fn(async () => fakeData);
    t.mock.timers.enable({ apis: ["Date"] });

    const fetch1 = createCache(fakeFetch);
    const calls = Array.from({ length: 10 }, () => fetch1());
    await Promise.all(calls);

    assert.equal(fakeFetch.mock.callCount(), 1);
  });
});

describe("Server Stale", () => {
  test("when a service fails the cache should still hold old data", async (t) => {
    const fakeData = { earthquakes: [] };
    const fakeFetch = mock.fn(async () => fakeData);
    t.mock.timers.enable({ apis: ["Date"] });

    const fetch1 = createCache(fakeFetch);

    const {data:first} = await fetch1();
    t.mock.timers.tick(60000);
    fakeFetch.mock.mockImplementationOnce(() =>
      Promise.reject(new Error("USGS down")),
    );
    const {data} = await fetch1();

    assert.equal(fakeFetch.mock.callCount(), 2);
    assert.deepEqual(first, fakeData);
    assert.deepEqual(data, first);
  });

  test("when a service fails the cache returns flag as true", async (t) => {
    const fakeData = { earthquakes: [] };
    const fakeFetch = mock.fn(async () => fakeData);
    t.mock.timers.enable({ apis: ["Date"] });

    const fetch1 = createCache(fakeFetch);

    const {data: first} = await fetch1();
    t.mock.timers.tick(60000);
    fakeFetch.mock.mockImplementationOnce(() =>
      Promise.reject(new Error("USGS down")),
    );
    const {data, stale} = await fetch1();

    assert.equal(fakeFetch.mock.callCount(), 2);
    assert.deepEqual(first, fakeData);
    assert.deepEqual(data, first);
    assert.equal(stale, true);
  });
});
