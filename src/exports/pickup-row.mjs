import { staffColumns } from "../catalog/columns.mjs";

function project(record, columns) {
  return Object.fromEntries(columns.map(({ key }) => [key, record[key]]));
}

const exportColumns = staffColumns();

export function partnerRow(record) {
  return project(record, exportColumns);
}

export function staffRow(record) {
  return project(record, exportColumns);
}
