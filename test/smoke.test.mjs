import { test } from "node:test";
import assert from "node:assert/strict";
import { createDispatcher } from "../src/activity/dispatch.mjs";
import { countActivity } from "../src/activity/counts.mjs";
import { partnerManifest } from "../src/exports/partner-manifest.mjs";

test("a replayed event counts once", () => {
  const dispatch = createDispatcher();
  const event = dispatch("north", "demo-1");
  assert.deepEqual(countActivity([event, event]), { north: 1 });
});

test("an empty partner manifest contains no rows", () => {
  assert.deepEqual(partnerManifest([]), []);
});
