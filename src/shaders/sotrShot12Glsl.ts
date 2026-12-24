/**
 * Custom GLSL Fragment Shader for 50th Hunger Games Shot 12:
 * Moody Coal Mine Fire Flashback (District 12 Shaft 4):
 *   - Camera-locked roaring orange-crimson flames whipping out of the dark collapsed shaft
 *   - Heavy billowing black coal smoke rolling upward across dark grey storm clouds
 *   - Warm orange fire bounce illuminating timber, hillside, and smoke undersides
 *   - Swirling thick black soot flecks & glowing flying burning wood splinters
 */
export const SHOT12_MINE_FIRE_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uFire;
  uniform float uSmoke;
  uniform float uSurge;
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
      p = p * 2.08 + vec2(3.7, 2.3);
      a *= 0.5;
    }
    return v;
  }

  vec2 toMineCoords(vec2 uv) {
    vec2 screenPx = vec2(uv.x * 686.0, (1.0 - uv.y) * 386.0);
    return (screenPx - vec2(uCamTx, uCamTy)) / max(uCamScale, 0.2);
  }

  void main() {
    vec2 r = toMineCoords(vUv);

    // 1. Stormy moody overcast sky tint (shifts upper backdrop toward charcoal ash)
    float skyBand = smoothstep(245.0, 20.0, r.y);
    vec3 stormTint = vec3(0.06, 0.065, 0.085);
    float stormAlpha = skyBand * 0.44 * (0.7 + 0.3 * uSmoke);

    // 2. Roaring tunnel flames whipping OUT of the dark timber mine shaft portal at (164, 240)
    vec2 shaftCenter = vec2(162.0, 246.0);
    vec2 fr = (r - shaftCenter) * vec2(1.0 / 68.0, -1.0 / 88.0);
    float nF = fbm(vec2(fr.x * 4.4 - uTime * 1.4, fr.y * 3.8 - uTime * 4.6));
    float flareEnv = exp(-pow(fr.x / (0.66 + max(0.0, fr.y) * 0.62), 2.0) * 1.7)
                   * smoothstep(-0.34, 0.05, fr.y)
                   * (1.0 - smoothstep(0.32, 1.05 + nF * 0.28, fr.y));
    float flameMask = smoothstep(0.24, 0.72, flareEnv + nF * flareEnv * 0.85)
                    * clamp(uSurge, 0.3, 1.7) * 0.56;
    vec3 flameCol = mix(vec3(0.92, 0.22, 0.03), vec3(1.0, 0.68, 0.16), clamp(flameMask * 1.45, 0.0, 1.0));

    // Warm orange firelight spilling rightward across mud puddles & rescue miners
    float haloDist = length((r - vec2(195.0, 248.0)) / vec2(215.0, 145.0));
    float fireHalo = exp(-haloDist * 2.15) * 0.30 * uFire;
    vec3 haloCol = vec3(1.0, 0.44, 0.12) * fireHalo;

    // 3. Heavy black coal smoke belching upward and drifting rightward from portal mouth
    vec2 smokeOrigin = vec2(166.0, 200.0);
    float upS = smokeOrigin.y - r.y;
    float windX = (r.x - smokeOrigin.x) - max(0.0, upS) * 0.82;
    float smokeEnv = exp(-pow(windX / (58.0 + max(0.0, upS) * 0.72), 2.0) * 1.25)
                   * smoothstep(-26.0, 18.0, upS)
                   * (1.0 - smoothstep(155.0, 265.0, upS));
    float sNoise = fbm(vec2(windX * 0.022 - uTime * 0.55, upS * 0.024 - uTime * 1.05));
    float smokeMask = smoothstep(0.20, 0.68, sNoise) * smokeEnv * 0.84 * uSmoke;
    // Orange under-lit smoke belly near portal transitioning into thick coal black overhead
    float smokeLit = smoothstep(115.0, 6.0, upS) * uFire * 0.58;
    vec3 smokeCol = mix(vec3(0.03, 0.03, 0.04), vec3(0.66, 0.22, 0.05), smokeLit);

    // 4. Flying burning wood splinters & fiery embers drifting across the frame
    float sparks = 0.0;
    vec2 sg = vec2(vUv.x * 36.0 - uTime * 2.8, vUv.y * 22.0 - uTime * 1.9);
    float r1 = hash21(floor(sg));
    vec2 f1 = fract(sg) - 0.5 - (vec2(r1, fract(r1 * 13.7)) - 0.5) * 0.5;
    sparks += smoothstep(0.15, 0.02, length(f1)) * step(0.84, r1) * uFire;

    vec2 sg2 = vec2(vUv.x * 52.0 - uTime * 4.2, vUv.y * 30.0 - uTime * 2.7);
    float r2 = hash21(floor(sg2));
    vec2 f2 = fract(sg2) - 0.5 - (vec2(r2, fract(r2 * 19.1)) - 0.5) * 0.5;
    sparks += smoothstep(0.12, 0.02, length(f2)) * step(0.89, r2) * uFire * 0.85;

    // Combine layers with moody smoke opacity over flames & crisp ember pop
    vec3 col = stormTint * stormAlpha
             + haloCol
             + flameCol * flameMask
             + smokeCol * smokeMask
             + vec3(1.0, 0.66, 0.18) * sparks * 1.15;

    float alpha = clamp(
      stormAlpha * 0.72 +
      fireHalo * 0.56 +
      flameMask * 0.68 +
      smokeMask * 0.78 +
      sparks * 0.88,
      0.0,
      0.78
    );
    alpha *= mix(1.0, 1.08, uSilhouette);
    gl_FragColor = vec4(col, alpha);
  }
`;
