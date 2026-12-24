import {
  NEUTRAL_CUTOUT_FRAME,
  type CharacterAnimAction,
  type CharacterFacingSide,
  type CharacterHeldPropId,
  type CharacterId,
  type CutoutFrameState,
  type TributeCharacterId,
} from "../system";
import {
  buildGrabFrame,
  buildPostStyleFrame,
  buildSprintFrame,
  type RoomPostStyle,
} from "./roomStyleFrames";

export type { RoomPostStyle };
export type RoomChoreoPhase = "wait" | "sprint" | "grab" | "reposition" | "active";

export interface TributeRoomChoreoSpec {
  id: CharacterId;
  signatureWeapon: CharacterHeldPropId;
  isFighter: boolean;
  postStyle: RoomPostStyle;
  postAction: CharacterAnimAction;
  spawnX: number;
  spawnY: number;
  weaponX: number;
  weaponY: number;
  actionX: number;
  actionY: number;
  scale: number;
  facingSide: CharacterFacingSide;
  startDelay: number;
  sprintTicks: number;
  repositionTicks: number;
}

export interface RoomChoreoSnapshot {
  spec: TributeRoomChoreoSpec;
  phase: RoomChoreoPhase;
  x: number;
  y: number;
  hasWeapon: boolean;
  weaponOnFloor: boolean;
  showPickupSpark: boolean;
  effectiveProp: CharacterHeldPropId;
  facingFlip: 1 | -1;
  frame: CutoutFrameState;
  isFightingNow: boolean;
}

/** Total ticks in one full Cornucopia Room Scramble loop before cleanly repeating. */
export const ROOM_SCRAMBLE_CYCLE_TICKS = 48;

/**
 * Full 75th Hunger Games Cornucopia interior choreography:
 * - Every tribute starts empty-handed and sprints to their own resting signature weapon.
 * - All 11 tributes have unique signature items (no duplicate weapons).
 * - Fighters each execute a distinct combat animation style (bow volley, guard parry,
 *   trident duel, axe slam, spear sweep, dagger flurry, skirmish recoil, knife volley).
 * - Beetee, Wiress, and Mags do NOT fight: they grab their gear and evade, warn, or shelter.
 */
export const TRIBUTE_ROOM_CHOREO: Record<TributeCharacterId, TributeRoomChoreoSpec> = {
  mags: {
    id: "mags",
    signatureWeapon: "fishing-net",
    isFighter: false,
    postStyle: "shelter-hold",
    postAction: "hold",
    spawnX: 222,
    spawnY: 312,
    weaponX: 162,
    weaponY: 326,
    actionX: 134,
    actionY: 332,
    scale: 0.52,
    facingSide: "left",
    startDelay: 2,
    sprintTicks: 7,
    repositionTicks: 5,
  },
  beetee: {
    id: "beetee",
    signatureWeapon: "wire-spool",
    isFighter: false,
    postStyle: "evade-carry",
    postAction: "carry",
    spawnX: 358,
    spawnY: 310,
    weaponX: 486,
    weaponY: 332,
    actionX: 252,
    actionY: 316,
    scale: 0.54,
    facingSide: "right",
    startDelay: 1,
    sprintTicks: 8,
    repositionTicks: 7,
  },
  wiress: {
    id: "wiress",
    signatureWeapon: "spyglass",
    isFighter: false,
    postStyle: "warn-gesture",
    postAction: "talk",
    spawnX: 334,
    spawnY: 308,
    weaponX: 280,
    weaponY: 320,
    actionX: 316,
    actionY: 312,
    scale: 0.52,
    facingSide: "left",
    startDelay: 3,
    sprintTicks: 6,
    repositionTicks: 5,
  },
  gloss: {
    id: "gloss",
    signatureWeapon: "gladius",
    isFighter: true,
    postStyle: "skirmish-recoil",
    postAction: "hit",
    spawnX: 468,
    spawnY: 310,
    weaponX: 422,
    weaponY: 322,
    actionX: 398,
    actionY: 322,
    scale: 0.54,
    facingSide: "right",
    startDelay: 2,
    sprintTicks: 6,
    repositionTicks: 4,
  },
  cashmere: {
    id: "cashmere",
    signatureWeapon: "throwing-knives",
    isFighter: true,
    postStyle: "knife-volley",
    postAction: "shoot",
    spawnX: 488,
    spawnY: 312,
    weaponX: 540,
    weaponY: 326,
    actionX: 504,
    actionY: 326,
    scale: 0.53,
    facingSide: "right",
    startDelay: 4,
    sprintTicks: 6,
    repositionTicks: 4,
  },
  katniss: {
    id: "katniss",
    signatureWeapon: "bow",
    isFighter: true,
    postStyle: "bow-volley",
    postAction: "shoot",
    spawnX: 244,
    spawnY: 344,
    weaponX: 174,
    weaponY: 356,
    actionX: 158,
    actionY: 358,
    scale: 0.66,
    facingSide: "left",
    startDelay: 0,
    sprintTicks: 6,
    repositionTicks: 4,
  },
  peeta: {
    id: "peeta",
    signatureWeapon: "sword",
    isFighter: true,
    postStyle: "guard-parry",
    postAction: "block",
    spawnX: 294,
    spawnY: 342,
    weaponX: 244,
    weaponY: 358,
    actionX: 228,
    actionY: 360,
    scale: 0.66,
    facingSide: "left",
    startDelay: 1,
    sprintTicks: 6,
    repositionTicks: 4,
  },
  brutus: {
    id: "brutus",
    signatureWeapon: "spear",
    isFighter: true,
    postStyle: "spear-sweep",
    postAction: "slash",
    spawnX: 272,
    spawnY: 336,
    weaponX: 316,
    weaponY: 352,
    actionX: 306,
    actionY: 358,
    scale: 0.67,
    facingSide: "left",
    startDelay: 0,
    sprintTicks: 6,
    repositionTicks: 4,
  },
  finnick: {
    id: "finnick",
    signatureWeapon: "trident",
    isFighter: true,
    postStyle: "trident-duel",
    postAction: "duel",
    spawnX: 422,
    spawnY: 336,
    weaponX: 386,
    weaponY: 352,
    actionX: 384,
    actionY: 358,
    scale: 0.67,
    facingSide: "right",
    startDelay: 0,
    sprintTicks: 6,
    repositionTicks: 4,
  },
  enobaria: {
    id: "enobaria",
    signatureWeapon: "dagger",
    isFighter: true,
    postStyle: "dagger-flurry",
    postAction: "slash",
    spawnX: 418,
    spawnY: 344,
    weaponX: 454,
    weaponY: 358,
    actionX: 452,
    actionY: 360,
    scale: 0.65,
    facingSide: "left",
    startDelay: 2,
    sprintTicks: 5,
    repositionTicks: 3,
  },
  johanna: {
    id: "johanna",
    signatureWeapon: "axe",
    isFighter: true,
    postStyle: "axe-slam",
    postAction: "strike",
    spawnX: 492,
    spawnY: 344,
    weaponX: 544,
    weaponY: 356,
    actionX: 526,
    actionY: 358,
    scale: 0.66,
    facingSide: "right",
    startDelay: 1,
    sprintTicks: 6,
    repositionTicks: 4,
  },
};

export const ROOM_TRIBUTE_ORDER: TributeCharacterId[] = [
  "mags",
  "beetee",
  "wiress",
  "gloss",
  "cashmere",
  "katniss",
  "peeta",
  "brutus",
  "finnick",
  "enobaria",
  "johanna",
];

function fallbackSpecForHero(
  id: CharacterId,
  slotIndex: number,
  side: CharacterFacingSide
): TributeRoomChoreoSpec {
  const weaponByHero: Partial<Record<CharacterId, CharacterHeldPropId>> = {
    doom: "staff",
    magneto: "katana",
    beast: "hammer",
    nightcrawler: "sword",
    kang: "spear",
    surfer: "cosmic-orb",
  };
  const styleByHero: Partial<Record<CharacterId, RoomPostStyle>> = {
    doom: "bow-volley",
    magneto: "spear-sweep",
    beast: "axe-slam",
    nightcrawler: "dagger-flurry",
    kang: "trident-duel",
    surfer: "guard-parry",
  };
  const isLeft = side === "left";
  return {
    id,
    signatureWeapon: weaponByHero[id] ?? "sword",
    isFighter: true,
    postStyle: styleByHero[id] ?? "trident-duel",
    postAction: "duel",
    spawnX: isLeft ? 210 + slotIndex * 18 : 476 - slotIndex * 18,
    spawnY: 340,
    weaponX: isLeft ? 268 : 418,
    weaponY: 354,
    actionX: isLeft ? 286 : 400,
    actionY: 356,
    scale: 0.76,
    facingSide: side,
    startDelay: slotIndex % 3,
    sprintTicks: 6,
    repositionTicks: 4,
  };
}

export function getRoomChoreoSpec(
  id: CharacterId,
  slotIndex = 0,
  side: CharacterFacingSide = "left"
): TributeRoomChoreoSpec {
  if (id in TRIBUTE_ROOM_CHOREO) {
    return TRIBUTE_ROOM_CHOREO[id as TributeCharacterId];
  }
  return fallbackSpecForHero(id, slotIndex, side);
}

/**
 * Pure deterministic solver for a single tribute's frame inside the Cornucopia room:
 *   wait -> sprint (empty-handed to weapon) -> grab (weapon snaps off floor into hand)
 *   -> reposition (move to combat/evade spot) -> active (unique fight or non-combat routine)
 */
export function computeRoomChoreoStep(
  id: CharacterId,
  globalTick: number,
  slotIndex = 0,
  fallbackSide: CharacterFacingSide = "left"
): RoomChoreoSnapshot {
  const spec = getRoomChoreoSpec(id, slotIndex, fallbackSide);
  const cycleTick =
    ((Math.trunc(globalTick) % ROOM_SCRAMBLE_CYCLE_TICKS) + ROOM_SCRAMBLE_CYCLE_TICKS) %
    ROOM_SCRAMBLE_CYCLE_TICKS;
  const grabTicks = 2;

  const tSprintStart = spec.startDelay;
  const tGrabStart = tSprintStart + spec.sprintTicks;
  const tRepoStart = tGrabStart + grabTicks;
  const tActiveStart = tRepoStart + spec.repositionTicks;

  const sprintDir: 1 | -1 = spec.weaponX >= spec.spawnX ? 1 : -1;
  const repoDir: 1 | -1 = spec.actionX >= spec.weaponX ? 1 : -1;
  const stanceDir: 1 | -1 = spec.facingSide === "left" ? 1 : -1;

  if (cycleTick < tSprintStart) {
    return {
      spec,
      phase: "wait",
      x: spec.spawnX,
      y: spec.spawnY,
      hasWeapon: false,
      weaponOnFloor: true,
      showPickupSpark: false,
      effectiveProp: "none",
      facingFlip: sprintDir,
      frame: {
        ...NEUTRAL_CUTOUT_FRAME,
        tick: cycleTick,
        facingFlip: sprintDir,
        bodyTiltDeg: sprintDir * 4,
        eyeState: "wide",
      },
      isFightingNow: false,
    };
  }

  if (cycleTick < tGrabStart) {
    const local = cycleTick - tSprintStart;
    const progress = (local + 1) / spec.sprintTicks;
    return {
      spec,
      phase: "sprint",
      x: Math.round(spec.spawnX + (spec.weaponX - spec.spawnX) * progress),
      y: Math.round(spec.spawnY + (spec.weaponY - spec.spawnY) * progress),
      hasWeapon: false,
      weaponOnFloor: true,
      showPickupSpark: false,
      effectiveProp: "none",
      facingFlip: sprintDir,
      frame: buildSprintFrame(cycleTick, sprintDir, spec.isFighter),
      isFightingNow: false,
    };
  }

  if (cycleTick < tRepoStart) {
    const local = cycleTick - tGrabStart;
    const picked = local >= 1;
    return {
      spec,
      phase: "grab",
      x: spec.weaponX,
      y: spec.weaponY,
      hasWeapon: picked,
      weaponOnFloor: !picked,
      showPickupSpark: true,
      effectiveProp: picked ? spec.signatureWeapon : "none",
      facingFlip: sprintDir,
      frame: buildGrabFrame(cycleTick, sprintDir, picked),
      isFightingNow: false,
    };
  }

  if (cycleTick < tActiveStart) {
    const local = cycleTick - tRepoStart;
    const progress = (local + 1) / spec.repositionTicks;
    return {
      spec,
      phase: "reposition",
      x: Math.round(spec.weaponX + (spec.actionX - spec.weaponX) * progress),
      y: Math.round(spec.weaponY + (spec.actionY - spec.weaponY) * progress),
      hasWeapon: true,
      weaponOnFloor: false,
      showPickupSpark: false,
      effectiveProp: spec.signatureWeapon,
      facingFlip: repoDir,
      frame: {
        ...buildSprintFrame(cycleTick, repoDir, spec.isFighter),
        rightArmAngleDelta: -42,
        weaponAngleOffset: -12,
      },
      isFightingNow: false,
    };
  }

  const activeTick = cycleTick - tActiveStart;
  const post = buildPostStyleFrame(spec.postStyle, activeTick, stanceDir);
  return {
    spec,
    phase: "active",
    x: spec.actionX + post.offsetX,
    y: spec.actionY + post.offsetY,
    hasWeapon: true,
    weaponOnFloor: false,
    showPickupSpark: false,
    effectiveProp: spec.signatureWeapon,
    facingFlip: post.facing,
    frame: post.frame,
    isFightingNow: spec.isFighter,
  };
}
