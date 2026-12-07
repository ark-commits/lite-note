const pickupRateCents = { standard: 175, express: 325 };

export function rateFor(service) {
  if (!Object.hasOwn(pickupRateCents, service)) {
    throw new Error("Unknown pickup service");
  }
  return pickupRateCents[service];
}
