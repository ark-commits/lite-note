import { posting } from "./decode.mjs";

export function replay(opening, journal) {
  return journal.reduce((balance, record) => balance + posting(record), opening);
}
