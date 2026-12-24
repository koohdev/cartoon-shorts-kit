/**
 * Custom GLSL Fragment Shader for 50th Hunger Games Shot 11:
 * Cozy Abernathy wooden kitchen in District 12 Seam:
 *   - Camera-locked crackling brick hearth glow & soft amber flames under the pot
 *   - Bright orange sparks popping upward into the chimney flue
 *   - Translucent curling steam plumes rising cleanly above the cast-iron oat pot & tin mugs
 *   - Gentle golden morning sunlight wash from the paned kitchen window
 */
export const SHOT11_HEARTH_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uFire;
  uniform float uSteam;
  uniform float uFlicker;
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
      p = p * 2.06 + vec2(4.7, 3.1);
      a *= 0.5;
    }
    return v;
  }

  // Convert screen UV (bottom-left origin) into room SVG coordinates (686x386, top-left origin)
  vec2 toRoomCoords(vec2 uv) {
    vec2 screenPx = vec2(uv.x * 686.0, (1.0 - uv.y) * 386.0);
    return (screenPx - vec2(uCamTx, uCamTy)) / max(uCamScale, 0.2);
  }

  void main() {
    vec2 r = toRoomCoords(vUv);

    // 1. Hearth glow & warm translucent embers/flames locked to BrickHearthAndPotProp at (120, 232)
    //    Coals sit near (120, 276), pot bottom near (120, 253), pot rim near (120, 214)
    vec2 fireBase = vec2(120.0, 276.0);
    vec2 fr = (r - fireBase) * vec2(1.0 / 56.0, -1.0 / 64.0);
    float nFlame = fbm(vec2(fr.x * 5.2, fr.y * 4.5 - uTime * 3.4));

    // Keep flame concentrated LOW beneath the cast-iron pot so the pot stays crisp and dark
    float flameEnv = exp(-pow(fr.x / (0.68 + max(0.0, fr.y) * 0.45), 2.0) * 2.2)
                   * smoothstep(-0.18, 0.08, fr.y)
                   * (1.0 - smoothstep(0.28, 0.72 + nFlame * 0.20, fr.y));
    float flameMask = smoothstep(0.24, 0.72, flameEnv + nFlame * flameEnv * 0.72)
                    * uFire * uFlicker * 0.46;

    // Rich amber-orange fire palette (never blows out to solid white)
    vec3 flameCol = mix(vec3(0.92, 0.26, 0.04), vec3(1.0, 0.66, 0.16), clamp(flameMask * 1.9, 0.0, 1.0));

    // Warm ambient firelight bounce spilling rightward onto floor & Ma's apron
    vec2 glowCenter = vec2(138.0, 266.0);
    float hDist = length((r - glowCenter) / vec2(150.0, 118.0));
    float hearthHalo = exp(-hDist * 2.2) * 0.24 * uFire * uFlicker;
    vec3 hearthCol = vec3(1.0, 0.52, 0.16) * hearthHalo;

    // 2. Popping bright orange sparks rising into the chimney flue above the fireplace
    float sparks = 0.0;
    float inFlue = smoothstep(56.0, 8.0, abs(r.x - 120.0))
                 * smoothstep(286.0, 244.0, r.y)
                 * (1.0 - smoothstep(138.0, 74.0, r.y));
    vec2 sg1 = vec2((r.x - 120.0) * 0.068, (278.0 - r.y) * 0.042 - uTime * 2.7);
    float r1 = hash21(floor(sg1));
    vec2 f1 = fract(sg1) - 0.5 - (vec2(r1, fract(r1 * 17.3)) - 0.5) * 0.55;
    sparks += smoothstep(0.16, 0.03, length(f1)) * step(0.84, r1) * inFlue;

    vec2 sg2 = vec2((r.x - 122.0) * 0.092, (278.0 - r.y) * 0.056 - uTime * 3.9);
    float r2 = hash21(floor(sg2));
    vec2 f2 = fract(sg2) - 0.5 - (vec2(r2, fract(r2 * 9.7)) - 0.5) * 0.5;
    sparks += smoothstep(0.14, 0.02, length(f2)) * step(0.88, r2) * inFlue * 0.85;
    sparks *= uFire;

    // 3. Curling translucent oat-pot steam plumes rising ABOVE the pot rim (y = 208 .. 108)
    vec2 potRim = vec2(120.0, 208.0);
    float upPot = potRim.y - r.y;
    float potBand = exp(-pow((r.x - potRim.x) / (26.0 + max(0.0, upPot) * 0.34), 2.0) * 2.1)
                  * smoothstep(-4.0, 14.0, upPot)
                  * (1.0 - smoothstep(56.0, 108.0, upPot));
    float potNoise = fbm(vec2((r.x - potRim.x) * 0.042 + sin(upPot * 0.05 - uTime * 1.1) * 0.55, upPot * 0.028 - uTime * 0.82));
    float potSteam = smoothstep(0.34, 0.74, potNoise) * potBand * 0.28 * uSteam;

    // 4. Soft golden morning window sunbeam slanting rightward across the kitchen
    vec2 winOrigin = vec2(358.0, 106.0);
    vec2 wRel = r - winOrigin;
    float wAng = 0.34;
    vec2 wb = vec2(wRel.x * cos(wAng) - wRel.y * sin(wAng), wRel.x * sin(wAng) + wRel.y * cos(wAng));
    float winBeam = exp(-pow(wb.x / (92.0 + max(0.0, wb.y) * 0.36), 2.0) * 2.2)
                  * smoothstep(-10.0, 24.0, wb.y)
                  * (1.0 - smoothstep(170.0, 290.0, wb.y)) * 0.14;

    vec3 steamCol = mix(vec3(0.96, 0.92, 0.86), vec3(1.0, 0.84, 0.62), 0.32);
    vec3 col = hearthCol
             + flameCol * flameMask
             + vec3(1.0, 0.82, 0.38) * sparks * 1.15
             + steamCol * potSteam
             + vec3(1.0, 0.92, 0.70) * winBeam;

    float alpha = clamp(
      hearthHalo * 0.58 +
      flameMask * 0.52 +
      sparks * 0.86 +
      potSteam * 0.68 +
      winBeam * 0.52,
      0.0,
      0.66
    );
    alpha *= mix(1.0, 1.12, uSilhouette);
    gl_FragColor = vec4(col, alpha);
  }
`;
