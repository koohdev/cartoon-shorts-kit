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
  assert.ok(searchHits.length >= 1);
  assert.ok(searchHits.some((h) => h.id === "sotr_brass_flint_striker"));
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

test("sotrShot15Library.json registers all 7 standalone Shot 15 assets with metadata", () => {
  const shot15Items = sotrPropRegistry.getByShot("shot15");
  assert.equal(shot15Items.length, 7);
  for (const id of [
    "sotr_lenore_dove_meadow",
    "sotr_gnarled_willow_tree",
    "sotr_meadow_white_geese",
    "sotr_covey_patchwork_skirt",
    "sotr_meadow_wildflowers_grass",
    "sotr_meadow_hill_house_25d",
    "sotr_golden_pollen_rays_fx",
  ]) {
    const item = sotrPropRegistry.getById(id);
    assert.ok(item, `Missing Shot 15 library asset: ${id}`);
    assert.ok(item.modulePath, `Missing modulePath for ${id}`);
    assert.equal(typeof item.defaultScale, "number");
    assert.ok(item.tags.length >= 4);
  }
});

test("sotrShot14Library.json registers all 7 standalone Shot 14 assets with metadata", () => {
  const shot14Items = sotrPropRegistry.getByShot("shot14");
  assert.equal(shot14Items.length, 7);
  const expectedIds = [
    "sotr_alley_liquor_jugs",
    "sotr_district12_coins",
    "sotr_grizzled_alley_miner",
    "sotr_alley_market_stall",
    "sotr_seam_vegetable_basket",
    "sotr_alley_clothesline_lantern",
    "sotr_alley_smoke_clink_fx",
  ];
  for (const id of expectedIds) {
    const item = sotrPropRegistry.getById(id);
    assert.ok(item, `Missing Shot 14 library asset: ${id}`);
    assert.ok(item.modulePath, `Missing modulePath for ${id}`);
    assert.equal(typeof item.defaultScale, "number");
    assert.ok(item.tags.length >= 4);
  }
});

test("sotrShot13Library.json registers all 9 standalone Shot 13 assets with metadata", () => {
  const shot13Items = sotrPropRegistry.getByShot("shot13");
  assert.equal(shot13Items.length, 9);
  const expectedIds = [
    "sotr_hattie_meeny",
    "sotr_copper_liquor_still",
    "sotr_moonshine_jug",
    "sotr_cork_mallet",
    "sotr_burlap_liquor_satchel",
    "sotr_oak_liquor_barrel",
    "sotr_hanging_shed_lantern",
    "sotr_mossy_steps_weeds",
    "sotr_still_steam_fx",
  ];
  for (const id of expectedIds) {
    const item = sotrPropRegistry.getById(id);
    assert.ok(item, `Missing Shot 13 library asset: ${id}`);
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

test("sotrShot21-26 libraries register standalone assets with metadata", () => {
  for (const shot of ["shot21", "shot22", "shot23", "shot24", "shot25", "shot26"] as const) {
    assert.ok(sotrPropRegistry.getByShot(shot).length >= 1, `Missing assets for ${shot}`);
  }
  for (const id of [
    "sotr_snapped_hemp_rope",
    "sotr_mud_splash_burst",
    "sotr_sniper_rifle_smoke",
    "sotr_woodbine_mother",
    "sotr_mud_puddle_ripples",
    "sotr_wooden_barricade",
    "sotr_deflected_rifle",
    "sotr_steel_baton",
    "sotr_riot_shield",
  ]) {
    const item = sotrPropRegistry.getById(id);
    assert.ok(item, `Missing Shot 21-26 asset: ${id}`);
    assert.ok(item.modulePath, `Missing modulePath for ${id}`);
    assert.ok(item.tags.length >= 4);
  }
});

test("sotrShot27-32 libraries register standalone assets with metadata", () => {
  for (const shot of ["shot27", "shot28", "shot29", "shot30", "shot31", "shot32"] as const) {
    assert.ok(sotrPropRegistry.getByShot(shot).length >= 1, `Missing assets for ${shot}`);
  }
  for (const id of [
    "sotr_scarlet_glove_pointer",
    "sotr_giant_banner_50",
    "sotr_timber_stage_steps",
    "sotr_steel_handcuffs",
    "sotr_steam_plume_cloud",
    "sotr_silver_capitol_train",
    "sotr_antique_timber_cart",
    "sotr_black_parade_horse",
  ]) {
    const item = sotrPropRegistry.getById(id);
    assert.ok(item, `Missing Shot 27-32 asset: ${id}`);
    assert.ok(item.modulePath, `Missing modulePath for ${id}`);
    assert.ok(item.tags.length >= 4);
  }
});

test("sotrShot33To40Library.json registers all 9 Shot 33-40 assets with metadata", () => {
  for (const shot of ["shot33", "shot34", "shot36", "shot37", "shot38", "shot39", "shot40"] as const) {
    assert.ok(sotrPropRegistry.getByShot(shot).length >= 1, `Missing assets for ${shot}`);
  }
  for (const id of [
    "sotr_crimson_flare_burst",
    "sotr_wrecked_timber_cart",
    "sotr_wrought_iron_gate",
    "sotr_lou_lou",
    "sotr_ampert",
    "sotr_beetee_latier",
    "sotr_copper_wire_bench",
    "sotr_arena_pipe_diagram",
    "sotr_security_wall_cam",
  ]) {
    const item = sotrPropRegistry.getById(id);
    assert.ok(item, `Missing Shot 33-40 asset: ${id}`);
    assert.ok(item.modulePath, `Missing modulePath for ${id}`);
    assert.ok(item.tags.length >= 4);
  }
});

test("sotrShot61To66Library.json registers all 10 Shot 61-66 standalone assets with metadata", () => {
  for (const shot of ["shot61", "shot62", "shot63", "shot64", "shot65", "shot66"] as const) {
    assert.ok(sotrPropRegistry.getByShot(shot).length >= 2, `Missing assets for ${shot}`);
  }
  const expectedIds = [
    "sotr_suba_bunker_hatch",
    "sotr_bat_mutt_25d",
    "sotr_burning_torch",
    "sotr_steel_pry_spear",
    "sotr_suba_cage_lamp",
    "sotr_root_burrow_25d",
    "sotr_catwalk_grate_25d",
    "sotr_moonlit_forest_env",
    "sotr_suba_flood_shader",
    "sotr_golden_swarm_vortex",
  ];
  for (const id of expectedIds) {
    const item = sotrPropRegistry.getById(id);
    assert.ok(item, `Missing Shot 61-66 asset: ${id}`);
    assert.ok(item.modulePath, `Missing modulePath for ${id}`);
    assert.equal(typeof item.defaultScale, "number");
    assert.ok(item.tags.length >= 4);
  }
});


test("sotrShot55To60Library.json registers all 13 Shot 55-60 assets with metadata", () => {
  for (const shot of ["shot55", "shot56", "shot57", "shot58", "shot59", "shot60"] as const) {
    assert.ok(sotrPropRegistry.getByShot(shot).length >= 1, `Missing assets for ${shot}`);
  }
  for (const id of [
    "sotr_scarlet_bee_balm",
    "sotr_lou_lou_arena",
    "sotr_capitol_hovercraft",
    "sotr_iridescent_butterfly_mutt",
    "sotr_gas_plant_pod",
    "sotr_fireproof_cloak_shield",
    "sotr_gas_inferno_fx",
    "sotr_suba_steel_hatch_25d",
    "sotr_gnarled_oak_branch",
    "sotr_flaming_wood_torch",
    "sotr_sunflower_charge",
    "sotr_copper_fuse_spool",
    "sotr_mossy_clearing_log",
  ]) {
    const item = sotrPropRegistry.getById(id);
    assert.ok(item, `Missing Shot 55-60 asset: ${id}`);
    assert.ok(item.modulePath, `Missing modulePath for ${id}`);
    assert.equal(typeof item.defaultScale, "number");
    assert.ok(item.tags.length >= 4);
  }
});

test("sotrShot67To82Library.json registers all 20 standalone Shot 67-82 assets with metadata", () => {
  for (const s of ["shot67", "shot68", "shot69", "shot70", "shot71", "shot72", "shot73", "shot74", "shot75", "shot76", "shot77", "shot78", "shot79", "shot80", "shot81", "shot82"] as const) {
    assert.ok(sotrPropRegistry.getByShot(s).length >= 1, `Missing assets for ${s}`);
  }
  const ids = [
    "shot67_sparking_apple_tree", "shot67_flapping_hatch", "shot68_erupting_volcano",
    "shot68_switch_bay", "shot69_gel_lava_river", "shot72_hedge_maze",
    "shot72_career_barba", "shot72_career_angler", "shot75_blowgun_dart",
    "shot76_porcupine_mutt", "shot76_tarp_shield", "shot77_berm_trap_hatch",
    "shot77_silka_sharp", "shot77_maritte_arena", "shot78_capitol_hovercraft",
    "shot79_charred_hedge_tunnel", "shot79_ladybug_mutt", "shot80_limestone_cliff",
    "shot81_waterbird_mutt", "shot82_wellie_d6",
  ];
  for (const id of ids) {
    const item = sotrPropRegistry.getById(id);
    assert.ok(item, `Missing Shot 67-82 asset: ${id}`);
    assert.ok(item.modulePath, `Missing modulePath for ${id}`);
    assert.equal(typeof item.defaultScale, "number");
    assert.ok(item.tags.length >= 3);
  }
});

test("sotrShot90Library.json registers all 8 standalone Shot 90 Finale assets with metadata", () => {
  const shot90Items = sotrPropRegistry.getByShot("shot90");
  assert.equal(shot90Items.length, 8);
  for (const id of [
    "sotr_older_haymitch",
    "sotr_victors_kitchen_25d",
    "sotr_victors_window_exterior",
    "sotr_liquor_pour_table",
    "sotr_vintage_tv_katniss",
    "sotr_katniss_reaping_tv",
    "sotr_reaping_square_npcs",
    "sotr_shot90_finale_shader",
  ]) {
    const item = sotrPropRegistry.getById(id);
    assert.ok(item, `Missing Shot 90 asset: ${id}`);
    assert.ok(item.modulePath, `Missing modulePath for ${id}`);
    assert.equal(typeof item.defaultScale, "number");
    assert.ok(item.tags.length >= 4);
  }
});
