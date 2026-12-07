export function countActivity(events) {
  const seen = new Set();
  const counts = new Map();
  for (const event of events) {
    const key = JSON.stringify([event.zone, event.id]);
    if (seen.has(key)) continue;
    seen.add(key);
    counts.set(event.zone, (counts.get(event.zone) ?? 0) + 1);
  }
  return Object.fromEntries(counts);
}
