import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { StrictMode } from "react";
import { afterEach, describe, expect, test, vi } from "vitest";
import App from "../src/App";

const healthResponse = (status = "ok") =>
  Response.json({ status, uptime: 1, timestamp: 1 });

const earthquakeResponse = () =>
  Response.json({
    earthquakes: [
      {
        id: "test123",
        magnitude: 4.5,
        place: "87 km SSE of Hihifo, Tonga",
        time: 1796750524530,
        url: "https://earthquake.usgs.gov/earthquakes/eventpage/test123",
      },
      {
        id: "test456",
        magnitude: null,
        place: null,
        time: 1796750500000,
        url: "https://earthquake.usgs.gov/earthquakes/eventpage/test456",
      },
    ],
  });

const chileThenTongaResponse = () =>
  Response.json({
    earthquakes: [
      {
        id: "chile789",
        magnitude: 5.2,
        place: "40 km W of Valparaiso, Chile",
        time: 1796750600000,
        url: "https://earthquake.usgs.gov/earthquakes/eventpage/chile789",
      },
      {
        id: "tonga321",
        magnitude: 4.1,
        place: "120 km NE of Neiafu, Tonga",
        time: 1796750400000,
        url: "https://earthquake.usgs.gov/earthquakes/eventpage/tonga321",
      },
    ],
  });

  const mockEarthquake = (res1: () => Response = healthResponse, res2: () => Response = earthquakeResponse) => {
    const serverLookups = {
      "/api/health": async () => res1(),
      "/api/earthquakes": async () => res2(),
    };
    return fakeServer(serverLookups);
  }

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const fakeServer = (answers: Record<string, () => Promise<Response>>) => {
  return vi.fn(async (url: string) => {
    const answer = answers[url];
    if (!answer) throw new Error(`Unexpected fetch: ${url}`);
    return answer();
  });
};

describe("server status", () => {
  test("shows the server status when the request succeeds", async () => {
    const serverLookups = {
      "/api/health": async () => healthResponse(),
      "/api/earthquakes": async () => earthquakeResponse(),
    };
    const fakeFetch = fakeServer(serverLookups);
    vi.stubGlobal("fetch", fakeFetch);

    render(<App />);

    expect(screen.getByText("Loading...")).toBeTruthy();
    expect(await screen.findByText("Status: OK")).toBeTruthy();
    expect(fakeFetch).toHaveBeenCalledWith("/api/health");
  });

  test("shows the HTTP status when the server returns an error", async () => {
    const failedHealthResponse = () => Response.json(null, { status: 502 });
    const serverLookups = {
      "/api/health": async () => failedHealthResponse(),
      "/api/earthquakes": async () => earthquakeResponse(),
    };
    const fakeFetch = fakeServer(serverLookups);
    vi.stubGlobal("fetch", fakeFetch);

    render(<App />);

    expect(
      await screen.findByText("Status: HTTP error! status:502"),
    ).toBeTruthy();
  });

  test("shows a fallback message when the thrown value is not an Error", async () => {
    const rejectedResponse = () => Promise.reject("Plain String");
    const serverLookups = {
      "/api/health": async () => rejectedResponse(),
      "/api/earthquakes": async () => earthquakeResponse(),
    };
    const fakeFetch = fakeServer(serverLookups);
    vi.stubGlobal("fetch", fakeFetch);

    render(<App />);

    expect(await screen.findByText("Status: Unknown error")).toBeTruthy();
  });
});

describe("earthquake search", () => {
  test("shows a quake with no place when the search is empty", async () => {
    const fakeFetch = mockEarthquake();
    vi.stubGlobal("fetch", fakeFetch);

    render(<App />);

    expect(await screen.findByLabelText("Magnitude unknown")).toBeTruthy();
  });

  test("hides a quake with no place when the search has text", async () => {

    const fakeFetch = mockEarthquake();
    vi.stubGlobal("fetch", fakeFetch);

    render(<App />);

    expect(await screen.findByLabelText("Magnitude unknown")).toBeTruthy();
    const input = screen.getByRole("searchbox");
    fireEvent.change(input, {target: { value: "Tonga" }})
    expect(screen.queryByLabelText("Magnitude unknown")).toBeNull();
  });

  test("features the first matching quake when the search has text", async () => {
    const serverLookups = {
      "/api/health": async () => healthResponse(),
      "/api/earthquakes": async () => chileThenTongaResponse(),
    };
    const fakeFetch = fakeServer(serverLookups);
    vi.stubGlobal("fetch", fakeFetch);

    render(<App />);

    expect(await screen.findByRole("heading", {level: 2, name: /40 km W of Valparaiso, Chile/})).toBeTruthy();
    const input = screen.getByRole("searchbox");
    fireEvent.change(input, {target: { value: "Tonga" }})
    expect(screen.getByRole("heading", {level: 2, name: /120 km NE of Neiafu, Tonga/})).toBeTruthy();
  });

  test("Show an empty state when the server returns no earthquakes", async () => {

    const fakeFetch = mockEarthquake(healthResponse, () => Response.json({earthquakes: []}))
    vi.stubGlobal("fetch", fakeFetch);

    render(<App />);

    expect(await screen.findByText("No Earthquakes right now")).toBeTruthy();
  });

  test("Show an empty state when the filter finds no earthquakes", async () => {

    const fakeFetch = mockEarthquake(healthResponse, chileThenTongaResponse)
    vi.stubGlobal("fetch", fakeFetch);

    render(<App />);
    
    expect(await screen.findByRole("heading", {level: 2, name: /40 km W of Valparaiso, Chile/})).toBeTruthy();

    const input = screen.getByRole("searchbox");
    fireEvent.change(input, {target: { value: "Tonga2" }})
    expect(await screen.findByText(/No earthquakes matches/)).toBeTruthy();
  });
});

describe("health requests from a StrictMode double effect", () => {
  // StrictMode runs the effect, cleans it up, then runs it again. That gives two
  // requests, and the first one belongs to an effect that was already cleaned up.
  function renderWithTwoPendingRequests() {
    const first = Promise.withResolvers<Response>();
    const second = Promise.withResolvers<Response>();
    const serverLookups = {
      "/api/health": vi
        .fn()
        .mockReturnValueOnce(first.promise)
        .mockReturnValueOnce(second.promise),
      "/api/earthquakes": async () => earthquakeResponse()
    };

    const fakeFetch = fakeServer(serverLookups)
    vi.stubGlobal("fetch", fakeFetch);

    render(
      <StrictMode>
        <App />
      </StrictMode>,
    );
    expect(
      fakeFetch.mock.calls.filter((c) => c[0] === "/api/health"),
    ).toHaveLength(2);

    return { first, second };
  }

  // Lets the component finish handling a response before we check the page.
  const settle = () => act(() => new Promise((done) => setTimeout(done, 0)));

  test("keeps loading when only the cleaned-up request has finished", async () => {
    const { first, second } = renderWithTwoPendingRequests();

    first.resolve(healthResponse("stale"));
    await settle();
    expect(screen.getByText("Status: Loading...")).toBeTruthy();

    second.resolve(healthResponse());
    expect(await screen.findByText("Status: OK")).toBeTruthy();
  });

  test("does not let a late stale response replace the current one", async () => {
    const { first, second } = renderWithTwoPendingRequests();

    second.resolve(healthResponse());
    await screen.findByText("Status: OK");

    first.resolve(healthResponse("stale"));
    await settle();
    expect(screen.getByText("Status: OK")).toBeTruthy();
  });

  test("does not show an error from a cleaned-up request", async () => {
    const { first, second } = renderWithTwoPendingRequests();

    second.resolve(healthResponse());
    await screen.findByText("Status: OK");

    first.reject(new Error("stale failure"));
    await settle();
    expect(screen.getByText("Status: OK")).toBeTruthy();
  });
});
