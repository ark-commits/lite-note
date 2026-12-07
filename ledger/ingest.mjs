export function ingest(entry) {
  return { id: entry.id, stamp: Math.floor(entry.millis / 1000) * 1000, delta: entry.delta };
}
