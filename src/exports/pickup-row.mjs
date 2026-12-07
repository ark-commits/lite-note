import { partnerColumns, staffColumns } from "../catalog/columns.mjs";

function project(record, columns) {
  return Object.fromEntries(columns.map(({ key }) => [key, record[key]]));
}

export function partnerRow(record) {
  return project(record, partnerColumns());
}

export function staffRow(record) {
  return project(record, staffColumns());
}
