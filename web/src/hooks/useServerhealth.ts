import { useEffect, useState } from "react";
import type { ServerStatusType } from "../types";

export const useServerHealth = () => {
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [serverStatus, setServerStatus] = useState<ServerStatusType | null>(
    null,
  );

  useEffect(() => {
    let ignore = false;

    const fetchStatus = async () => {
      try {
        const res = await fetch("/api/health");
        if (!res.ok) throw new Error(`HTTP error! status:${res.status}`);
        const data: ServerStatusType = await res.json();
        if (!ignore) {
          setServerStatus(data);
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
    serverStatus
  }
};
