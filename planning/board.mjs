import { openLease, renewLease } from "./lease.mjs";
import { matches } from "./complete.mjs";

export function board() {
  let sequence = 0;
  const active = new Map();
  return {
    claim(key) {
      const next = active.has(key) ? renewLease(active.get(key), ++sequence) : openLease(++sequence);
      active.set(key, next);
      return { ...next };
    },
    finish(key, ticket) {
      if (!active.has(key) || !matches(active.get(key), ticket)) return false;
      return active.delete(key);
    },
    pending(key) { return active.has(key); }
  };
}
