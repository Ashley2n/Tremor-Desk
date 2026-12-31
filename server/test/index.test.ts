import assert from "node:assert/strict";
import test from "node:test";
import app from "../src/app.ts";
import { once } from "node:events";
import type { AddressInfo } from "node:net";
import type { Earthquake, ServerHealthResponseType } from "../src/types.ts";

test("GET /api/health returns ok", async (t) => {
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

test("When the fetch is called it returns a plain list and flag", async (t) => {
  const server = app.listen(0);
  t.after(() => server.close());
  await once(server, "listening");

  const { port } = server.address() as AddressInfo;

  const response = await fetch(`http://localhost:${port}/api/earthquakes`);
  assert.equal(response.status, 200);

  const { earthquakes, stale } = await response.json();
  assert.equal(Array.isArray(earthquakes), true);
  assert.equal(stale, false);
});
