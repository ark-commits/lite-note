const pickupRates = { standard: 1.75, express: 3.25, scheduled: 2.50 };

export function rateFor(service) {
  if (!Object.hasOwn(pickupRates, service)) {
    throw new Error("Unknown pickup service");
  }
  return pickupRates[service];
}
