/**
 * Deterministic procedural crowd manifest for Shot 17 (56+ solemn District 12 citizens
 * walking tightly toward the brick Justice Building reaping square).
 *
 * Arranged in perspective depth bands with an open intimate center lane for
 * young Haymitch & Lenore Dove so the gumdrop handoff reads clearly at every zoom level.
 */
export interface StreetCitizenSpec {
  id: number;
  x: number;
  y: number;
  scale: number;
  depthBand: "far" | "mid" | "near";
  coatColor: string;
  trimColor: string;
  hatColor: string | null;
  hairColor: string;
  skinColor: string;
  hasBag: boolean;
  isChild: boolean;
  phaseOffset: number;
  walkAmp: number;
  facing: 1 | -1;
}

const COAT_PALETTE = [
  "#383C44",
  "#473B35",
  "#3B443B",
  "#4A4440",
  "#2F353F",
  "#52453F",
  "#3D393B",
  "#444B42",
];

const TRIM_PALETTE = ["#6E6359", "#787066", "#5E5A54", "#80705E", "#5A626B"];
const HAIR_PALETTE = ["#1D1816", "#2E2420", "#4A3C32", "#686B70", "#261F1E"];
const SKIN_PALETTE = ["#D4A98B", "#C49778", "#DFB89A", "#B88B6E"];

function seeded(i: number, salt: number): number {
  const s = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

export function buildShot17Crowd(): StreetCitizenSpec[] {
  const citizens: StreetCitizenSpec[] = [];
  let id = 0;

  // FAR BAND: 26 small citizens funneling tightly into the Justice Building square
  for (let i = 0; i < 26; i++) {
    const r = seeded(i, 1);
    const r2 = seeded(i, 2);
    const clusterCenter = 236 + ((i % 7) / 6) * 214;
    const x = clusterCenter + (r - 0.5) * 32;
    const y = 202 + r2 * 26;
    const t = (y - 202) / 26;
    citizens.push({
      id: id++,
      x,
      y,
      scale: 0.34 + t * 0.14,
      depthBand: "far",
      coatColor: COAT_PALETTE[Math.floor(seeded(i, 3) * COAT_PALETTE.length)],
      trimColor: TRIM_PALETTE[Math.floor(seeded(i, 4) * TRIM_PALETTE.length)],
      hatColor: seeded(i, 5) > 0.55 ? "#282628" : null,
      hairColor: HAIR_PALETTE[Math.floor(seeded(i, 6) * HAIR_PALETTE.length)],
      skinColor: SKIN_PALETTE[Math.floor(seeded(i, 7) * SKIN_PALETTE.length)],
      hasBag: seeded(i, 8) > 0.62,
      isChild: seeded(i, 9) > 0.72,
      phaseOffset: seeded(i, 10) * Math.PI * 2,
      walkAmp: 0.9 + seeded(i, 11) * 0.7,
      facing: seeded(i, 12) > 0.5 ? 1 : -1,
    });
  }

  // MID BAND: 20 citizens grouped in family clusters flanking Haymitch & Lenore Dove
  const midFamilyAnchors = [
    { x: 146, y: 244 },
    { x: 170, y: 248 },
    { x: 196, y: 238 },
    { x: 222, y: 246 },
    { x: 246, y: 256 },
    { x: 124, y: 262 },
    { x: 158, y: 268 },
    { x: 206, y: 264 },
    { x: 236, y: 236 },
    { x: 262, y: 242 },
    { x: 424, y: 242 },
    { x: 452, y: 238 },
    { x: 478, y: 248 },
    { x: 506, y: 242 },
    { x: 534, y: 252 },
    { x: 560, y: 260 },
    { x: 444, y: 262 },
    { x: 486, y: 268 },
    { x: 520, y: 266 },
    { x: 548, y: 240 },
  ];
  midFamilyAnchors.forEach((pt, i) => {
    const onLeft = pt.x < 343;
    citizens.push({
      id: id++,
      x: pt.x,
      y: pt.y,
      scale: 0.48 + ((pt.y - 232) / 40) * 0.2,
      depthBand: "mid",
      coatColor: COAT_PALETTE[Math.floor(seeded(i + 40, 3) * COAT_PALETTE.length)],
      trimColor: TRIM_PALETTE[Math.floor(seeded(i + 40, 4) * TRIM_PALETTE.length)],
      hatColor: seeded(i + 40, 5) > 0.5 ? "#242225" : null,
      hairColor: HAIR_PALETTE[Math.floor(seeded(i + 40, 6) * HAIR_PALETTE.length)],
      skinColor: SKIN_PALETTE[Math.floor(seeded(i + 40, 7) * SKIN_PALETTE.length)],
      hasBag: seeded(i + 40, 8) > 0.54,
      isChild: i % 5 === 1 || i % 7 === 4,
      phaseOffset: seeded(i + 40, 10) * Math.PI * 2,
      walkAmp: 1.3 + seeded(i + 40, 11) * 0.8,
      facing: onLeft ? 1 : -1,
    });
  });

  // NEAR BAND: 12 larger solemn neighbors walking tightly along left & right street curbs
  const nearAnchors = [
    { x: 86, y: 294, child: false },
    { x: 114, y: 300, child: true },
    { x: 148, y: 286, child: false },
    { x: 184, y: 308, child: false },
    { x: 212, y: 296, child: true },
    { x: 236, y: 316, child: false },
    { x: 454, y: 312, child: false },
    { x: 482, y: 296, child: true },
    { x: 512, y: 306, child: false },
    { x: 546, y: 288, child: false },
    { x: 576, y: 304, child: true },
    { x: 604, y: 292, child: false },
  ];
  nearAnchors.forEach((pt, i) => {
    const onLeft = pt.x < 343;
    citizens.push({
      id: id++,
      x: pt.x,
      y: pt.y,
      scale: 0.72 + ((pt.y - 278) / 40) * 0.16,
      depthBand: "near",
      coatColor: COAT_PALETTE[Math.floor(seeded(i + 90, 3) * COAT_PALETTE.length)],
      trimColor: TRIM_PALETTE[Math.floor(seeded(i + 90, 4) * TRIM_PALETTE.length)],
      hatColor: seeded(i + 90, 5) > 0.48 ? "#212024" : null,
      hairColor: HAIR_PALETTE[Math.floor(seeded(i + 90, 6) * HAIR_PALETTE.length)],
      skinColor: SKIN_PALETTE[Math.floor(seeded(i + 90, 7) * SKIN_PALETTE.length)],
      hasBag: seeded(i + 90, 8) > 0.48,
      isChild: pt.child,
      phaseOffset: seeded(i + 90, 10) * Math.PI * 2,
      walkAmp: 1.7 + seeded(i + 90, 11) * 0.8,
      facing: onLeft ? 1 : -1,
    });
  });

  return citizens.sort((a, b) => a.y - b.y);
}

export const SHOT17_CROWD_SPECS: readonly StreetCitizenSpec[] = buildShot17Crowd();
