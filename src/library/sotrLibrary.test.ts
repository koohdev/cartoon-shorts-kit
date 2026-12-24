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

test("sotrShot10Library.json registers all 6 standalone Shot 10 assets with metadata", () => {
  const shot10Items = sotrPropRegistry.getByShot("shot10");
  assert.equal(shot10Items.length, 6);
  const expectedIds = [
    "sotr_haymitch_d12_home",
    "sotr_patched_quilt_bed",
    "sotr_laced_leather_boots",
    "sotr_chipped_washbasin",
    "sotr_miner_lunchbox_npc",
    "sotr_dried_herbs_sunbeam",
  ];
  for (const id of expectedIds) {
    const item = sotrPropRegistry.getById(id);
    assert.ok(item, `Missing Shot 10 library asset: ${id}`);
    assert.ok(item.modulePath, `Missing modulePath for ${id}`);
    assert.equal(typeof item.defaultScale, "number");
    assert.ok(item.tags.length >= 4);
  }
});

test("sotrShot11Library.json registers all 8 standalone Shot 11 assets with metadata", () => {
  const shot11Items = sotrPropRegistry.getByShot("shot11");
  assert.equal(shot11Items.length, 8);
  const expectedIds = [
    "sotr_ma_abernathy",
    "sotr_sid_abernathy",
    "sotr_birthday_biscuit",
    "sotr_brick_hearth_pot",
    "sotr_scarred_oak_table_mugs",
    "sotr_seam_window_laundry",
    "sotr_hearth_steam_sparks_fx",
    "sotr_wooden_ladle",
  ];
  for (const id of expectedIds) {
    const item = sotrPropRegistry.getById(id);
    assert.ok(item, `Missing Shot 11 library asset: ${id}`);
    assert.ok(item.modulePath, `Missing modulePath for ${id}`);
    assert.equal(typeof item.defaultScale, "number");
    assert.ok(item.tags.length >= 4);
  }
});

test("sotrShot12Library.json registers all 7 standalone Shot 12 assets with metadata", () => {
  const shot12Items = sotrPropRegistry.getByShot("shot12");
  assert.equal(shot12Items.length, 7);
  const expectedIds = [
    "sotr_soot_miner_rescuer",
    "sotr_injured_coal_miner",
    "sotr_miner_helmet_lamp",
    "sotr_timber_mine_portal",
    "sotr_rusted_mine_wheel",
    "sotr_iron_warning_bell",
    "sotr_mine_fire_splinters_fx",
  ];
  for (const id of expectedIds) {
    const item = sotrPropRegistry.getById(id);
    assert.ok(item, `Missing Shot 12 library asset: ${id}`);
    assert.ok(item.modulePath, `Missing modulePath for ${id}`);
    assert.equal(typeof item.defaultScale, "number");
    assert.ok(item.tags.length >= 4);
  }
});

test("sotrShot16Library.json registers all 8 standalone Shot 16 assets with metadata", () => {
  const shot16Items = sotrPropRegistry.getByShot("shot16");
  assert.equal(shot16Items.length, 8);
  for (const id of [
    "sotr_lenore_dove",
    "sotr_covey_cousin_guitar",
    "sotr_red_accordion",
    "sotr_acoustic_guitar",
    "sotr_covey_ribbons",
    "sotr_porch_rocking_chair",
    "sotr_porch_lantern",
    "sotr_covey_wildflowers",
  ]) {
    const item = sotrPropRegistry.getById(id);
    assert.ok(item, `Missing Shot 16 library asset: ${id}`);
    assert.ok(item.modulePath, `Missing modulePath for ${id}`);
    assert.equal(typeof item.defaultScale, "number");
    assert.ok(item.tags.length >= 4);
  }
});

test("sotrShot17Library.json registers all 5 Shot 17 assets (including reused Lenore Dove)", () => {
  const shot17Items = sotrPropRegistry.getByShot("shot17");
  assert.equal(shot17Items.length, 5);
  for (const id of [
    "sotr_lenore_dove",
    "sotr_gumdrop_paper_bag",
    "sotr_haymitch_lenore_handoff",
    "sotr_seam_street_houses",
    "sotr_reaping_dust_fx",
  ]) {
    const item = sotrPropRegistry.getById(id);
    assert.ok(item, `Missing Shot 17 library asset: ${id}`);
    assert.ok(item.modulePath, `Missing modulePath for ${id}`);
    assert.equal(typeof item.defaultScale, "number");
    assert.ok(item.tags.length >= 4);
  }
});

test("sotrShot18-20 libraries register standalone assets with metadata", () => {
  assert.equal(sotrPropRegistry.getByShot("shot18").length, 4);
  assert.equal(sotrPropRegistry.getByShot("shot19").length, 3);
  assert.equal(sotrPropRegistry.getByShot("shot20").length, 3);
  for (const id of [
    "sotr_drusilla_sickle",
    "sotr_vintage_broadcast_cam",
    "sotr_vintage_chrome_mic",
    "sotr_reaping_lectern",
    "sotr_louella_mccoy",
    "sotr_maysilee_donner",
    "sotr_merrilee_donner",
    "sotr_wyatt_callow",
    "sotr_woodbine_chance",
    "sotr_hemp_rope_barrier",
  ]) {
    const item = sotrPropRegistry.getById(id);
    assert.ok(item, `Missing library asset: ${id}`);
    assert.ok(item.modulePath, `Missing modulePath for ${id}`);
    assert.ok(item.tags.length >= 4);
  }
});

