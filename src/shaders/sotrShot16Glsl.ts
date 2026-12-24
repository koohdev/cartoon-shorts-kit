/**
 * Custom GLSL Fragment Shader for 50th Hunger Games Shot 16 (Covey Wooden Porch):
 *   - Slanted warm golden-hour sun shafts pouring across the porch eaves & wildflowers
 *   - Soft flickering amber halos blooming from cozy lit porch lantern & windows
 *   - Gently drifting luminous dandelion seeds / golden pollen dust motes
 *   - Subtle warm atmospheric edge vignette (keeps the painted 2.5D porch crisp!)
 */
export const SHOT16_GOLDEN_PORCH_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uSunbeam;
  uniform float uLantern;
  uniform float uSilhouette;
  uniform float uCamTx;
  uniform float uCamTy;
  uniform float uCamScale;
  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 34.53);
    return fract(p.x * p.y);
  }

  vec2 toStageCoords(vec2 uv) {
    vec2 screenPx = vec2(uv.x * 686.0, (1.0 - uv.y) * 386.0);
    return (screenPx - vec2(uCamTx, uCamTy)) / max(uCamScale, 0.2);
  }

  void main() {
    vec2 r = toStageCoords(vUv);

    // 1. Diagonal golden-hour sun shafts slanting softly from upper-right sky
    float rayCoord = (r.x - 510.0) * 0.72 + (r.y - 20.0) * 0.68;
    float rayA = smoothstep(85.0, 0.0, abs(rayCoord + 45.0)) * 0.42;
    float rayB = smoothstep(68.0, 0.0, abs(rayCoord - 135.0)) * 0.34;
    float rayC = smoothstep(54.0, 0.0, abs(rayCoord + 210.0)) * 0.26;
    float rayFadeY = smoothstep(375.0, 40.0, r.y);
    float rayPulse = 0.88 + 0.12 * sin(uTime * 0.8 + rayCoord * 0.015);
    float rays = (rayA + rayB + rayC) * rayFadeY * rayPulse * clamp(uSunbeam, 0.0, 1.8) * 0.24;
    vec3 rayCol = vec3(1.0, 0.84, 0.48) * rays;

    // 2. Warm brass hanging porch lantern bloom near center-right rafter (442, 134)
    float lDist = length((r - vec2(442.0, 138.0)) / vec2(88.0, 72.0));
    float lGlow = exp(-lDist * 2.1) * 0.22 * clamp(uLantern, 0.4, 1.6);
    // Secondary cozy window bounce glow on left porch window (226, 174)
    float wDist = length((r - vec2(226.0, 176.0)) / vec2(74.0, 58.0));
    float wGlow = exp(-wDist * 2.3) * 0.15 * clamp(uLantern, 0.4, 1.6);
    vec3 lampCol = vec3(1.0, 0.72, 0.30) * (lGlow + wGlow);

    // 3. Gently drifting golden pollen & dandelion seed motes
    float motes = 0.0;
    vec2 g1 = vec2(vUv.x * 26.0 - uTime * 0.28, vUv.y * 15.0 + sin(uTime * 0.6 + vUv.x * 5.0) * 0.18 - uTime * 0.09);
    float h1 = hash21(floor(g1));
    vec2 f1 = fract(g1) - 0.5 - (vec2(h1, fract(h1 * 17.3)) - 0.5) * 0.52;
    motes += smoothstep(0.11, 0.018, length(f1)) * step(0.82, h1) * 0.72;

    vec2 g2 = vec2(vUv.x * 40.0 - uTime * 0.42, vUv.y * 24.0 - uTime * 0.14);
    float h2 = hash21(floor(g2));
    vec2 f2 = fract(g2) - 0.5 - (vec2(h2, fract(h2 * 13.1)) - 0.5) * 0.48;
    motes += smoothstep(0.09, 0.015, length(f2)) * step(0.88, h2) * 0.52;
    vec3 moteCol = vec3(1.0, 0.94, 0.72) * motes * clamp(uSunbeam, 0.2, 1.8) * 0.75;

    // 4. Subtle sunlit atmospheric bloom along upper right sky
    float sunCorner = exp(-length((vUv - vec2(0.88, 0.88)) * vec2(1.4, 1.8)) * 1.9) * 0.18 * uSunbeam;
    vec3 cornerCol = vec3(1.0, 0.80, 0.45) * sunCorner;

    vec3 col = rayCol + lampCol + moteCol + cornerCol;
    float alpha = clamp((rays * 0.85 + lGlow * 0.65 + wGlow * 0.55 + motes * 0.7 + sunCorner * 0.75), 0.0, 0.58);
    // Boost warm golden backlight slightly in silhouette mode so rim edges sing
    alpha *= mix(1.0, 1.25, uSilhouette);
    gl_FragColor = vec4(col, alpha);
  }
`;
