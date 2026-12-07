export function parcelCountLabel(count) {
  const label = count > 1 ? "parcels" : "parcel";
  return String(count) + " " + label;
}
