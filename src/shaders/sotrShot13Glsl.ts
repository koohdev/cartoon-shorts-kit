/**
 * Custom GLSL Fragment Shader for 50th Hunger Games Shot 13:
 * Hattie Meeny's true 2.5D District 12 liquor back-shed (01:00 - 01:05):
 *   - Camera-locked fbm() white-cream steam plumes curling from tarnished copper coils
 *   - Warm flickering amber firebox glow spilling across oak barrels & floorboards
 *   - Cool misty diagonal sunbeam entering through the recessed dusty paned window
 *   - Soft dust motes strictly inside the active light cones (zero dot-spam confetti!)
 *   - Cool Seam alley mist creeping across the ajar side door threshold
 */
export const SHOT13_STILL_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uSteam;
  uniform float uLantern;
  uniform float uFire;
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
      p = p * 2.05 + vec2(3.1, 1.9);
      a *= 0.5;
    }
    return v;
  }

  vec2 toShedCoords(vec2 uv) {
    vec2 screenPx = vec2(uv.x * 686.0, (1.0 - uv.y) * 386.0);
    return (screenPx - vec2(uCamTx, uCamTy)) / max(uCamScale, 0.2);
  }

  void main() {
    vec2 r = toShedCoords(vUv);

    // 1. Hissing white steam billowing from copper condenser worm tub at (184, 248)
    vec2 sOrg = vec2(184.0, 246.0);
    float upY = sOrg.y - r.y;
    float driftX = (r.x - sOrg.x) - sin(upY * 0.04 + uTime * 1.6) * 8.0 - max(0.0, upY) * 0.14;
    float sEnv = exp(-pow(driftX / (24.0 + max(0.0, upY) * 0.44), 2.0) * 1.8)
               * smoothstep(-10.0, 14.0, upY)
               * (1.0 - smoothstep(95.0, 195.0, upY));
    float sNoise = fbm(vec2(driftX * 0.046 - uTime * 0.35, upY * 0.036 - uTime * 1.15));
    float steamMask = smoothstep(0.28, 0.72, sNoise) * sEnv * 0.54 * uSteam;

    // Secondary steam wisp off copper dome joint at (118, 208)
    vec2 s2Org = vec2(118.0, 208.0);
    float up2 = s2Org.y - r.y;
    float dx2 = (r.x - s2Org.x) - max(0.0, up2) * 0.1;
    float s2Env = exp(-pow(dx2 / (14.0 + max(0.0, up2) * 0.28), 2.0) * 2.1)
                * smoothstep(-4.0, 10.0, up2)
                * (1.0 - smoothstep(48.0, 118.0, up2));
    float steam2 = smoothstep(0.32, 0.74, fbm(vec2(dx2 * 0.07, up2 * 0.05 - uTime * 1.4))) * s2Env * 0.36 * uSteam;

    // 2. Warm amber firebox spill illuminating left return wall & floorboards
    float fbDist = length((r - vec2(112.0, 318.0)) / vec2(158.0, 112.0));
    float fbGlow = exp(-fbDist * 2.1) * 0.30 * uFire;
    vec3 fbCol = vec3(1.0, 0.48, 0.14) * fbGlow;

    // 3. Soft warm lantern pools around hanging ceiling lanterns at (206, 92) & (446, 86)
    float l1 = exp(-length((r - vec2(206.0, 92.0)) / vec2(118.0, 94.0)) * 2.0) * 0.20 * uLantern;
    float l2 = exp(-length((r - vec2(446.0, 86.0)) / vec2(114.0, 92.0)) * 2.0) * 0.19 * uLantern;
    vec3 lanCol = vec3(1.0, 0.72, 0.30) * (l1 + l2);

    // 4. Cool misty diagonal sunbeam slanting through recessed window (330, 134) onto workbench
    float beamX = (r.x - 328.0) - (r.y - 126.0) * 0.20;
    float beamEnv = exp(-pow(beamX / (74.0 + max(0.0, r.y - 126.0) * 0.26), 2.0) * 1.9)
                  * smoothstep(78.0, 118.0, r.y)
                  * (1.0 - smoothstep(262.0, 342.0, r.y));
    float rayTex = 0.74 + 0.26 * noise2(vec2(beamX * 0.08, uTime * 0.18));
    float beamMask = beamEnv * rayTex * 0.18;
    vec3 beamCol = vec3(0.76, 0.87, 0.92) * beamMask;

    // 5. Cool misty alley fog sneaking across the ajar recessed side door (532, 240)
    float doorMist = exp(-length((r - vec2(536.0, 276.0)) / vec2(92.0, 128.0)) * 1.9) * 0.24;
    vec3 mistCol = vec3(0.66, 0.76, 0.84) * doorMist * (0.7 + 0.3 * fbm(r * 0.02 + vec2(uTime * 0.18, 0.0)));

    // 6. Subtle dust motes strictly suspended INSIDE the window sunbeam light cone
    vec2 mg = vec2(vUv.x * 46.0 - uTime * 0.12, vUv.y * 30.0 + uTime * 0.08);
    float rm = hash21(floor(mg));
    vec2 fm = fract(mg) - 0.5 - (vec2(rm, fract(rm * 17.3)) - 0.5) * 0.55;
    float coneGate = smoothstep(0.18, 0.55, beamEnv);
    float motes = smoothstep(0.10, 0.02, length(fm)) * step(0.90, rm) * coneGate * 0.55;

    vec3 steamCol = mix(vec3(0.84, 0.89, 0.92), vec3(1.0, 0.86, 0.68), clamp(fbGlow * 2.1, 0.0, 0.55));
    vec3 col = fbCol + lanCol + beamCol + mistCol + steamCol * (steamMask + steam2) + vec3(1.0, 0.94, 0.78) * motes;
    float alpha = clamp(
      fbGlow * 0.56 +
      (l1 + l2) * 0.52 +
      beamMask * 0.62 +
      doorMist * 0.50 +
      (steamMask + steam2) * 0.78 +
      motes * 0.45,
      0.0,
      0.64
    );
    alpha *= mix(1.0, 0.85, uSilhouette);
    gl_FragColor = vec4(col, alpha);
  }
`;
