import { partnerRow } from "./pickup-row.mjs";

export function partnerManifest(records) {
  return records.map(record => partnerRow(record));
}
