/**
 * Custom GLSL atmospheric shader for Shot 90 — Victors' Village Kitchen Finale (09:53 - 10:00).
 * Dual-source volumetric lighting:
 *   1. Cool flickering cyan-blue CRT television light cone radiating from right sideboard
 *   2. Warm golden-rose breaking sunrise shafts creeping through left paned rain-streaked window
 *   3. Subtle drifting kitchen fbm haze strictly inside light cones (zero sky confetti dots!)
 *   4. Smooth circular CRT phosphor bloom & clean theatrical fade-to-black controlled by uFadeOut
 */
export const SHOT90_FINALE_FRAG = /* glsl */ `
precision mediump float;
varying vec2 vUv;
uniform float uTime;
uniform float uIntensity;
uniform float uTvFlicker;
uniform float uSunrise;
uniform float uFadeOut;
uniform float uSilhouette;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p *= 2.03;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = vUv;
  float aspect = 686.0 / 386.0;
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

  // Subtle slow drifting kitchen dust/air mist (smooth low-frequency fbm only)
  float mist = fbm(uv * vec2(3.6, 2.4) + vec2(uTime * 0.045, -uTime * 0.025));
  float mistFine = fbm(uv * vec2(7.0, 4.5) + vec2(-uTime * 0.06, uTime * 0.03));

  // === 1. CRT Television Flickering Cyan Light Cone (right sideboard at ~0.79, 0.44) ===
  vec2 tvCenter = vec2(0.79, 0.46);
  vec2 dTv = vec2((uv.x - tvCenter.x) * aspect, uv.y - tvCenter.y);
  float tvDist = length(dTv);
  float tvBloom = exp(-tvDist * 3.1) * (0.34 + 0.14 * mist) * uTvFlicker;
  // Leftward directional spill cone toward Haymitch's face & table
  float tvDir = smoothstep(0.22, -0.58, uv.x - tvCenter.x) *
                smoothstep(0.46, 0.0, abs((uv.y - tvCenter.y) + (uv.x - tvCenter.x) * 0.24));
  float tvCone = tvDir * exp(-tvDist * 1.45) * (0.28 + 0.18 * mistFine) * uTvFlicker;
  vec3 tvColor = mix(vec3(0.32, 0.68, 0.96), vec3(0.68, 0.88, 1.0), smoothstep(0.35, 0.0, tvDist));

  // === 2. Breaking Golden-Rose Sunrise Diagonal Shafts (through left window ~0.22, 0.38) ===
  vec2 winCenter = vec2(0.20, 0.42);
  float shaftAxis = (uv.x - winCenter.x) * 0.72 + (uv.y - winCenter.y) * -0.55;
  float shaftPerp = (uv.x - winCenter.x) * 0.44 + (uv.y - winCenter.y) * 0.82;
  float shaftMask = smoothstep(-0.12, 0.08, shaftAxis) * smoothstep(0.78, 0.08, shaftAxis);
  float rayBands = 0.65 + 0.35 * sin(shaftPerp * 28.0 + mist * 1.4);
  float winShaft = shaftMask * exp(-abs(shaftPerp) * 3.8) * rayBands * (0.14 + 0.46 * uSunrise) * (0.72 + 0.28 * mist);

  // Faint cool rainy sheen near window pane before sunrise rises
  float rainSheen = exp(-length(vec2((uv.x - 0.19) * aspect, uv.y - 0.45)) * 2.7) * (0.22 * (1.0 - 0.4 * uSunrise));
  vec3 dawnColor = mix(vec3(0.95, 0.56, 0.42), vec3(1.0, 0.84, 0.56), smoothstep(0.0, 0.75, uSunrise));
  vec3 rainColor = vec3(0.38, 0.64, 0.86);

  // Soft edge vignette focusing gaze on older Haymitch, pouring glass & glowing TV
  float vig = smoothstep(0.92, 0.28, length(p * vec2(0.95, 1.15)));
  vec3 col = tvColor * (tvBloom + tvCone) * 0.82 * uIntensity
           + dawnColor * winShaft * 0.92 * uIntensity
           + rainColor * rainSheen * 0.58 * uIntensity;

  float alpha = clamp((tvBloom * 0.42 + tvCone * 0.34 + winShaft * 0.46 + rainSheen * 0.22) * uIntensity, 0.0, 0.52);

  // Add gentle moody corner darkness so interior reads rich and nocturnal
  float edgeDark = (1.0 - vig) * 0.28;
  col = mix(col, vec3(0.02, 0.03, 0.05), edgeDark * 0.5);
  alpha = max(alpha, edgeDark);

  // Silhouette rim boost mode
  if (uSilhouette > 0.5) {
    col = mix(col, vec3(0.92, 0.86, 0.68), 0.3);
  }

  // Theatrical fade-to-black at end of shot (uFadeOut 0..1)
  if (uFadeOut > 0.001) {
    col = mix(col, vec3(0.012, 0.014, 0.02), clamp(uFadeOut, 0.0, 1.0));
    alpha = max(alpha, clamp(uFadeOut, 0.0, 1.0));
  }

  gl_FragColor = vec4(col, alpha);
}
`;
