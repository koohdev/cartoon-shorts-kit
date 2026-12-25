/* Custom GLSL atmospheric, torchlight, steam, floodwater & golden mutt shaders for Shots 61-66. */

const SHARED_NOISE = `
precision mediump float;
uniform vec2 uResolution;
uniform float uTime;
uniform float uIntensity;
uniform float uAux;
varying vec2 vUv;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}
float fbm(vec2 p) {
  float v = 0.0; float a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.02; a *= 0.5; }
  return v;
}
`;

export const SHOT61_HATCH_FRAG = `${SHARED_NOISE}
void main() {
  vec2 uv = vUv;
  float mist = fbm(vec2(uv.x * 4.5 + uTime * 0.08, uv.y * 3.0 - uTime * 0.04));
  float lowBand = smoothstep(0.55, 0.04, uv.y) * smoothstep(0.0, 0.25, mist) * 0.28;
  float moonBeam = exp(-pow((uv.x - 0.62 - (1.0 - uv.y) * 0.16) * 4.8, 2.0)) * smoothstep(0.1, 0.95, uv.y) * 0.22;
  float torchGlow = exp(-length((uv - vec2(0.50, 0.30)) * vec2(2.6, 2.2)) * 2.2) * (0.34 + 0.14 * sin(uTime * 11.0));
  vec3 col = vec3(0.56, 0.72, 0.92) * (lowBand + moonBeam) + vec3(1.0, 0.58, 0.20) * torchGlow * uAux;
  float alpha = clamp((lowBand + moonBeam + torchGlow * 0.8) * uIntensity, 0.0, 0.62);
  gl_FragColor = vec4(col, alpha);
}
`;

export const SHOT62_VAULT_FRAG = `${SHARED_NOISE}
void main() {
  vec2 uv = vUv;
  float steam = fbm(vec2(uv.x * 5.0 - uTime * 0.18, uv.y * 3.4 - uTime * 0.32));
  float tankSteam = smoothstep(0.28, 0.72, steam) * exp(-length((uv - vec2(0.66, 0.55)) * vec2(2.1, 2.0)) * 1.4) * 0.30;
  float lampA = exp(-pow((uv.x - 0.28) * 5.4, 2.0)) * smoothstep(0.08, 0.92, uv.y) * 0.16;
  float lampB = exp(-pow((uv.x - 0.72) * 5.4, 2.0)) * smoothstep(0.08, 0.92, uv.y) * 0.14;
  float fuseGlow = exp(-length((uv - vec2(0.56, 0.44)) * vec2(3.6, 3.2)) * 2.8) * uAux * (0.45 + 0.2 * sin(uTime * 19.0));
  vec3 col = vec3(0.46, 0.72, 0.88) * (tankSteam + lampA * 0.6) + vec3(1.0, 0.74, 0.36) * lampB + vec3(1.0, 0.54, 0.16) * fuseGlow;
  float alpha = clamp((tankSteam + lampA + lampB + fuseGlow * 0.9) * uIntensity, 0.0, 0.60);
  gl_FragColor = vec4(col, alpha);
}
`;

export const SHOT63_SHAFT_FRAG = `${SHARED_NOISE}
void main() {
  vec2 uv = vUv;
  float smoke = fbm(vec2(uv.x * 6.0 + uTime * 0.14, uv.y * 5.0 - uTime * 0.45));
  float torchHalo = exp(-length((uv - vec2(0.48, 0.56)) * vec2(2.1, 2.4)) * 2.0) * (0.38 + 0.18 * sin(uTime * 15.0));
  float deepFuse = exp(-length((uv - vec2(0.50, 0.10)) * vec2(3.2, 2.8)) * 2.4) * uAux * (0.55 + 0.25 * sin(uTime * 21.0));
  float vignette = smoothstep(0.32, 0.84, length(uv - vec2(0.5, 0.5))) * 0.38;
  vec3 col = vec3(1.0, 0.52, 0.14) * (torchHalo * (0.7 + smoke * 0.5) + deepFuse) - vec3(0.05) * vignette;
  float alpha = clamp((torchHalo * 0.78 + deepFuse * 0.9 + vignette * 0.45) * uIntensity, 0.0, 0.66);
  gl_FragColor = vec4(col, alpha);
}
`;

export const SHOT64_FLOOD_FRAG = `${SHARED_NOISE}
void main() {
  vec2 uv = vUv;
  float rush = fbm(vec2(uv.x * 6.5, uv.y * 4.5 - uTime * 3.8));
  float waterBand = smoothstep(uAux + 0.12, uAux - 0.18, 1.0 - uv.y);
  float foam = smoothstep(0.32, 0.74, rush) * (0.4 + waterBand * 0.6);
  float blast = exp(-length((uv - vec2(0.50, 0.22)) * vec2(1.5, 1.7)) * 1.6) * clamp(1.0 - uAux * 0.85, 0.0, 1.0);
  float shortArc = smoothstep(0.78, 0.92, sin(uTime * 24.0 + uv.y * 12.0)) * exp(-abs(uv.x - 0.22) * 8.0) * 0.28;
  vec3 waterCol = mix(vec3(0.14, 0.62, 0.84), vec3(0.88, 0.98, 1.0), foam);
  vec3 col = waterCol * waterBand * 0.52 + vec3(1.0, 0.68, 0.22) * blast * 0.95 + vec3(0.55, 0.94, 1.0) * shortArc;
  float alpha = clamp((waterBand * 0.48 + blast * 0.72 + shortArc) * uIntensity, 0.0, 0.76);
  gl_FragColor = vec4(col, alpha);
}
`;

export const SHOT65_SWARM_FRAG = `${SHARED_NOISE}
void main() {
  vec2 uv = vUv;
  float fog = fbm(vec2(uv.x * 4.2 - uTime * 0.12, uv.y * 3.0));
  float groundMist = smoothstep(0.45, 0.02, uv.y) * (0.18 + fog * 0.22);
  float moon = exp(-length((uv - vec2(0.24, 0.84)) * vec2(2.0, 2.2)) * 2.0) * 0.22;
  float goldRush = exp(-length((uv - vec2(mix(0.95, 0.56, uAux), 0.24)) * vec2(2.2, 3.0)) * 1.8) * uAux * 0.46;
  vec3 col = vec3(0.56, 0.74, 0.96) * (groundMist + moon) + vec3(1.0, 0.76, 0.22) * goldRush;
  float alpha = clamp((groundMist + moon * 0.7 + goldRush) * uIntensity, 0.0, 0.62);
  gl_FragColor = vec4(col, alpha);
}
`;

export const SHOT66_STORM_FRAG = `${SHARED_NOISE}
void main() {
  vec2 uv = vUv;
  vec2 c = uv - vec2(0.66, 0.30);
  float r = length(c * vec2(1.0, 1.3));
  float a = atan(c.y, c.x);
  float swirl = fbm(vec2(r * 6.0 - uTime * 1.6, a * 2.2 + uTime * 2.4));
  float vortex = exp(-r * 3.2) * (0.35 + swirl * 0.65) * uAux;
  float dust = fbm(vec2(uv.x * 5.0 + uTime * 0.25, uv.y * 4.0 - uTime * 0.2)) * smoothstep(0.52, 0.04, uv.y) * 0.24;
  vec3 col = vec3(1.0, 0.74, 0.18) * vortex * 0.85 + vec3(0.46, 0.64, 0.88) * dust;
  float alpha = clamp((vortex * 0.68 + dust) * uIntensity, 0.0, 0.64);
  gl_FragColor = vec4(col, alpha);
}
`;
