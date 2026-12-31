const createCache = (fetchFn: () => Promise<unknown>) => {
  let value: Promise<unknown> | null = null;
  let startTime = 0;
  let lastgood: unknown;

  return async () => {
    if (!value || Date.now() - startTime >= 60000) {
      startTime = Date.now();
      value = fetchFn();
      value.then((data) => (lastgood = data)).catch(() => (value = null));
    }
    return value
      .then((data) => ({ data, stale: false }))
      .catch((error) => {
        if (!lastgood) {
          throw error;
        }
        return { data: lastgood, stale: true };
      });
  };
};

export default createCache;
