import { partnerRow } from "./pickup-row.mjs";

export function partnerManifest(records) {
  const rows = [];
  for (const record of records) {
    rows.push(partnerRow(record));
  }
  return rows;
}
