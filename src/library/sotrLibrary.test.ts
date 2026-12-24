import test from "node:test";
import assert from "node:assert/strict";
import { sotrPropRegistry } from "./sotrPropRegistry";

test("sotrLibrary.json registers props, mutts, characters, and reused assets for Shots 1-6", () => {
  const all = sotrPropRegistry.getAll();
  assert.ok(all.length >= 34);

  const counts = sotrPropRegistry.getCountsByShot();
  assert.ok(counts.shot1 >= 4);
  assert.ok(counts.shot2 >= 8);
  assert.ok(counts.shot3 >= 6);
  assert.ok(counts.shot4 >= 6);
  assert.ok(counts.shot5 >= 5);
  assert.ok(counts.shot6 >= 6);

  const flint = sotrPropRegistry.getById("sotr_brass_flint_striker");
  assert.ok(flint);
  assert.deepEqual(flint.shots, ["shot2", "shot3"]);

  const squirrel = sotrPropRegistry.getById("sotr_golden_squirrel_mutt");
  assert.ok(squirrel);
  assert.equal(squirrel.category, "creature");

  const reused = sotrPropRegistry.getReusedItems();
  assert.ok(reused.length >= 8);

  const searchHits = sotrPropRegistry.filter({ query: "flint" });
  assert.equal(searchHits.length, 1);
  assert.equal(searchHits[0].id, "sotr_brass_flint_striker");
});
