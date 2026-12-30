import { useServerHealth } from "./hooks/useServerhealth";
import { EarthquakeCard } from "./components/EarthquakeCard";
import { FeaturedEarthquakeCard } from "./components/FeaturedEarthquakeCard";
import { SearchAndFilters } from "./components/SearchAndFilters";
import { useEarthquakes } from "./hooks/useEarthquakes";
import { useState, type ChangeEvent } from "react";

// TODO: delete this once the cards use data from your useEarthquakes hook.

function App() {
  const {
    loading: statusLoading,
    error: statusError,
    serverStatus,
  } = useServerHealth();

  const { earthquakes, loading: eqLoading, error: eqError } = useEarthquakes();

  const [searchText, setSearchText] = useState("");

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchText(e.target.value);
  };

  const filteredEarthquakes = earthquakes?.filter((e) => !searchText ||
    e.place?.toLocaleLowerCase().includes(searchText.toLocaleLowerCase()),
  );

  return (
    <main className="app-bg flex min-h-svh items-center justify-center p-3 sm:p-8">
      {/* Main rectangle: everything stays inside it. */}
      <section
        aria-label="Recent earthquakes"
        className="flex h-[min(92svh,860px)] w-full max-w-xl flex-col overflow-hidden rounded-[2.75rem] border border-white/20 bg-white/10 shadow-2xl shadow-black/30 backdrop-blur-2xl"
      >
        {/* Header */}
        <header className="flex items-center justify-between gap-4 px-7 pt-6 pb-4">
          <div>
            <h1 className="text-xl font-semibold text-white">Tremor Desk</h1>
            <p className="text-sm text-white/60">Recent earthquakes</p>
          </div>
          <p className="rounded-full border border-white/30 bg-white/15 px-4 py-1 text-xs font-medium text-white">
            Status:{" "}
            {statusError
              ? statusError
              : statusLoading
                ? "Loading..."
                : serverStatus?.status.toUpperCase()}
          </p>
        </header>

        {/* Cards: this area scrolls, the header and bottom bar don't. */}
        <div className="soft-scroll flex-1 space-y-3 overflow-y-auto px-3 pb-4 sm:px-5 text-neutral-200 text-center">
          {/* TODO: show loading, error and "no earthquakes found" states here. */}
          {/* TODO: render from your useEarthquakes data instead of the placeholder. */}
          {eqError ? (
            <p className="px-4 py-2 text-white/80">{eqError}</p>
          ) : eqLoading ? (
            <p className="px-4 py-2 text-white/80">Loading...</p>
          ) : !earthquakes ? (
            <p className="px-4 py-2 text-white/80">No Earthquakes found</p>
          ) : earthquakes.length === 0 ? (
            <p className="px-4 py-2 text-white/80">No Earthquakes right now</p>
          ) : (
            <>
              {filteredEarthquakes?.length === 0 || !filteredEarthquakes ? (
                <p>No earthquakes match '{searchText}'</p>
              ) : (
                <>
                  <FeaturedEarthquakeCard earthquake={filteredEarthquakes[0]} />
                  {filteredEarthquakes.map((quake) => (
                    <EarthquakeCard key={quake.id} earthquake={quake} />
                  ))}
                </>
              )}
            </>
          )}
        </div>

        {/* Bottom: search and filter tabs */}
        <SearchAndFilters value={searchText} handleChange={handleChange} />
      </section>
    </main>
  );
}

export default App;
