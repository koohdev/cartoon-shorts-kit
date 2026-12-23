import * as THREE from "three";

export type FireVariant = 0 | 1 | 2 | 3; // 0=blaze, 1=roof, 2=torch, 3=beacon

export interface DoomFireEmitter {
  x: number;
  y: number;
  w: number;
  h: number;
  lean: number;
  tiltDeg: number;
  layer: 0 | 1; // 0 = behind curtain wall/towers/sign, 1 = on top of roofs/torches
  variant: FireVariant;
  seed: number;
}

/**
 * Exact scene-space fire emitters aligned 1:1 with the Doomstadt architecture
 * in the 686x386 viewBox.
 */
export const DOOMSTADT_FIRE_EMITTERS: DoomFireEmitter[] = [
  // Back-layer fires (occluded cleanly by curtain wall, twin towers, DOOMSTADT plaque)
  { x: 357, y: 158, w: 30, h: 36, lean: 11, tiltDeg: 0, layer: 0, variant: 3, seed: 1.13 },
  { x: 18, y: 214, w: 62, h: 64, lean: 22, tiltDeg: 0, layer: 0, variant: 0, seed: 2.41 },
  { x: 64, y: 248, w: 38, h: 38, lean: 12, tiltDeg: 0, layer: 0, variant: 0, seed: 3.17 },
  { x: 386, y: 214, w: 48, h: 40, lean: 15, tiltDeg: 0, layer: 0, variant: 0, seed: 4.53 },
  { x: 388, y: 268, w: 114, h: 56, lean: 26, tiltDeg: 0, layer: 0, variant: 0, seed: 5.29 },
  { x: 432, y: 268, w: 58, h: 46, lean: 16, tiltDeg: 0, layer: 0, variant: 0, seed: 6.77 },
  { x: 658, y: 262, w: 58, h: 50, lean: 18, tiltDeg: 0, layer: 0, variant: 0, seed: 7.43 },
  { x: 520, y: 260, w: 34, h: 48, lean: 8, tiltDeg: 0, layer: 0, variant: 0, seed: 8.19 },

  // Front-layer fires (on top of the 3D pyramidal tower roofs and wrought-iron gate torches)
  { x: 483, y: 194, w: 68, h: 46, lean: 26, tiltDeg: -9, layer: 1, variant: 1, seed: 9.61 },
  { x: 583, y: 192, w: 60, h: 42, lean: 21, tiltDeg: -7, layer: 1, variant: 1, seed: 10.83 },
  { x: 506, y: 304, w: 17, h: 21, lean: 3, tiltDeg: 0, layer: 1, variant: 2, seed: 11.37 },
  { x: 559, y: 304, w: 17, h: 21, lean: 3, tiltDeg: 0, layer: 1, variant: 2, seed: 12.91 },
];

/**
 * Builds a single InstancedBufferGeometry containing all Doomstadt fire quads
 * so the entire burning city renders in ONE WebGL draw call.
 */
export function buildFireInstancedGeometry(): THREE.InstancedBufferGeometry {
  const basePlane = new THREE.PlaneGeometry(1, 1, 1, 1);
  const inst = new THREE.InstancedBufferGeometry();
  inst.index = basePlane.index;
  inst.attributes.position = basePlane.attributes.position;
  inst.attributes.uv = basePlane.attributes.uv;
  basePlane.dispose();

  const count = DOOMSTADT_FIRE_EMITTERS.length;
  const bounds = new Float32Array(count * 4);
  const meta = new Float32Array(count * 4);
  const seeds = new Float32Array(count);

  DOOMSTADT_FIRE_EMITTERS.forEach((e, i) => {
    bounds[i * 4 + 0] = e.x;
    bounds[i * 4 + 1] = e.y;
    bounds[i * 4 + 2] = e.w;
    bounds[i * 4 + 3] = e.h;

    meta[i * 4 + 0] = e.lean;
    meta[i * 4 + 1] = (e.tiltDeg * Math.PI) / 180;
    meta[i * 4 + 2] = e.layer;
    meta[i * 4 + 3] = e.variant;

    seeds[i] = e.seed;
  });

  inst.setAttribute("aBounds", new THREE.InstancedBufferAttribute(bounds, 4));
  inst.setAttribute("aMeta", new THREE.InstancedBufferAttribute(meta, 4));
  inst.setAttribute("aSeed", new THREE.InstancedBufferAttribute(seeds, 1));
  inst.instanceCount = count;

  return inst;
}

/** Deterministic PRNG for reproducible ember distribution across frames */
function seededRand(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/**
 * Builds GPU ember spark particles anchored around the burning roofs, ramparts,
 * and gatehouse torches.
 */
export function buildEmberGeometry(count = 44): THREE.BufferGeometry {
  const rand = seededRand(1337);
  const geom = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const embers = new Float32Array(count * 4);
  const sizes = new Float32Array(count);

  // Pick spawn origins from the fire emitters (skip tiny torches mostly)
  const sources = DOOMSTADT_FIRE_EMITTERS.filter((e) => e.variant !== 2);

  for (let i = 0; i < count; i++) {
    const src = sources[i % sources.length];
    const ox = src.x + (rand() - 0.5) * src.w * 0.9;
    const oy = src.y - rand() * src.h * 0.4;
    const speed = 0.65 + rand() * 0.85;
    const phase = rand();
    const size = 2.6 + rand() * 3.4;

    positions[i * 3 + 0] = ox;
    positions[i * 3 + 1] = 386 - oy;
    positions[i * 3 + 2] = 3;

    embers[i * 4 + 0] = ox;
    embers[i * 4 + 1] = oy;
    embers[i * 4 + 2] = speed;
    embers[i * 4 + 3] = phase;

    sizes[i] = size;
  }

  geom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geom.setAttribute("aEmber", new THREE.BufferAttribute(embers, 4));
  geom.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
  return geom;
}
