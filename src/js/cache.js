// Pixabay asks clients to cache responses for 24 hours.
// Keep public responses in the browser session; never include the API key.
const ttl = 24 * 60 * 60 * 1000;
const pending = new Map();

export function withSearchCache(signature, load) {
  const cacheKey = 'goit-pixabay-results:' + JSON.stringify(signature);
  try {
    const cached = JSON.parse(sessionStorage.getItem(cacheKey));
    if (cached?.expires > Date.now()) {
      return Promise.resolve(cached.data);
    }
    sessionStorage.removeItem(cacheKey);
  } catch {
    // A blocked or corrupt cache must not prevent searching.
  }

  if (pending.has(cacheKey)) return pending.get(cacheKey);
  const request = load()
    .then(data => {
      try {
        sessionStorage.setItem(
          cacheKey,
          JSON.stringify({ data, expires: Date.now() + ttl })
        );
      } catch {
        // Ignore storage quota errors; the current page still gets results.
      }
      return data;
    })
    .finally(() => pending.delete(cacheKey));
  pending.set(cacheKey, request);
  return request;
}
