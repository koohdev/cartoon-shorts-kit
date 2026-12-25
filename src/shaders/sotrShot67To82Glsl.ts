/**
 * Custom GLSL atmospheric shader suite for Shots 67–82 (Act 3 Finale & Act 4).
 * Strictly obeys the no-confetti-dot rule: layered fbm() haze, beam-gated motes,
 * authentic electric sky blackout stars, volcano magma glow, tear-gas plumes, and
 * hexagonal force-field cliff ripples.
 */

export const SHOT67_GLITCH_SKY_FRAG = /* glsl */ `
precision mediump float;
uniform float uTime;
uniform float uGlitch;
uniform float uSpark;
varying vec2 vUv;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
float noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0; float a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.05; a *= 0.5; }
  return v;
}

void main() {
  vec2 uv = vUv;
  float skyMask = smoothstep(0.32, 0.62, uv.y);
  // Broken sky dome seam bands flickering black
  float panel = step(0.45, fract(uv.x * 6.0 + floor(uv.y * 5.0) * 0.37));
  float blackout = smoothstep(0.18, 0.88, uGlitch * (0.65 + 0.55 * panel + 0.2 * sin(uTime * 16.0 + uv.y * 12.0)));
  vec3 night = vec3(0.015, 0.02, 0.05) * blackout * skyMask;

  // Crisp subtle twinkling real stars strictly inside blacked-out upper sky panels
  vec2 sc = floor(uv * vec2(140.0, 82.0));
  float sRnd = hash(sc);
  float star = step(0.992, sRnd) * blackout * smoothstep(0.48, 0.72, uv.y);
  star *= 0.65 + 0.35 * sin(uTime * 3.8 + sRnd * 50.0);

  // Electric cyan bloom concentrated tightly on the shorting apple tree (right)
  float dTree = length((uv - vec2(0.73, 0.44)) * vec2(1.4, 1.0));
  float treeGlow = exp(-dTree * dTree * 14.0) * uSpark * (0.55 + 0.45 * sin(uTime * 22.0));

  // Low steam haze rising from vents
  float haze = fbm(vec2(uv.x * 4.5 + uTime * 0.09, uv.y * 3.2 - uTime * 0.28));
  float steamBand = smoothstep(0.48, 0.06, uv.y) * smoothstep(0.32, 0.82, haze) * 0.24;

  vec3 col = night + vec3(0.92, 0.96, 1.0) * star * 0.85
    + vec3(0.18, 0.72, 1.0) * treeGlow * 0.42
    + vec3(0.58, 0.74, 0.90) * steamBand;
  float alpha = clamp(blackout * skyMask * 0.52 + star * 0.75 + treeGlow * 0.38 + steamBand, 0.0, 0.78);
  gl_FragColor = vec4(col, alpha);
}
`;

export const SHOT68_VOLCANO_LAVA_FRAG = /* glsl */ `
precision mediump float;
uniform float uTime;
uniform float uMagma;
uniform float uAsh;
varying vec2 vUv;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
float noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0; float a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.02; a *= 0.5; }
  return v;
}

void main() {
  vec2 uv = vUv;
  // Warm under-lit eruption plume strictly around the summit crater
  float dPeak = length((uv - vec2(0.5, 0.64)) * vec2(1.25, 1.0));
  float bloom = exp(-dPeak * dPeak * 5.2) * uMagma;
  float n = fbm(vec2(uv.x * 3.8 + uTime * 0.05, uv.y * 2.8 - uTime * 0.22));
  float ashCloud = smoothstep(0.32, 0.92, uv.y) * smoothstep(0.28, 0.85, n) * uAsh;
  float heatFloor = smoothstep(0.38, 0.0, uv.y) * uMagma * 0.22;

  vec3 col = vec3(1.0, 0.42, 0.10) * bloom * 0.46
    + mix(vec3(0.16, 0.10, 0.10), vec3(0.92, 0.34, 0.12), bloom) * ashCloud * 0.46
    + vec3(0.95, 0.36, 0.08) * heatFloor;
  float alpha = clamp(bloom * 0.32 + ashCloud * 0.42 + heatFloor, 0.0, 0.64);
  gl_FragColor = vec4(col, alpha);
}
`;

export const SHOT78_TEARGAS_FOG_FRAG = /* glsl */ `
precision mediump float;
uniform float uTime;
uniform float uGas;
varying vec2 vUv;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
float noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0; float a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.05; a *= 0.5; }
  return v;
}

void main() {
  vec2 uv = vUv;
  float n1 = fbm(vec2(uv.x * 3.4 - uTime * 0.22, uv.y * 2.4 + uTime * 0.08));
  float n2 = fbm(vec2(uv.x * 6.0 + uTime * 0.14, uv.y * 4.2 - uTime * 0.10));
  float billow = smoothstep(0.68, 0.04, uv.y) * smoothstep(0.26, 0.84, n1 * 0.65 + n2 * 0.35);
  float alpha = clamp(billow * uGas * 0.68, 0.0, 0.64);
  vec3 col = mix(vec3(0.32, 0.64, 0.22), vec3(0.68, 0.94, 0.36), n2) * (0.72 + 0.28 * uGas);
  gl_FragColor = vec4(col, alpha);
}
`;

export const SHOT80_FORCEFIELD_FRAG = /* glsl */ `
precision mediump float;
uniform float uTime;
uniform float uRipple;
varying vec2 vUv;

void main() {
  vec2 uv = vUv;
  // Subtle shimmering vertical cliff boundary force field on the right half
  float edge = smoothstep(0.68, 0.78, uv.x);
  float dHit = length((uv - vec2(0.768, 0.42)) * vec2(1.6, 1.0));
  float wave = exp(-pow(dHit - uRipple * 0.24, 2.0) * 180.0) * uRipple;
  float hexLine = abs(sin((uv.y * 28.0 + uTime * 0.6) * 3.14159)) * abs(sin((uv.x * 18.0) * 3.14159));
  float grid = smoothstep(0.72, 0.96, hexLine) * edge * (0.10 + wave * 0.85);
  float abyssMist = smoothstep(0.36, 0.0, uv.y) * edge * 0.26;

  vec3 col = vec3(0.28, 0.74, 1.0) * (grid + wave * 0.55) + vec3(0.62, 0.82, 0.96) * abyssMist;
  float alpha = clamp(grid * 0.72 + wave * 0.42 + abyssMist, 0.0, 0.65);
  gl_FragColor = vec4(col, alpha);
}
`;
