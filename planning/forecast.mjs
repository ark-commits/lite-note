import { descriptor, slots } from "./limits.mjs";
import { pool } from "./pool.mjs";

export function forecast() {
  const receive = pool(slots);
  return (zone, day) => receive(descriptor(zone, day));
}
