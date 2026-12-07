import { pieces } from "./quantity.mjs";

export function intake(journal) {
  let committed = 0;
  const manual = [];
  for (const record of journal) {
    const count = pieces(record);
    if (count === null) manual.push(record);
    else committed += count;
  }
  return { committed, manual };
}
