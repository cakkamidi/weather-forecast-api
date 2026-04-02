type CacheEntry = {
  data: any;
  expiry: number;
};

const cache: Record<string, CacheEntry> = {};

export const setCache = (key: string, data: any, ttl: number) => {
  cache[key] = {
    data,
    expiry: Date.now() + ttl,
  };
};

export const getCache = (key: string) => {
  const entry = cache[key];
  if (!entry) return null;

  if (Date.now() > entry.expiry) {
    delete cache[key];
    return null;
  }

  return entry.data;
};