import type { Earthquake } from "../types";
import { Magnitude } from "./Magnitude";

type EarthquakeCardProps = {
  earthquake: Earthquake;
};

// One quake in the list, like the "Istanbul" and "Boston" cards in the reference.
export function EarthquakeCard({ earthquake }: EarthquakeCardProps) {
  return (
    // TODO (optional): tint the card by magnitude, e.g. a warmer background for 4.5+.
    <article className="flex items-center justify-between gap-4 rounded-4xl border border-white/15 bg-white/10 px-6 py-5 shadow-lg shadow-black/10 backdrop-blur-md sm:px-7">
      <div className="min-w-0">
        {/* TODO: decide what to show when place is null. */}
        <h3 className="line-clamp-2 text-base font-medium text-white sm:text-lg">{earthquake.place ?? "-"}</h3>
        {/* TODO: format the time. It's a raw timestamp in milliseconds,
            e.g. new Date(earthquake.time).toLocaleString() */}
        <p className="mt-0.5 text-sm text-white/60">{new Date(earthquake.time).toLocaleString()}</p>
      </div>
      <Magnitude value={earthquake.magnitude} />
    </article>
  );
}
