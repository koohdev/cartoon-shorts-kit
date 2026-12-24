import test from "node:test";
import assert from "node:assert/strict";
import {
  CAMP_LANDMARKS,
  CAMP_MOODS,
  DEFAULT_CAMP_SETTINGS,
  DEFAULT_CITADEL_SETTINGS,
  DEFAULT_DOOM_SETTINGS,
  DEFAULT_KATNISS_SETTINGS,
  DEFAULT_SEA_SETTINGS,
  clampNumber,
  getNextKatnissAct,
  resolveInitialViewFromSearch,
  sanitizeCampSettings,
  sanitizeCitadelSettings,
  sanitizeDoomSettings,
  sanitizeKatnissSettings,
  sanitizeSeaSettings,
  sanitizeStudioState,
} from "./studioState";
import {
  ROOM_SCRAMBLE_CYCLE_TICKS,
  ROOM_TRIBUTE_ORDER,
  TRIBUTE_ROOM_CHOREO,
  computeRoomChoreoStep,
} from "../characters/clock/roomChoreography";

test("clampNumber bounds values and handles non-finite inputs", () => {
  assert.equal(clampNumber(2.4, 0, 1.5), 1.5);
  assert.equal(clampNumber(-5, 0.4, 1.6), 0.4);
  assert.equal(clampNumber(Number.NaN, 0.4, 1.6), 0.4);
  assert.equal(clampNumber(1.1, 0.4, 1.6), 1.1);
});

test("sanitizeCitadelSettings validates timeline modes, Kang & Silver Surfer variants, and sliders", () => {
  const sanitized = sanitizeCitadelSettings({
    timelineMode: "shattered",
    kangVariant: "visor",
    showSurfer: false,
    surferVariant: "cosmic",
    pose: "stargaze",
    animAction: "gesture",
    glowIntensity: 9.0,
    playing: false,
  });

  assert.equal(sanitized.timelineMode, "shattered");
  assert.equal(sanitized.kangVariant, "visor");
  assert.equal(sanitized.showSurfer, false);
  assert.equal(sanitized.surferVariant, "cosmic");
  assert.equal(sanitized.pose, "stargaze");
  assert.equal(sanitized.animAction, "gesture");
  assert.equal(sanitized.glowIntensity, 1.6);
  assert.equal(sanitized.playing, false);

  const fallback = sanitizeCitadelSettings({
    timelineMode: "multiverse" as never,
    kangVariant: "immortus" as never,
    surferVariant: "chrome-gold" as never,
    animAction: "dance" as never,
  });
  assert.equal(fallback.timelineMode, DEFAULT_CITADEL_SETTINGS.timelineMode);
  assert.equal(fallback.kangVariant, DEFAULT_CITADEL_SETTINGS.kangVariant);
  assert.equal(fallback.showSurfer, true);
  assert.equal(fallback.surferVariant, DEFAULT_CITADEL_SETTINGS.surferVariant);
  assert.equal(fallback.animAction, DEFAULT_CITADEL_SETTINGS.animAction);
  assert.ok(CAMP_LANDMARKS.citadel_desk.title.includes("Desk"));
  assert.ok(CAMP_LANDMARKS.citadel_kang.title.includes("He Who Remains"));
  assert.ok(CAMP_LANDMARKS.citadel_surfer.title.includes("Silver Surfer"));
});

test("sanitizeCampSettings enforces valid enums, ranges, Silver Surfer, and muted initial audio", () => {
  const sanitized = sanitizeCampSettings({
    mood: "aurora",
    pose: "stargaze",
    animAction: "flap",
    castLayout: "duo",
    leftCharacter: "beast",
    rightCharacter: "surfer",
    soloCharacter: "nightcrawler",
    variants: {
      doom: "masked",
      magneto: "unhelmeted",
      beast: "young",
      nightcrawler: "young",
      kang: "conqueror",
      surfer: "black",
    },
    fireMode: "realistic",
    fireIntensity: 99,
    snowIntensity: -1,
    playing: false,
    audioEnabled: true,
  });

  assert.equal(sanitized.mood, "aurora");
  assert.equal(sanitized.pose, "stargaze");
  assert.equal(sanitized.animAction, "flap");
  assert.equal(sanitized.castLayout, "duo");
  assert.equal(sanitized.leftCharacter, "beast");
  assert.equal(sanitized.rightCharacter, "surfer");
  assert.equal(sanitized.soloCharacter, "nightcrawler");
  assert.equal(sanitized.variants.doom, "masked");
  assert.equal(sanitized.variants.magneto, "unhelmeted");
  assert.equal(sanitized.variants.beast, "young");
  assert.equal(sanitized.variants.nightcrawler, "young");
  assert.equal(sanitized.variants.kang, "conqueror");
  assert.equal(sanitized.variants.surfer, "black");
  assert.equal(sanitized.fireMode, "realistic");
  assert.equal(sanitized.fireIntensity, 1.6);
  assert.equal(sanitized.snowIntensity, 0);
  assert.equal(sanitized.playing, false);
  assert.equal(sanitized.audioEnabled, false);
});

test("sanitizeCampSettings falls back cleanly on invalid inputs", () => {
  const sanitized = sanitizeCampSettings({
    mood: "invalid" as never,
    pose: "jump" as never,
    animAction: "backflip" as never,
    castLayout: "everyone" as never,
    leftCharacter: "wolverine" as never,
    rightCharacter: "cyclops" as never,
    soloCharacter: "storm" as never,
    variants: {
      doom: "helmet" as never,
      magneto: "gold" as never,
      beast: "furry" as never,
      nightcrawler: "blue" as never,
      kang: "prime" as never,
      surfer: "bronze" as never,
    },
    fireMode: "voxel" as never,
  });

  assert.equal(sanitized.mood, DEFAULT_CAMP_SETTINGS.mood);
  assert.equal(sanitized.pose, DEFAULT_CAMP_SETTINGS.pose);
  assert.equal(sanitized.animAction, DEFAULT_CAMP_SETTINGS.animAction);
  assert.equal(sanitized.castLayout, DEFAULT_CAMP_SETTINGS.castLayout);
  assert.equal(sanitized.leftCharacter, DEFAULT_CAMP_SETTINGS.leftCharacter);
  assert.equal(sanitized.rightCharacter, DEFAULT_CAMP_SETTINGS.rightCharacter);
  assert.equal(sanitized.soloCharacter, DEFAULT_CAMP_SETTINGS.soloCharacter);
  assert.deepEqual(sanitized.variants, DEFAULT_CAMP_SETTINGS.variants);
  assert.equal(sanitized.fireMode, DEFAULT_CAMP_SETTINGS.fireMode);
});

test("sanitizeDoomSettings validates mask modes and clamps sliders", () => {
  const sanitized = sanitizeDoomSettings({
    maskMode: "unmasked",
    fireMode: "vector",
    fireIntensity: 0.1,
    glowIntensity: 4.0,
    showBrokenOverlay: false,
    playing: false,
  });

  assert.equal(sanitized.maskMode, "unmasked");
  assert.equal(sanitized.fireMode, "vector");
  assert.equal(sanitized.fireIntensity, 0.4);
  assert.equal(sanitized.glowIntensity, 1.6);
  assert.equal(sanitized.showBrokenOverlay, false);
  assert.equal(sanitized.playing, false);

  const fallback = sanitizeDoomSettings(null);
  assert.deepEqual(fallback, DEFAULT_DOOM_SETTINGS);
});

test("sanitizeSeaSettings validates HDRI presets, surfer variants, and wave chop", () => {
  const sanitized = sanitizeSeaSettings({
    hdriPreset: "golden-hour",
    surferVariant: "cosmic",
    pose: "warm",
    animAction: "walk",
    waveIntensity: 5.0,
    playing: false,
  });

  assert.equal(sanitized.hdriPreset, "golden-hour");
  assert.equal(sanitized.surferVariant, "cosmic");
  assert.equal(sanitized.pose, "warm");
  assert.equal(sanitized.animAction, "walk");
  assert.equal(sanitized.waveIntensity, 1.6);
  assert.equal(sanitized.playing, false);

  const fallback = sanitizeSeaSettings({
    hdriPreset: "volcano" as never,
    surferVariant: "gold" as never,
    waveIntensity: -2,
  });
  assert.equal(fallback.hdriPreset, DEFAULT_SEA_SETTINGS.hdriPreset);
  assert.equal(fallback.surferVariant, DEFAULT_SEA_SETTINGS.surferVariant);
  assert.equal(fallback.waveIntensity, 0.3);
  assert.ok(CAMP_LANDMARKS.sea_hdri.title.includes("HDRI"));
  assert.ok(CAMP_LANDMARKS.sea_waves.title.includes("Cartoon"));
});

test("sanitizeStudioState and URL search view resolver switch all 4 views, silhouettes, and film grain", () => {
  const state = sanitizeStudioState({
    activeView: "sea",
    silhouetteMode: false,
    grainEnabled: false,
    grainIntensity: 1.8,
    sea: { hdriPreset: "coastal-breeze", surferVariant: "black" },
    citadel: { timelineMode: "branching", kangVariant: "conqueror" },
    camp: { mood: "dusk" },
    doom: { maskMode: "masked" },
  });

  assert.equal(state.activeView, "sea");
  assert.equal(state.silhouetteMode, false);
  assert.equal(state.grainEnabled, false);
  assert.equal(state.grainIntensity, 1);
  assert.equal(state.sea.hdriPreset, "coastal-breeze");
  assert.equal(state.sea.surferVariant, "black");
  assert.equal(state.citadel.timelineMode, "branching");
  assert.equal(state.citadel.kangVariant, "conqueror");
  assert.equal(state.camp.mood, "dusk");
  assert.equal(state.doom.maskMode, "masked");

  assert.equal(resolveInitialViewFromSearch("?view=sea", "citadel"), "sea");
  assert.equal(resolveInitialViewFromSearch("?view=surfer", "citadel"), "sea");
  assert.equal(resolveInitialViewFromSearch("?view=citadel", "camp"), "citadel");
  assert.equal(resolveInitialViewFromSearch("?view=kang", "camp"), "citadel");
  assert.equal(resolveInitialViewFromSearch("?view=doomstadt", "citadel"), "doomstadt");
  assert.equal(resolveInitialViewFromSearch("?view=camp", "citadel"), "camp");
  assert.equal(resolveInitialViewFromSearch("", "sea"), "sea");
  assert.ok(CAMP_MOODS.aurora.auroraOpacity > 0);
  assert.equal(CAMP_MOODS.midnight.auroraOpacity, 0);
});

test("Winter Camp defines 10 extra inspectable objects and sanitizes enabledObjects", () => {
  const expectedIds = [
    "camp_signpost",
    "camp_snowshoes",
    "camp_rack",
    "camp_snowman",
    "camp_sled",
    "camp_ice_chest",
    "camp_chopping_axe",
    "camp_log_bench",
    "camp_cooking_kit",
    "camp_telescope",
  ] as const;

  assert.equal(Object.keys(DEFAULT_CAMP_SETTINGS.enabledObjects).length, 10);
  expectedIds.forEach((id) => {
    assert.equal(DEFAULT_CAMP_SETTINGS.enabledObjects[id], true);
    assert.ok(CAMP_LANDMARKS[id].title.length > 0);
    assert.ok(CAMP_LANDMARKS[id].summary.length > 10);
  });

  const sanitized = sanitizeCampSettings({
    enabledObjects: {
      camp_signpost: false,
      camp_telescope: false,
      camp_sled: "yes" as never,
    } as never,
  });
  assert.equal(sanitized.enabledObjects.camp_signpost, false);
  assert.equal(sanitized.enabledObjects.camp_telescope, false);
  assert.equal(sanitized.enabledObjects.camp_sled, true);
  assert.equal(sanitized.enabledObjects.camp_snowman, true);
});

test("Afternoon HDRI camp moods, background layers, and heldProp sanitize cleanly", () => {
  assert.equal(CAMP_MOODS.afternoon.isDaylight, true);
  assert.equal(CAMP_MOODS.afternoon.hdriPreset, "alpine-afternoon");
  assert.equal(CAMP_MOODS.golden.hdriPreset, "golden-afternoon");
  assert.equal(CAMP_MOODS.midnight.isDaylight, false);

  const camp = sanitizeCampSettings({
    mood: "golden",
    animAction: "carry",
    heldProp: "firewood",
    backgroundLayers: { hdriSky: false, clouds: true, farPeaks: false, forest: true },
  });
  assert.equal(camp.mood, "golden");
  assert.equal(camp.animAction, "carry");
  assert.equal(camp.heldProp, "firewood");
  assert.equal(camp.backgroundLayers.hdriSky, false);
  assert.equal(camp.backgroundLayers.farPeaks, false);

  const sea = sanitizeSeaSettings({
    animAction: "stroll",
    heldProp: "spyglass",
    backgroundLayers: { clouds: false, islands: true, sailboat: false, seagulls: true },
  });
  assert.equal(sea.animAction, "stroll");
  assert.equal(sea.heldProp, "spyglass");
  assert.equal(sea.backgroundLayers.clouds, false);
  assert.equal(sea.backgroundLayers.sailboat, false);
});

test("combat actions and weapon props sanitize cleanly across scenes", () => {
  const camp = sanitizeCampSettings({ animAction: "duel", heldProp: "katana" });
  assert.equal(camp.animAction, "duel");
  assert.equal(camp.heldProp, "katana");

  const citadel = sanitizeCitadelSettings({ animAction: "shoot", heldProp: "blaster" });
  assert.equal(citadel.animAction, "shoot");
  assert.equal(citadel.heldProp, "blaster");

  const sea = sanitizeSeaSettings({ animAction: "strike", heldProp: "hammer" });
  assert.equal(sea.animAction, "strike");
  assert.equal(sea.heldProp, "hammer");
});

test("The Clock arena state, 10 extra landmarks, and URL aliases sanitize cleanly", () => {
  const clockState = sanitizeStudioState({
    activeView: "clock",
    clock: {
      mood: "storm",
      cameraMode: "aerial",
      hazardMode: "fog",
      clockHour: 20,
      hazardIntensity: 4.0,
      mistIntensity: -1,
      castLayout: "squad",
      animAction: "duel",
      heldProp: "spear",
      backgroundLayers: { hdriSky: false, jungle: true, spokes: false, mist: true },
      enabledObjects: { clock_wire_coil: false, clock_beacon_flare: false } as never,
    },
  });

  assert.equal(clockState.activeView, "clock");
  assert.equal(clockState.clock.mood, "storm");
  assert.equal(clockState.clock.cameraMode, "aerial");
  assert.equal(clockState.clock.hazardMode, "fog");
  assert.equal(clockState.clock.clockHour, 12);
  assert.equal(clockState.clock.hazardIntensity, 1.6);
  assert.equal(clockState.clock.mistIntensity, 0);
  assert.equal(clockState.clock.castLayout, "squad");
  assert.equal(clockState.clock.animAction, "duel");
  assert.equal(clockState.clock.heldProp, "spear");
  assert.equal(clockState.clock.backgroundLayers.hdriSky, false);
  assert.equal(clockState.clock.backgroundLayers.spokes, false);
  assert.equal(clockState.clock.enabledObjects.clock_wire_coil, false);
  assert.equal(clockState.clock.enabledObjects.clock_beacon_flare, false);
  assert.equal(clockState.clock.enabledObjects.clock_weapon_rack, true);
  assert.equal(Object.keys(clockState.clock.enabledObjects).length, 10);
  assert.ok(CAMP_LANDMARKS.clock_cornucopia.title.includes("Cornucopia"));
  assert.equal(resolveInitialViewFromSearch("?view=clock", "sea"), "clock");
  assert.equal(resolveInitialViewFromSearch("?view=arena", "sea"), "clock");
  assert.equal(resolveInitialViewFromSearch("?view=cornucopia", "sea"), "clock");

  const tributePov = sanitizeStudioState({
    activeView: "clock",
    clock: { cameraMode: "tribute", mood: "afternoon" },
  });
  assert.equal(tributePov.clock.cameraMode, "tribute");
  assert.equal(tributePov.clock.mood, "afternoon");

  const interiorEmpty = sanitizeStudioState({
    activeView: "clock",
    clock: { cameraMode: "interior", castLayout: "none" },
    camp: { castLayout: "none" },
  });
  assert.equal(interiorEmpty.clock.cameraMode, "interior");
  assert.equal(interiorEmpty.clock.castLayout, "none");
  assert.equal(interiorEmpty.camp.castLayout, "none");

  const fullTributeCast = sanitizeStudioState({
    activeView: "clock",
    clock: {
      castLayout: "full",
      heldProp: "bow",
      enabledObjects: { clock_lightning_tree: false } as never,
    },
  });
  assert.equal(fullTributeCast.clock.castLayout, "full");
  assert.equal(fullTributeCast.clock.leftCharacter, "katniss");
  assert.equal(fullTributeCast.clock.rightCharacter, "finnick");
  assert.equal(fullTributeCast.clock.heldProp, "bow");
  assert.equal(fullTributeCast.clock.enabledObjects.clock_lightning_tree, false);
  assert.ok(CAMP_LANDMARKS.tribute_katniss.title.includes("Katniss"));
  assert.ok(CAMP_LANDMARKS.tribute_finnick.title.includes("Finnick"));
  assert.equal(fullTributeCast.clock.roomScramble, true);
});

test("Cornucopia Room Scramble assigns unique signature weapons, grab-first phases, distinct fight styles, and non-fighting tributes", () => {
  const specs = ROOM_TRIBUTE_ORDER.map((id) => TRIBUTE_ROOM_CHOREO[id]);
  assert.equal(specs.length, 11);

  // Every single tribute has a unique signature weapon and unique post-grab animation style
  const weaponSet = new Set(specs.map((s) => s.signatureWeapon));
  const styleSet = new Set(specs.map((s) => s.postStyle));
  assert.equal(weaponSet.size, 11);
  assert.equal(styleSet.size, 11);

  // Non-fighters (Beetee, Wiress, Mags) do not fight; 8 tributes fight with distinct styles
  const nonFighters = specs.filter((s) => !s.isFighter).map((s) => s.id).sort();
  assert.deepEqual(nonFighters, ["beetee", "mags", "wiress"]);

  specs.forEach((spec) => {
    // At tick 0, everyone starts empty-handed with their weapon still resting on the chamber floor
    const start = computeRoomChoreoStep(spec.id, 0);
    assert.equal(start.hasWeapon, false);
    assert.equal(start.weaponOnFloor, true);
    assert.equal(start.effectiveProp, "none");

    // During sprint, still empty-handed moving toward weapon
    const sprint = computeRoomChoreoStep(spec.id, spec.startDelay + 1);
    assert.equal(sprint.phase, "sprint");
    assert.equal(sprint.hasWeapon, false);
    assert.equal(sprint.effectiveProp, "none");

    // Once grabbing completes, weapon leaves the floor and snaps into hand
    const grabCompleteTick = spec.startDelay + spec.sprintTicks + 1;
    const grabbed = computeRoomChoreoStep(spec.id, grabCompleteTick);
    assert.equal(grabbed.phase, "grab");
    assert.equal(grabbed.hasWeapon, true);
    assert.equal(grabbed.weaponOnFloor, false);
    assert.equal(grabbed.effectiveProp, spec.signatureWeapon);

    // Inspect full cycle: non-fighters NEVER emit combat VFX; fighters DO after grabbing
    let sawCombatVfx = false;
    for (let t = 0; t < ROOM_SCRAMBLE_CYCLE_TICKS; t++) {
      const snap = computeRoomChoreoStep(spec.id, t);
      if (snap.frame.combatVfx !== "none") {
        assert.equal(snap.hasWeapon, true, `${spec.id} must grab weapon before fighting`);
        sawCombatVfx = true;
      }
    }
    assert.equal(sawCombatVfx, spec.isFighter);
  });
});

test("Katniss POV 5-act sequence sanitizes cleanly, cycles all 5 acts, and resolves URL aliases", () => {
  assert.equal(getNextKatnissAct("tube"), "countdown");
  assert.equal(getNextKatnissAct("countdown"), "swim");
  assert.equal(getNextKatnissAct("swim"), "bangle");
  assert.equal(getNextKatnissAct("bangle"), "bloodbath");
  assert.equal(getNextKatnissAct("bloodbath"), "tube");

  const valid = sanitizeKatnissSettings({
    act: "bangle",
    autoPlay: false,
    showCaptions: false,
    showLightningTree: false,
    mood: "storm",
    katnissVariant: "mockingjay",
    playing: false,
  });
  assert.equal(valid.act, "bangle");
  assert.equal(valid.autoPlay, false);
  assert.equal(valid.showCaptions, false);
  assert.equal(valid.showLightningTree, false);
  assert.equal(valid.mood, "storm");
  assert.equal(valid.katnissVariant, "mockingjay");
  assert.equal(valid.playing, false);

  const fallback = sanitizeKatnissSettings({
    act: "unknown" as never,
    mood: "desert" as never,
    katnissVariant: "capitol" as never,
  });
  assert.deepEqual(fallback, DEFAULT_KATNISS_SETTINGS);

  const state = sanitizeStudioState({
    activeView: "katniss",
    katniss: { act: "bloodbath", katnissVariant: "mockingjay" },
  });
  assert.equal(state.activeView, "katniss");
  assert.equal(state.katniss.act, "bloodbath");
  assert.equal(state.katniss.katnissVariant, "mockingjay");

  assert.equal(resolveInitialViewFromSearch("?view=katniss", "sea"), "katniss");
  assert.equal(resolveInitialViewFromSearch("?view=catchingfire", "sea"), "katniss");
  assert.equal(resolveInitialViewFromSearch("?view=pov", "sea"), "katniss");
});



