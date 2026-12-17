import { act, cleanup, render, screen } from "@testing-library/react";
import { StrictMode } from "react";
import { afterEach, expect, test, vi } from "vitest";
import App from "../src/App";

const healthResponse = (status = "ok") =>
  Response.json({ status, uptime: 1, timestamp: 1 });

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const fakeServer = (answers: Record<string, () => Promise<Response>>) => {
  return vi.fn(async (url: string) => {
    const answer = answers[url];
    if (!answer) throw new Error(`Unexpected fetch: ${url}`);
    return answer;
  });
};

test("shows the server status when the request succeeds", async () => {
  const fakeFetch = vi.fn(async () => healthResponse());
  vi.stubGlobal("fetch", fakeFetch);

  render(<App />);

  expect(screen.getByText("Loading...")).toBeTruthy();
  expect(await screen.findByText("Server Response: ok")).toBeTruthy();
  expect(fakeFetch).toHaveBeenCalledWith("/api/health");
});

test("shows the HTTP status when the server returns an error", async () => {
  vi.stubGlobal("fetch", async () => new Response(null, { status: 502 }));

  render(<App />);

  expect(
    await screen.findByText("Something went wrong: HTTP error! status:502"),
  ).toBeTruthy();
});

test("shows a fallback message when the thrown value is not an Error", async () => {
  vi.stubGlobal("fetch", () => Promise.reject("plain string"));

  render(<App />);

  expect(
    await screen.findByText("Something went wrong: Unknown error"),
  ).toBeTruthy();
});

// StrictMode runs the effect, cleans it up, then runs it again. That gives two
// requests, and the first one belongs to an effect that was already cleaned up.
function renderWithTwoPendingRequests() {
  const first = Promise.withResolvers<Response>();
  const second = Promise.withResolvers<Response>();
  const fakeFetch = vi
    .fn()
    .mockReturnValueOnce(first.promise)
    .mockReturnValueOnce(second.promise);
  vi.stubGlobal("fetch", fakeFetch);

  render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
  expect(fakeFetch).toHaveBeenCalledTimes(2);

  return { first, second };
}

// Lets the component finish handling a response before we check the page.
const settle = () => act(() => new Promise((done) => setTimeout(done, 0)));

test("keeps loading when only the cleaned-up request has finished", async () => {
  const { first, second } = renderWithTwoPendingRequests();

  first.resolve(healthResponse("stale"));
  await settle();
  expect(screen.getByText("Loading...")).toBeTruthy();

  second.resolve(healthResponse());
  expect(await screen.findByText("Server Response: ok")).toBeTruthy();
});

test("does not let a late stale response replace the current one", async () => {
  const { first, second } = renderWithTwoPendingRequests();

  second.resolve(healthResponse());
  await screen.findByText("Server Response: ok");

  first.resolve(healthResponse("stale"));
  await settle();
  expect(screen.getByText("Server Response: ok")).toBeTruthy();
});

test("does not show an error from a cleaned-up request", async () => {
  const { first, second } = renderWithTwoPendingRequests();

  second.resolve(healthResponse());
  await screen.findByText("Server Response: ok");

  first.reject(new Error("stale failure"));
  await settle();
  expect(screen.getByText("Server Response: ok")).toBeTruthy();
});
