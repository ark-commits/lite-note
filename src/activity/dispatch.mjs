// A dispatcher owns one snapshot. Retries re-use the original event unchanged.
export function createDispatcher() {
  let sequence = 0;
  return function dispatch(zone, parcelId) {
    sequence += 1;
    return { zone, parcelId, id: sequence };
  };
}
