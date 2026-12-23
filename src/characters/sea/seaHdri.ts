import * as THREE from "three";

export type SeaHdriPresetId = "afternoon-earth" | "golden-hour" | "coastal-breeze";

export interface SeaHdriPalette {
  id: SeaHdriPresetId;
  label: string;
  zenith: string;
  midSky: string;
  horizon: string;
  sunColor: string;
  sunX: number; // 0..1
  sunY: number; // 0..1 (in sky UV)
  cloudHighlight: string;
  cloudShadow: string;
  waveDeep: string;
  waveMid: string;
  waveCrest: string;
  waveFront: string;
  foamColor: string;
  rimColor: string;
  sprayColor: string;
  cliffBody: string;
  cliffGrass: string;
  cliffLit: string;
  daylight: number; // 0..1
}

export const SEA_HDRI_PRESETS: Record<SeaHdriPresetId, SeaHdriPalette> = {
  "afternoon-earth": {
    id: "afternoon-earth",
    label: "Sunny Afternoon",
    zenith: "#2E8AE6",
    midSky: "#6FC6F7",
    horizon: "#E2F6FF",
    sunColor: "#FFF7D1",
    sunX: 0.72,
    sunY: 0.76,
    cloudHighlight: "#FFFFFF",
    cloudShadow: "#B6DCF5",
    waveDeep: "#0E67A3",
    waveMid: "#1B9BC7",
    waveCrest: "#57DCF0",
    waveFront: "#1073A3",
    foamColor: "#FFFFFF",
    rimColor: "#E6FAFF",
    sprayColor: "#FFFFFF",
    cliffBody: "#4F6B80",
    cliffGrass: "#5FA665",
    cliffLit: "#D4BE98",
    daylight: 1.0,
  },
  "golden-hour": {
    id: "golden-hour",
    label: "Golden Afternoon",
    zenith: "#3F7BC2",
    midSky: "#B8A9C9",
    horizon: "#FFD18C",
    sunColor: "#FFE69E",
    sunX: 0.74,
    sunY: 0.6,
    cloudHighlight: "#FFF3D4",
    cloudShadow: "#C7A6A8",
    waveDeep: "#145A8A",
    waveMid: "#228AA8",
    waveCrest: "#65CFD6",
    waveFront: "#115C80",
    foamColor: "#FFFBF0",
    rimColor: "#FFE2A1",
    sprayColor: "#FFF4D8",
    cliffBody: "#5C6378",
    cliffGrass: "#759E5C",
    cliffLit: "#F0C98E",
    daylight: 0.92,
  },
  "coastal-breeze": {
    id: "coastal-breeze",
    label: "Tropical Coast",
    zenith: "#1686DA",
    midSky: "#57CDF2",
    horizon: "#E0FAFF",
    sunColor: "#FFFBE0",
    sunX: 0.34,
    sunY: 0.78,
    cloudHighlight: "#FFFFFF",
    cloudShadow: "#9EDAF0",
    waveDeep: "#0A6F99",
    waveMid: "#13ABC2",
    waveCrest: "#6AE8E8",
    waveFront: "#0B7894",
    foamColor: "#FFFFFF",
    rimColor: "#D6FFFF",
    sprayColor: "#FFFFFF",
    cliffBody: "#4A6E7A",
    cliffGrass: "#4FA866",
    cliffLit: "#D8C79E",
    daylight: 1.0,
  },
};

export const SEA_HDRI_LIST: SeaHdriPalette[] = [
  SEA_HDRI_PRESETS["afternoon-earth"],
  SEA_HDRI_PRESETS["golden-hour"],
  SEA_HDRI_PRESETS["coastal-breeze"],
];

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function hexToSrgb01(hex: string): { r: number; g: number; b: number } {
  const clean = hex.replace("#", "");
  const num = parseInt(clean, 16);
  return {
    r: ((num >> 16) & 255) / 255,
    g: ((num >> 8) & 255) / 255,
    b: (num & 255) / 255,
  };
}

/**
 * Generates a bright, sunlit Earth Ocean Equirectangular HDRI radiance map
 * (THREE.DataTexture) used by Three.js custom GLSL sky dome & ocean reflections.
 */
export function createSeaHdriTexture(presetId: SeaHdriPresetId): THREE.DataTexture {
  const p = SEA_HDRI_PRESETS[presetId];
  const width = 256;
  const height = 128;
  const data = new Uint8Array(width * height * 4);

  const cZenith = hexToSrgb01(p.zenith);
  const cMid = hexToSrgb01(p.midSky);
  const cHorizon = hexToSrgb01(p.horizon);
  const cSun = hexToSrgb01(p.sunColor);
  const cCloud = hexToSrgb01(p.cloudHighlight);
  const cDeep = hexToSrgb01(p.waveMid);

  for (let y = 0; y < height; y++) {
    // v = 0 at nadir (ocean), v = 0.5 at horizon, v = 1 at zenith (blue sky)
    const v = y / (height - 1);
    for (let x = 0; x < width; x++) {
      const u = x / (width - 1);
      const idx = (y * width + x) * 4;

      let r = 0;
      let g = 0;
      let b = 0;

      if (v >= 0.46) {
        const skyT = clamp01((v - 0.46) / 0.54);
        // Atmospheric Rayleigh sky ramp: bright sunny horizon -> cerulean mid -> azure zenith
        const t1 = smoothstep(0.0, 0.35, skyT);
        const t2 = smoothstep(0.25, 1.0, skyT);
        r = lerp(lerp(cHorizon.r, cMid.r, t1), cZenith.r, t2);
        g = lerp(lerp(cHorizon.g, cMid.g, t1), cZenith.g, t2);
        b = lerp(lerp(cHorizon.b, cMid.b, t1), cZenith.b, t2);

        // Soft sunlit cumulus cloud bands baked into the HDRI for crisp water reflections
        const puff =
          Math.sin(u * Math.PI * 6.0 + v * 3.0) * 0.5 +
          Math.cos(u * Math.PI * 10.0 - v * 5.0) * 0.5;
        const band = smoothstep(0.06, 0.28, skyT) * (1.0 - smoothstep(0.55, 0.88, skyT));
        const cloudMask = clamp01((puff * 0.5 + 0.5) * band * 0.48);
        r = lerp(r, cCloud.r, cloudMask);
        g = lerp(g, cCloud.g, cloudMask);
        b = lerp(b, cCloud.b, cloudMask);

        // Bright Earth afternoon sun radiance + wide atmospheric Mie scatter
        const dx = (u - p.sunX) * 2.0;
        const dy = (v - p.sunY) * 1.35;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const scatter = Math.exp(-dist * 3.2) * 0.55;
        const corona = Math.exp(-dist * 12.0) * 0.9;
        r += cSun.r * (scatter + corona);
        g += cSun.g * (scatter + corona);
        b += cSun.b * (scatter + corona);
      } else {
        // Lower hemisphere sunlit ocean bounce
        const seaT = clamp01(v / 0.46);
        r = lerp(cDeep.r * 0.75, cHorizon.r * 0.88, Math.pow(seaT, 1.7));
        g = lerp(cDeep.g * 0.85, cHorizon.g * 0.9, Math.pow(seaT, 1.7));
        b = lerp(cDeep.b * 0.92, cHorizon.b * 0.94, Math.pow(seaT, 1.7));
      }

      data[idx] = Math.round(clamp01(r) * 255);
      data[idx + 1] = Math.round(clamp01(g) * 255);
      data[idx + 2] = Math.round(clamp01(b) * 255);
      data[idx + 3] = 255;
    }
  }

  const texture = new THREE.DataTexture(data, width, height, THREE.RGBAFormat);
  texture.mapping = THREE.EquirectangularReflectionMapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}
