import { useEffect, useState } from "react";

type ServerStatusType = {
  status: "ok";
  uptime: number;
  timestamp: number;
};

function App() {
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
        if(!ignore) setLoading(false);
      }
    };

    fetchStatus();

    return () => {
      ignore = true;
    };
  }, []);

  if (loading) return <p> Loading... </p>;
  if (error) return <p> Something went wrong: {error}</p>;

  return <p className="px-10 text-lg">Server Response: {serverStatus?.status}</p>;
}

export default App;
