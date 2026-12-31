import express, { type Express, type Request, type Response } from "express";
import type { GeoJsonResponseType, ServerHealthResponseType } from "./types.ts";
import { toEarthquake } from "./earthquake.ts";
import createCache from "./cache.ts";

const USGS_TIMEOUT_MS = 10000;
const fetchEarthquakes = async () => {
  const method = "query";
  const ext1 = "eventtype=earthquake";
  const format = "format=geojson";
  const limit = "limit=10";
  const order = "orderby=time";
  // e.g https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&limit=5&orderby=time
  const url = new URL(
    `https://earthquake.usgs.gov/fdsnws/event/1/${method}?${format}&${ext1}&${limit}&${order}`,
  );
  const response = await fetch(url, { signal: AbortSignal.timeout(USGS_TIMEOUT_MS) });
  if (!response.ok) throw new Error("Something went wrong with Fetch");
  const data = (await response.json()) as GeoJsonResponseType;
  const earthquakes = data.features.map((f) => toEarthquake(f));
  return earthquakes;
};

const createApp = (fetchFn: () => Promise<unknown> = fetchEarthquakes) => {
  const app: Express = express();

  app.get(
    "/api/health",
    (req: Request, res: Response<ServerHealthResponseType>) => {
      res.status(200).json({
        status: "ok",
        uptime: process.uptime(),
        timestamp: Date.now(),
      });
    },
  );

  app.get("/api/earthquakes", async (req: Request, res: Response) => {
    try {
      const { data: earthquakes, stale } = await getEarthquakes();
      res.json({ earthquakes, stale });
    } catch (error: unknown) {
      console.error(error);
      res.status(502).json({ error: "Failed to fetch data" });
    }
  });

  const getEarthquakes = createCache(fetchFn);

  return app;
};

export {createApp, fetchEarthquakes};
