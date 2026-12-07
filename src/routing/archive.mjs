// Snapshots are immutable journal entries and may be replayed after an upgrade.
export function appendRoute(parcelId, code) {
  return JSON.stringify([parcelId, code]);
}

export function reopenRoute(entry, classify) {
  const [parcelId, code] = JSON.parse(entry);
  return { parcelId, destination: classify(code) };
}
