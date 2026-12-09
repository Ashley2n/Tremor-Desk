import type { ChangeEvent } from "react";

// Placeholder labels. TODO: decide your real filters and what each one does.
const FILTERS = ["All", "M2.5+", "M4.5+", "Significant"];

// The bar along the bottom of the panel: a search box, then filter tabs.
export function SearchAndFilters({value, handleChange} : {value: string, handleChange: (e: ChangeEvent<HTMLInputElement>) => void}) {
  return (
    <div className="space-y-3 border-t border-white/10 bg-black/10 p-4 sm:p-5">
      <label className="flex items-center gap-3 rounded-full bg-black/20 px-5 py-3 ring-1 ring-white/10 focus-within:ring-white/40">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-5 shrink-0 fill-none stroke-white/60 stroke-2"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" strokeLinecap="round" />
        </svg>
        <span className="sr-only">Search by place</span>
        <input
          type="search"
          placeholder="Search by place, e.g. Alaska"
          className="w-full bg-transparent text-white outline-none placeholder:text-white/50"
          value={value}
          onChange={handleChange}
        />
      </label>

      <div
        role="group"
        aria-label="Filter earthquakes"
        className="flex gap-2 overflow-x-auto"
      >
        {FILTERS.map((label, index) => {
          // TODO: replace `index === 0` with your own "which filter is active" state,
          // and add an onClick that sets it.
          const active = index === 0;

          return (
            <button
              key={label}
              type="button"
              aria-pressed={active}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                active
                  ? "bg-white text-neutral-900"
                  : "bg-white/10 text-white/80 hover:bg-white/20"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
