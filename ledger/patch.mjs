export function pack(changes) {
  return Array.from(changes.entries()).filter(([, value]) => value !== 0);
}
