import * as THREE from "three";

export type CampFireVariant = 0 | 1 | 2; // 0=main campfire, 1=side tongue, 2=lantern flame

export interface CampFireEmitter {
  x: number;
  y: number;
  w: number;
  h: number;
  lean: number;
  tiltDeg: number;
  variant: CampFireVariant;
  seed: number;
}

/**
 * Scene-space fire emitters aligned 1:1 with the 686x386 Winter Camp SVG stage:
 * central stone-ringed hearth beneath the cauldron + left tent lantern + caravan porch lantern.
 */
export const WINTER_CAMP_FIRE_EMITTERS: CampFireEmitter[] = [
  // Central campfire hearth (seated on crossed charred logs at x=343, y=312)
  { x: 343, y: 312, w: 66, h: 66, lean: 7, tiltDeg: 0, variant: 0, seed: 2.13 },
  { x: 326, y: 314, w: 38, h: 46, lean: -5, tiltDeg: -6, variant: 1, seed: 5.47 },
  { x: 358, y: 314, w: 40, h: 48, lean: 10, tiltDeg: 5, variant: 1, seed: 8.91 },
  // Shepherd's hook lantern beside the left canvas tent
  { x: 184, y: 211, w: 12, h: 14, lean: 1.5, tiltDeg: 0, variant: 2, seed: 11.23 },
  // Hanging brass porch lantern on the crimson caravan
  { x: 472, y: 218, w: 12, h: 14, lean: 1.5, tiltDeg: 0, variant: 2, seed: 14.61 },
];

export function buildCampFireInstancedGeometry(): THREE.InstancedBufferGeometry {
  const basePlane = new THREE.PlaneGeometry(1, 1, 1, 1);
  const inst = new THREE.InstancedBufferGeometry();
  inst.index = basePlane.index;
  inst.attributes.position = basePlane.attributes.position;
  inst.attributes.uv = basePlane.attributes.uv;
  basePlane.dispose();

  const count = WINTER_CAMP_FIRE_EMITTERS.length;
  const bounds = new Float32Array(count * 4);
  const meta = new Float32Array(count * 4);
  const seeds = new Float32Array(count);

  WINTER_CAMP_FIRE_EMITTERS.forEach((e, i) => {
    bounds[i * 4 + 0] = e.x;
    bounds[i * 4 + 1] = e.y;
    bounds[i * 4 + 2] = e.w;
    bounds[i * 4 + 3] = e.h;

    meta[i * 4 + 0] = e.lean;
    meta[i * 4 + 1] = (e.tiltDeg * Math.PI) / 180;
    meta[i * 4 + 2] = e.variant === 2 ? 0.45 : 1.0;
    meta[i * 4 + 3] = e.variant;

    seeds[i] = e.seed;
  });

  inst.setAttribute("aBounds", new THREE.InstancedBufferAttribute(bounds, 4));
  inst.setAttribute("aMeta", new THREE.InstancedBufferAttribute(meta, 4));
  inst.setAttribute("aSeed", new THREE.InstancedBufferAttribute(seeds, 1));
  inst.instanceCount = count;

  return inst;
}

function seededRand(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/** Rising golden embers swirling up from the central campfire hearth */
export function buildCampEmberGeometry(count = 36): THREE.BufferGeometry {
  const rand = seededRand(2026);
  const geom = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const embers = new Float32Array(count * 4);
  const sizes = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const ox = 343 + (rand() - 0.5) * 44;
    const oy = 304 - rand() * 18;
    const speed = 0.55 + rand() * 0.85;
    const phase = rand();
    const size = 2.4 + rand() * 3.0;

    positions[i * 3 + 0] = ox;
    positions[i * 3 + 1] = 386 - oy;
    positions[i * 3 + 2] = 2;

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

/** Gentle depth-layered snowfall across the 686x386 winter camp frame */
export function buildCampSnowGeometry(count = 135): THREE.BufferGeometry {
  const rand = seededRand(7741);
  const geom = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const flakes = new Float32Array(count * 4);
  const sizes = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const ox = rand() * 686;
    const oy = rand() * 386;
    const depth = rand(); // 0=far tiny, 1=near soft bokeh
    const speed = 0.24 + depth * 0.48;
    const phase = rand();
    const size = 2.0 + depth * 4.4;

    positions[i * 3 + 0] = ox;
    positions[i * 3 + 1] = 386 - oy;
    positions[i * 3 + 2] = 3;

    flakes[i * 4 + 0] = ox;
    flakes[i * 4 + 1] = oy;
    flakes[i * 4 + 2] = speed;
    flakes[i * 4 + 3] = phase;

    sizes[i] = size;
  }

  geom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geom.setAttribute("aFlake", new THREE.BufferAttribute(flakes, 4));
  geom.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
  return geom;
}
