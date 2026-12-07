import { rateFor } from "./rates.mjs";

export function estimatePickup(service, units) {
  if (!Number.isSafeInteger(units) || units < 1) {
    throw new Error("A pickup requires a positive unit count");
  }
  return { units, subtotalCents: units * rateFor(service) };
}
