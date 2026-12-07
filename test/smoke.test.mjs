import { test } from "node:test";
import assert from "node:assert/strict";
import { replay } from "../ledger/journal.mjs";
import { intake } from "../planning/reserve.mjs";

test("ordinary journals retain their amounts", () => {
  assert.equal(replay(10, [{ k: "sale", value: 2 }]), 12);
  assert.equal(intake([{ unit: "case", size: 2 }]).committed, 24);
});
