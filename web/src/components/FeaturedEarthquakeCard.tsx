import type { Earthquake } from "../types";
import { Magnitude } from "./Magnitude";

type FeaturedEarthquakeCardProps = {
  earthquake: Earthquake;
};

// The big card at the top, like "Cupertino" in the reference.
export function FeaturedEarthquakeCard({ earthquake }: FeaturedEarthquakeCardProps) {
  return (
    <article className="rounded-[2.5rem] border border-white/15 bg-white/15 p-6 shadow-xl shadow-black/10 backdrop-blur-md sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-medium tracking-widest text-white/60 uppercase">Latest</p>
          <h2 className="mt-1 text-2xl font-medium text-white">{earthquake.place}</h2>
          {/* TODO: format the time, same as in EarthquakeCard. */}
          <p className="mt-1 text-sm text-white/60">{earthquake.time}</p>
        </div>

        {/* Decorative circle, like the sun in the reference.
            TODO (optional): scale it or change its colour by magnitude. */}
        <div
          aria-hidden="true"
          className="size-16 shrink-0 rounded-full bg-linear-to-br from-white/45 to-rose-200/15 ring-1 ring-white/30 sm:size-20"
        />
      </div>

      <div className="mt-8 flex items-end justify-between gap-6">
        <dl className="grid grid-cols-2 gap-x-8 gap-y-4 text-sm">
          <div>
            <dt className="text-white/60">Event ID</dt>
            <dd className="mt-1 text-white">{earthquake.id}</dd>
          </div>
          <div>
            <dt className="text-white/60">Source</dt>
            <dd className="mt-1">
              <a
                href={earthquake.url}
                target="_blank"
                rel="noreferrer"
                className="text-white underline-offset-4 hover:underline"
              >
                USGS ↗
              </a>
            </dd>
          </div>
        </dl>
        <Magnitude value={earthquake.magnitude} size="lg" />
      </div>
    </article>
  );
}
