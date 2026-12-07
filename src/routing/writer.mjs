import { appendRoute } from "./archive.mjs";

const codes = new Map([["hold_at_counter", "H"], ["locker", "L"]]);

export function recordRoute(parcelId, mode) {
  if (!codes.has(mode)) throw new Error("Unknown routing mode");
  return appendRoute(parcelId, codes.get(mode));
}
