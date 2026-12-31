const createCache = (fetchFn: () => Promise<unknown>) => {
  let value: Promise<unknown> | null = null;
  let startTime = 0;

  return () => {
    if (!value || Date.now() - startTime >= 60000) {
      startTime = Date.now();
      value = fetchFn();
      value.catch(() => value = null)
    }
    return value;
  };
};

export default createCache;
