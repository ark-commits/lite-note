// A dispatcher owns one snapshot. Retries re-use the original event unchanged.
export function createDispatcher() {
  const sequenceByZone = new Map();
  return function dispatch(zone, parcelId) {
    const sequence = (sequenceByZone.get(zone) ?? 0) + 1;
    sequenceByZone.set(zone, sequence);
    return { zone, parcelId, id: sequence };
  };
}
