/**
 * Custom GLSL Fragment Shader for 50th Hunger Games Shot 17 (Crowded Dusty Reaping Street):
 *   - Darkening overcast cool ash-blue sky wash conveying reaping morning dread
 *   - Drifting layered grey road dust kicked up along the street by 56+ marching boots
 *   - Subtle cool-warm intimacy halo gently separating Haymitch & Lenore Dove
 */
export const SHOT17_OVERCAST_DUST_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uDust;
  uniform float uOvercast;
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
    float v = 0.58 * noise2(p);
    p = p * 2.08 + vec2(2.7, 1.9);
    v += 0.32 * noise2(p);
    return v;
  }

  vec2 toStageCoords(vec2 uv) {
    vec2 screenPx = vec2(uv.x * 686.0, (1.0 - uv.y) * 386.0);
    return (screenPx - vec2(uCamTx, uCamTy)) / max(uCamScale, 0.2);
  }

  void main() {
    vec2 r = toStageCoords(vUv);

    // 1. Darkening overcast ash-slate sky band overhead
    float skyBand = smoothstep(225.0, 10.0, r.y);
    float cloudN = fbm(vec2(r.x * 0.008 - uTime * 0.08, r.y * 0.018));
    vec3 overcastCol = mix(vec3(0.14, 0.17, 0.22), vec3(0.08, 0.10, 0.14), cloudN);
    float overcastAlpha = skyBand * (0.28 + 0.22 * cloudN) * clamp(uOvercast, 0.2, 1.8);

    // 2. Drifting fine grey road dust kicked up along lower half by marching boots
    float dustBand = smoothstep(195.0, 325.0, r.y) * (1.0 - smoothstep(355.0, 392.0, r.y));
    float dN = fbm(vec2(r.x * 0.016 - uTime * 0.34, r.y * 0.025 + uTime * 0.08));
    float dustMask = smoothstep(0.28, 0.78, dN) * dustBand * 0.42 * clamp(uDust, 0.1, 1.8);
    vec3 dustCol = vec3(0.56, 0.54, 0.52) * dustMask;

    // 3. Soft fleeting dust motes suspended in street air
    float motes = 0.0;
    vec2 g = vec2(vUv.x * 34.0 - uTime * 0.45, vUv.y * 20.0 - uTime * 0.12);
    float h = hash21(floor(g));
    vec2 f = fract(g) - 0.5 - (vec2(h, fract(h * 14.9)) - 0.5) * 0.5;
    motes += smoothstep(0.11, 0.02, length(f)) * step(0.84, h) * 0.45 * clamp(uDust, 0.2, 1.8);
    vec3 moteCol = vec3(0.76, 0.74, 0.70) * motes;

    // 4. Subtle quiet emotional focus vignette around Haymitch & Lenore Dove
    float heroDist = length((r - vec2(343.0, 265.0)) / vec2(150.0, 115.0));
    float focusGlow = exp(-heroDist * 2.2) * 0.11;
    vec3 focusCol = vec3(0.95, 0.80, 0.56) * focusGlow;

    vec3 col = overcastCol * overcastAlpha + dustCol + moteCol + focusCol;
    float alpha = clamp(overcastAlpha * 0.68 + dustMask * 0.74 + motes * 0.48 + focusGlow * 0.42, 0.0, 0.58);
    alpha *= mix(1.0, 1.15, uSilhouette);
    gl_FragColor = vec4(col, alpha);
  }
`;
