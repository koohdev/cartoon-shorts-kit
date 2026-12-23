import { type CampLandmarkId, type TravelerPoseId } from "../../logic/studioState";

export type CharacterId = "doom" | "magneto" | "beast" | "nightcrawler" | "kang" | "surfer";

export type CharacterSceneTag = "sea" | "camp" | "citadel";

export type CharacterFacingSide = "left" | "right";

export type SurfaceTextureKind = "wool" | "fur" | "metal" | "leather" | "paper" | "chrome";

export type MountPropId = "none" | "cosmic-surfboard";

export interface CharacterVariant {
  id: string;
  label: string;
  actorHint?: string;
  palettePatch?: Partial<CharacterPalette>;
  hairStyle?: HairStyleId;
  headgear?: HeadgearId;
  facialMarks?: FacialMarksId;
  torsoStyle?: TorsoStyleId;
  accessories?: AccessoryId[];
  tailStyle?: TailStyleId;
  aura?: AuraKind;
  mountProp?: MountPropId;
}

export interface CharacterPalette {
  skinLit: string;
  skinMid: string;
  skinShadow: string;
  suitLit: string;
  suitMid: string;
  suitShadow: string;
  accent: string;
  accentDark: string;
  capeLit: string;
  capeMid: string;
  capeShadow: string;
  belt: string;
  buckle: string;
  glove: string;
  gloveDark: string;
  boot: string;
  bootDark: string;
  hair: string;
  hairHighlight: string;
  eyeIris: string;
  eyeWhite: string;
  brow: string;
  scar: string;
  rimLight: string;
  auraPrimary: string;
  auraSecondary: string;
}

export type HairStyleId =
  | "none"
  | "doom-swept"
  | "silver-swept"
  | "beast-classic-mane"
  | "beast-young-spiky"
  | "kurt-classic-shag"
  | "kurt-young-wave"
  | "kang-curly";

export type HeadgearId = "none" | "doom-hood" | "magneto-helmet" | "kang-visor";

export type FacialMarksId =
  | "none"
  | "doom-scar"
  | "beast-sideburns"
  | "kurt-classic-scars"
  | "kurt-young-scars"
  | "kang-scars"
  | "surfer-chrome-sheen"
  | "surfer-black-cracks";

export type TorsoStyleId =
  | "doom-tunic"
  | "magneto-suit"
  | "beast-classic-suit"
  | "beast-young-suit"
  | "kurt-classic-jacket"
  | "kurt-young-jacket"
  | "kang-remains-robe"
  | "kang-conqueror-armor"
  | "surfer-chrome";

export type HandStyleId = "gauntlet" | "paw" | "three-finger" | "chrome-sleek";

export type FootStyleId = "boot" | "cuffed-boot" | "agile-blue" | "chrome-bare";

export type TailStyleId = "none" | "kurt-classic" | "kurt-young";

export type EarStyleId = "round" | "beast-pointed" | "elfin-pointed";

export type AccessoryId = "glasses" | "doom-clasps" | "magneto-clasps" | "magneto-collar";

export type AuraKind =
  | "none"
  | "magic-mint"
  | "magnetic"
  | "bamf"
  | "temporal-gold"
  | "temporal-blue"
  | "power-cosmic";

export interface CharacterProportions {
  armOffsetX?: number;
  armWidth?: number;
  neckUsesSkin?: boolean;
  friendlySmile?: boolean;
  hoverOffsetY?: number;
}

export interface CharacterDefinition {
  id: CharacterId;
  landmarkId: CampLandmarkId;
  shortLabel: string;
  name: string;
  title: string;
  summary: string;
  scenes: CharacterSceneTag[];
  defaultVariant: string;
  variants: CharacterVariant[];
  proportions?: CharacterProportions;
  textures: {
    torso: SurfaceTextureKind;
    cape: SurfaceTextureKind;
    limbs: SurfaceTextureKind;
    head: SurfaceTextureKind;
    boots: SurfaceTextureKind;
  };
  anatomy: {
    hasCape: boolean;
    ears: EarStyleId;
    handStyle: HandStyleId;
    footStyle: FootStyleId;
    tailStyle: TailStyleId;
    hairStyle: HairStyleId;
    headgear: HeadgearId;
    facialMarks: FacialMarksId;
    torsoStyle: TorsoStyleId;
    accessories: AccessoryId[];
    aura: AuraKind;
    mountProp?: MountPropId;
    eyeStyle: "connected-calm" | "glow-gold" | "cosmic-white" | "doom-mask" | "doom-split";
  };
  palette: CharacterPalette;
}

export interface ResolvedCharacterConfig {
  definition: CharacterDefinition;
  variant: CharacterVariant;
  palette: CharacterPalette;
  hairStyle: HairStyleId;
  headgear: HeadgearId;
  facialMarks: FacialMarksId;
  torsoStyle: TorsoStyleId;
  tailStyle: TailStyleId;
  accessories: AccessoryId[];
  aura: AuraKind;
  mountProp: MountPropId;
}

export type CharacterAnimAction =
  | "idle"
  | "walk"
  | "talk"
  | "flap"
  | "gesture"
  | "turn";

export type CutoutMouthShape = "closed" | "small" | "open" | "wide" | "ooh";
export type CutoutEyeState = "neutral" | "wide" | "squint" | "angry";
export type CutoutHandSwap = "mitten" | "open" | "point";

export interface CutoutFrameState {
  tick: number;
  bodyTiltDeg: number;
  bodyBounceY: number;
  bodySquashX: number;
  bodySquashY: number;
  facingFlip: 1 | -1;
  leftFootX: number;
  leftFootY: number;
  rightFootX: number;
  rightFootY: number;
  headTiltDeg: number;
  headSquashY: number;
  headFlapDeg: number;
  mouthShape: CutoutMouthShape;
  eyeState: CutoutEyeState;
  armPose: "down" | "raised";
  handSwap: CutoutHandSwap;
}

export interface CharacterRigProps {
  characterId: CharacterId;
  variantId?: string;
  pose: TravelerPoseId;
  animAction?: CharacterAnimAction;
  phaseOffset?: number;
  side?: CharacterFacingSide;
  x: number;
  y: number;
  scale?: number;
  animate: boolean;
  silhouetteMode?: boolean;
  surfing?: boolean;
  idPrefix: string;
  onSelectLandmark?: (id: CampLandmarkId) => void;
}
