import { reopenRoute } from "./archive.mjs";

const destinations = new Map([["L", "locker"], ["H", "home"]]);

export function routeFromJournal(entry) {
  return reopenRoute(entry, code => destinations.get(code) ?? "manual");
}
