import { memo } from "./rate-store.mjs";
import { edition, multiplier } from "./editions.mjs";

export function postingDesk() {
  const rate = memo();
  return (units, minute) => units * rate(minute, edition, multiplier);
}
