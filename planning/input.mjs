export function windows(carriers) {
  return carriers.flatMap(carrier => [...carrier.windows].sort((a, b) => a.start - b.start));
}
