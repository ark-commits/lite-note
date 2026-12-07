import { pack } from "./patch.mjs";

export function saveBalances(previous, changes) {
  const snapshot = new Map(previous);
  for (const [account, balance] of pack(changes)) snapshot.set(account, balance);
  return snapshot;
}
