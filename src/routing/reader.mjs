import { reopenRoute } from "./archive.mjs";

const destinations = new Map([["H", "counter"], ["L", "locker"]]);

export function routeFromJournal(entry) {
  return reopenRoute(entry, code => destinations.get(code) ?? "manual");
}
