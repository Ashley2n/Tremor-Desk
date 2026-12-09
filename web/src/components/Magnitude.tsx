type MagnitudeProps = {
  value: number | null;
  size?: "md" | "lg";
};

// The big number on the right of each card, styled like "47 °F" in the reference.
export function Magnitude({ value, size = "md" }: MagnitudeProps) {
  const numberSize = size === "lg" ? "text-6xl sm:text-7xl" : "text-4xl sm:text-6xl";

  return (
    <p className="flex shrink-0 items-start text-white" aria-label={`Magnitude ${value ?? "unknown"}`}>
      {/* TODO: decide how to show a null magnitude. "–" is only a placeholder. */}
      <span className={`${numberSize} leading-none font-light tracking-tight`}>
        {value ?? "–"}
      </span>
      <span className="mt-1 ml-1 text-sm font-medium text-white/80">M</span>
    </p>
  );
}
