export function ingest(entry) {
  return { id: entry.id, stamp: entry.millis, delta: entry.delta };
}
