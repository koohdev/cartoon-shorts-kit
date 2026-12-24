/**
 * Custom GLSL Fragment Shader for 50th Hunger Games Shot 12:
 * Moody Coal Mine Fire Flashback (District 12 Shaft 4):
 *   - Camera-locked roaring orange-amber flames whipping out of the 2.5D recessed shaft
 *   - Heavy billowing black coal smoke rolling upward with warm orange under-lighting
 *   - Reused Shot 10 atmospheric dust haze & warm dust motes suspended ONLY inside
 *     the firelight glow cone (replacing scattered red/yellow confetti dots)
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
      p = p * 2.06 + vec2(4.7, 3.1);
      a *= 0.5;
    }
    return v;
  }

  vec2 toMineCoords(vec2 uv) {
    vec2 screenPx = vec2(uv.x * 686.0, (1.0 - uv.y) * 386.0);
    return (screenPx - vec2(uCamTx, uCamTy)) / max(uCamScale, 0.2);
  }

  void main() {
    vec2 uv = vUv;
    vec2 r = toMineCoords(uv);

    // 1. Stormy moody overcast sky tint (shifts upper backdrop toward charcoal ash)
    float skyBand = smoothstep(250.0, 18.0, r.y);
    vec3 stormTint = vec3(0.055, 0.06, 0.08);
    float stormAlpha = skyBand * 0.42 * (0.7 + 0.3 * uSmoke);

    // 2. Roaring tunnel flames whipping OUT of the 2.5D timber mine shaft portal at (162, 246)
    vec2 shaftCenter = vec2(162.0, 248.0);
    vec2 fr = (r - shaftCenter) * vec2(1.0 / 64.0, -1.0 / 82.0);
    float nF = fbm(vec2(fr.x * 4.2 - uTime * 1.3, fr.y * 3.6 - uTime * 4.4));
    float flareEnv = exp(-pow(fr.x / (0.62 + max(0.0, fr.y) * 0.56), 2.0) * 1.85)
                   * smoothstep(-0.30, 0.06, fr.y)
                   * (1.0 - smoothstep(0.30, 0.96 + nF * 0.26, fr.y));
    float flameMask = smoothstep(0.26, 0.72, flareEnv + nF * flareEnv * 0.80)
                    * clamp(uSurge, 0.3, 1.65) * 0.52;
    vec3 flameCol = mix(vec3(0.90, 0.24, 0.04), vec3(1.0, 0.72, 0.24), clamp(flameMask * 1.5, 0.0, 1.0));

    // 3. Soft diagonal firelight dust cone sweeping from shaft portal across mud & miners
    //    (Adapted directly from Shot 10's sotrShot10Glsl.ts sunbeam + dustHaze pattern)
    vec2 coneOrigin = vec2(164.0, 244.0);
    vec2 rel = r - coneOrigin;
    float coneAng = 0.20;
    vec2 b = vec2(rel.x * cos(coneAng) - rel.y * sin(coneAng), rel.x * sin(coneAng) + rel.y * cos(coneAng));
    float spread = 58.0 + max(0.0, b.x) * 0.38;
    float fireCone = exp(-pow(b.y / spread, 2.0) * 2.0)
                   * smoothstep(-48.0, 32.0, b.x)
                   * (1.0 - smoothstep(280.0, 480.0, b.x));
    float dustHaze = fbm(vec2(uv.x * 3.8 - uTime * 0.08, uv.y * 3.2 - uTime * 0.05));
    float hazeAlpha = fireCone * (0.58 + dustHaze * 0.48) * 0.26 * uFire;
    vec3 hazeCol = mix(vec3(0.95, 0.48, 0.16), vec3(1.0, 0.80, 0.46), dustHaze * 0.65);

    // 4. Heavy black coal smoke belching upward and drifting rightward from portal mouth
    vec2 smokeOrigin = vec2(166.0, 200.0);
    float upS = smokeOrigin.y - r.y;
    float windX = (r.x - smokeOrigin.x) - max(0.0, upS) * 0.84;
    float smokeEnv = exp(-pow(windX / (56.0 + max(0.0, upS) * 0.72), 2.0) * 1.25)
                   * smoothstep(-24.0, 18.0, upS)
                   * (1.0 - smoothstep(155.0, 265.0, upS));
    float sNoise = fbm(vec2(windX * 0.022 - uTime * 0.50, upS * 0.024 - uTime * 0.96));
    float smokeMask = smoothstep(0.20, 0.68, sNoise) * smokeEnv * 0.82 * uSmoke;
    float smokeLit = smoothstep(115.0, 8.0, upS) * uFire * 0.52;
    vec3 smokeCol = mix(vec3(0.03, 0.03, 0.04), vec3(0.62, 0.23, 0.06), smokeLit);

    // 5. Atmospheric floating dust motes (EXACT Shot 10 palette & density, gated strictly by fireCone)
    //    NO red/yellow dots spamming the dark sky!
    vec2 g1 = uv * vec2(26.0, 16.0) + vec2(-uTime * 0.18, -uTime * 0.22);
    float r1 = hash21(floor(g1));
    vec2 f1 = fract(g1) - 0.5 - (vec2(r1, fract(r1 * 13.7)) - 0.5) * 0.5;
    float m1 = smoothstep(0.11, 0.02, length(f1)) * step(0.86, r1) * fireCone * 1.45;

    vec2 g2 = uv * vec2(42.0, 25.0) + vec2(uTime * 0.10, -uTime * 0.14);
    float r2 = hash21(floor(g2));
    vec2 f2 = fract(g2) - 0.5 - (vec2(r2, fract(r2 * 7.3)) - 0.5) * 0.45;
    float m2 = smoothstep(0.12, 0.02, length(f2)) * step(0.90, r2) * fireCone * 1.15;

    float dustMotes = (m1 * 0.72 + m2 * 0.48) * clamp(uFire, 0.4, 1.5);
    vec3 dustCol = vec3(0.98, 0.88, 0.68);

    // Subtle soft edge vignette grounding the smoky mine yard
    float vig = smoothstep(0.48, 0.94, length((uv - vec2(0.42, 0.52)) * vec2(1.12, 1.0))) * 0.16;

    vec3 col = stormTint * stormAlpha
             + hazeCol * hazeAlpha
             + flameCol * flameMask
             + smokeCol * smokeMask
             + dustCol * dustMotes;
    col = mix(col, vec3(0.04, 0.03, 0.03), vig * (1.0 - flameMask));

    float alpha = clamp(
      stormAlpha * 0.70 +
      hazeAlpha * 0.62 +
      flameMask * 0.66 +
      smokeMask * 0.78 +
      dustMotes * 0.58 +
      vig * 0.42,
      0.0,
      0.76
    );
    alpha *= mix(1.0, 1.08, uSilhouette);
    gl_FragColor = vec4(col, alpha);
  }
`;
