import assert from "node:assert/strict";
import { describe, test } from "node:test";
import createApp from "../src/app.ts";
import { once } from "node:events";
import type { AddressInfo } from "node:net";
import type { Earthquake, ServerHealthResponseType } from "../src/types.ts";

const mockEarthquake: Earthquake = {
  id: "test123",
  magnitude: 4.5,
  place: "87 km SSE of Hihifo, Tonga",
  time: 1796750524530,
  url: "https://earthquake.usgs.gov/earthquakes/eventpage/test123",
};

describe("GET /api/health", () => {
  test("GET /api/health returns ok", async (t) => {
    const app = createApp();
    const server = app.listen(0);
    t.after(() => server.close());
    await once(server, "listening");

    const { port } = server.address() as AddressInfo;

    const response = await fetch(`http://localhost:${port}/api/health`);
    assert.equal(response.status, 200);

    const data: ServerHealthResponseType = await response.json();
    assert.equal(data.status, "ok");
    assert.equal(typeof data.uptime, "number");
    assert.equal(typeof data.timestamp, "number");
  });
});

describe("GET /api/earthquakes", () => {
  test("When the fetch is called it returns a plain list and flag", async (t) => {
    const app = createApp(async() => [mockEarthquake]);
    const server = app.listen(0);
    t.after(() => server.close());
    await once(server, "listening");

    const { port } = server.address() as AddressInfo;

    const response = await fetch(`http://localhost:${port}/api/earthquakes`);
    assert.equal(response.status, 200);

    const { earthquakes, stale } = await response.json();
    assert.equal(Array.isArray(earthquakes), true);
    assert.deepEqual(earthquakes[0], mockEarthquake)
    assert.equal(stale, false);
  });


  test("returns a 502 when the USGS service fails", async (t) => {
    const app = createApp(async() => {throw new Error("USGS down")});
    const server = app.listen(0);
    t.after(() => server.close());
    await once(server, "listening");

    const { port } = server.address() as AddressInfo;

    const response = await fetch(`http://localhost:${port}/api/earthquakes`);
    assert.equal(response.status, 502);
  });
});
