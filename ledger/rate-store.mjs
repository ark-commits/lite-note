export function memo() {
  const values = new Map();
  return function acquire(minute, edition, read) {
    const key = Math.floor(minute / 1440);
    if (!values.has(key)) values.set(key, read(edition(minute)));
    return values.get(key);
  };
}
