import { useEffect, useState } from "react";
import type { Earthquake } from "../types";

export const useEarthquakes = () => {
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [earthquakes, setEarthquakes] = useState<Earthquake[] | null>(
    null,
  );

  useEffect(() => {
    let ignore = false;

    const fetchStatus = async () => {
      try {
        const res = await fetch("/api/earthquakes");
        if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
        const data: {earthquakes: Earthquake[]} = await res.json();
        if (!ignore) {
          setEarthquakes(data.earthquakes);
        }
      } catch (err: unknown) {
        if (!ignore) {
          if (err instanceof Error) {
            setError(err.message);
          } else {
            setError("Unknown error");
          }
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    fetchStatus();

    return () => {
      ignore = true;
    };
  }, []);


  return {
    loading,
    error, 
    earthquakes,

  }
};
