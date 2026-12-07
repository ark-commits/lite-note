import { reopenRoute } from "./archive.mjs";

const destinations = new Map([["L", "locker"]]);

export function routeFromJournal(entry) {
  return reopenRoute(entry, code => destinations.get(code) ?? "manual");
}
