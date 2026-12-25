/**
 * Custom GLSL Fragment Shader for 50th Hunger Games Shot 14:
 * Dim Smoky District 12 Back-Alley Trade:
 *   - Camera-locked layered fbm() coal smoke & twilight alley haze
 *   - Soft warm amber radial blooms strictly synced to the 3 wrought-iron lanterns:
 *     left (174, 124), right (506, 134), far arch (342, 166)
 *   - Subtle floating dust motes STRICTLY inside active lantern light cones (zero sky confetti)
 *   - Brief specular glint flare at the clinking glass bottle necks (344, 256)
 */
export const SHOT14_ALLEY_SMOKE_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uSmoke;
  uniform float uWarmth;
  uniform float uFlicker;
  uniform float uClink;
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

  float noise2(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
      mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise2(p);
      p = p * 2.04 + vec2(5.2, 2.9);
      a *= 0.5;
    }
    return v;
  }

  vec2 toAlleyCoords(vec2 uv) {
    vec2 screenPx = vec2(uv.x * 686.0, (1.0 - uv.y) * 386.0);
    return (screenPx - vec2(uCamTx, uCamTy)) / max(uCamScale, 0.2);
  }

  float lanternCone(vec2 p, vec2 origin, float radius) {
    vec2 d = (p - origin) / radius;
    float glow = exp(-dot(d, d) * 1.45);
    vec2 down = p - origin;
    float spread = 24.0 + max(0.0, down.y) * 0.52;
    float cone = exp(-pow(down.x / spread, 2.0) * 1.9)
               * smoothstep(-16.0, 14.0, down.y)
               * (1.0 - smoothstep(130.0, 260.0, down.y));
    return clamp(glow + cone * 0.62, 0.0, 1.25);
  }

  void main() {
    vec2 uv = vUv;
    vec2 p = toAlleyCoords(uv);

    // 1. Subtle cool-charcoal alley dusk tint deepening upper eaves and side walls
    float upperVeil = smoothstep(260.0, 24.0, p.y) * 0.26 * clamp(uSmoke, 0.3, 1.8);
    float edgeAO = smoothstep(0.28, 0.88, length((uv - vec2(0.5, 0.52)) * vec2(1.22, 1.0)));

    // 2. Layered drifting coal-smoke mist rolling softly down the Seam alley
    float smokeA = fbm(vec2(p.x * 0.011 + uTime * 0.14, p.y * 0.014 - uTime * 0.06));
    float smokeB = fbm(vec2(p.x * 0.019 - uTime * 0.09, p.y * 0.018 - uTime * 0.11));
    float mistBand = smoothstep(0.22, 0.78, smokeA * 0.62 + smokeB * 0.38);
    float corridorDepth = smoothstep(220.0, 40.0, abs(p.x - 343.0)) * smoothstep(370.0, 90.0, p.y);
    float smokeAlpha = mistBand * (0.14 + 0.18 * corridorDepth) * clamp(uSmoke, 0.3, 1.8);

    // 3. Three wrought-iron lantern warm amber blooms (exact SVG lantern coords)
    float lLeft = lanternCone(p, vec2(174.0, 124.0), 84.0);
    float lRight = lanternCone(p, vec2(506.0, 134.0), 82.0);
    float lFar = lanternCone(p, vec2(342.0, 166.0), 70.0);
    float lanternField = clamp((lLeft * 0.95 + lRight * 0.90 + lFar * 0.72) * uFlicker, 0.0, 1.35);

    // Soft dust motes strictly gated by active lantern glow cones (ZERO sky confetti)
    vec2 g1 = uv * vec2(28.0, 17.0) + vec2(uTime * 0.08, -uTime * 0.11);
    float r1 = hash21(floor(g1));
    vec2 f1 = fract(g1) - 0.5 - (vec2(r1, fract(r1 * 11.3)) - 0.5) * 0.48;
    float m1 = smoothstep(0.11, 0.02, length(f1)) * step(0.84, r1) * lanternField;

    vec2 g2 = uv * vec2(44.0, 26.0) + vec2(-uTime * 0.05, -uTime * 0.08);
    float r2 = hash21(floor(g2));
    vec2 f2 = fract(g2) - 0.5 - (vec2(r2, fract(r2 * 7.9)) - 0.5) * 0.45;
    float m2 = smoothstep(0.12, 0.02, length(f2)) * step(0.89, r2) * lanternField;

    float dustMotes = (m1 * 0.55 + m2 * 0.36) * clamp(uWarmth, 0.4, 1.8);

    // 4. Specular glass-clink glint right between the two traded white liquor jugs
    vec2 clinkD = p - vec2(344.0, 256.0);
    float clinkCore = exp(-dot(clinkD, clinkD) / 260.0);
    float crossStreak = exp(-abs(clinkD.y) * 0.24) * exp(-abs(clinkD.x) * 0.032)
                      + exp(-abs(clinkD.x) * 0.24) * exp(-abs(clinkD.y) * 0.032);
    float clinkAlpha = (clinkCore * 0.85 + crossStreak * 0.35) * clamp(uClink, 0.0, 1.25) * 0.58;

    // Color composition
    vec3 coolMist = vec3(0.14, 0.16, 0.21);
    vec3 warmAmber = vec3(0.98, 0.66, 0.26);
    vec3 lanternHaze = warmAmber * lanternField * (0.20 + 0.12 * mistBand) * clamp(uWarmth, 0.4, 1.8);
    vec3 moteCol = vec3(1.0, 0.89, 0.64) * dustMotes * 0.55;
    vec3 clinkCol = vec3(1.0, 0.96, 0.84) * clinkAlpha;

    vec3 col = coolMist * (upperVeil + smokeAlpha) + lanternHaze + moteCol + clinkCol;
    col = mix(col, vec3(0.03, 0.03, 0.045), edgeAO * 0.36 * (1.0 - clinkAlpha));

    float alpha = clamp(
      upperVeil * 0.55 +
      smokeAlpha * 0.62 +
      lanternField * 0.19 * clamp(uWarmth, 0.4, 1.8) +
      dustMotes * 0.42 +
      clinkAlpha * 0.72 +
      edgeAO * 0.24,
      0.0,
      0.66
    );
    alpha *= mix(1.0, 1.08, uSilhouette);
    gl_FragColor = vec4(col, alpha);
  }
`;
