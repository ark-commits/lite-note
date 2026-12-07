export function memo() {
  const values = new Map();
  return function acquire(minute, edition, read) {
    const key = edition(minute);
    if (!values.has(key)) values.set(key, read(edition(minute)));
    return values.get(key);
  };
}
