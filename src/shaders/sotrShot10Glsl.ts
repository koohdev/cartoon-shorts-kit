/**
 * Custom GLSL Fragment Shaders for 50th Hunger Games Shot 10:
 * Warm pale-dawn morning light pouring through crooked paned glass inside
 * the cramped wooden Abernathy house in District 12, illuminating floating
 * dust motes and soft golden haze.
 *
 * Kept in its own focused module so `sotrGlsl.ts` stays strictly under 24 KB.
 */
export const SHOT10_SUNBEAM_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uDawn;
  uniform float uDraft;
  uniform float uSilhouette;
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
      p = p * 2.04 + vec2(5.1, 3.7);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;

    // Window sits on the upper-left wall (u ~ 0.06..0.34, v ~ 0.36..0.88 in GL UV where v=1 is top)
    // Diagonal warm dawn shaft pouring down-right across bed, quilt, and Haymitch's boots
    vec2 origin = vec2(0.16, 0.72);
    vec2 rel = uv - origin;
    // Rotate coordinate into beam space pointing toward (0.72, 0.08)
    float angle = -0.68;
    float ca = cos(angle);
    float sa = sin(angle);
    vec2 b = vec2(rel.x * ca - rel.y * sa, rel.x * sa + rel.y * ca);

    float along = b.x;
    float spread = 0.14 + max(0.0, along) * 0.42;
    float mainShaft = exp(-pow(b.y / spread, 2.0) * 2.2)
                    * smoothstep(-0.08, 0.08, along)
                    * (1.0 - smoothstep(0.62, 1.08, along));

    // Subtle paned mullion shadow stripes slicing the volumetric shaft
    float paneBars = 0.76 + 0.24 * sin((b.y / max(0.12, spread)) * 11.5);
    float dustHaze = fbm(vec2(uv.x * 3.8 - uTime * 0.06 * uDraft, uv.y * 3.2 - uTime * 0.04));

    float shaftAlpha = mainShaft * paneBars * (0.68 + dustHaze * 0.46) * 0.34 * uDawn;

    // Soft pale-rose/amber morning mist bloom around the window sill itself
    float winDist = length((uv - vec2(0.19, 0.62)) * vec2(1.4, 1.0));
    float winBloom = exp(-winDist * 3.2) * 0.24 * uDawn;

    // Illuminated swirling dust motes suspended ONLY inside the sunbeam
    vec2 g1 = uv * vec2(26.0, 16.0) + vec2(-uTime * 0.18 * uDraft, -uTime * 0.24);
    float r1 = hash21(floor(g1));
    vec2 f1 = fract(g1) - 0.5 - (vec2(r1, fract(r1 * 13.7)) - 0.5) * 0.5;
    float m1 = smoothstep(0.13, 0.02, length(f1)) * step(0.84, r1) * (0.35 + mainShaft * 1.9);

    vec2 g2 = uv * vec2(44.0, 26.0) + vec2(uTime * 0.11 * uDraft, -uTime * 0.16);
    float r2 = hash21(floor(g2));
    vec2 f2 = fract(g2) - 0.5 - (vec2(r2, fract(r2 * 7.3)) - 0.5) * 0.45;
    float m2 = smoothstep(0.15, 0.02, length(f2)) * step(0.89, r2) * (0.25 + mainShaft * 1.6);

    float motes = (m1 * 0.85 + m2 * 0.62) * uDawn;

    // Warm morning shadow-corner vignette deepening the cracked timber walls
    vec2 edgeD = uv - vec2(0.36, 0.52);
    float vig = smoothstep(0.45, 0.92, length(edgeD * vec2(1.15, 1.0))) * 0.16;

    vec3 dawnCol = mix(vec3(1.0, 0.82, 0.56), vec3(1.0, 0.94, 0.80), clamp(mainShaft * 1.3 + winBloom, 0.0, 1.0));
    vec3 col = dawnCol * (shaftAlpha + winBloom) + vec3(1.0, 0.96, 0.82) * motes;
    col = mix(col, vec3(0.06, 0.04, 0.03), vig * (1.0 - shaftAlpha));

    float alpha = clamp(shaftAlpha * 0.72 + winBloom * 0.55 + motes * 0.72 + vig * 0.45, 0.0, 0.68);
    // Keep glow crisp in Silhouette mode
    alpha *= mix(1.0, 1.12, uSilhouette);
    gl_FragColor = vec4(col, alpha);
  }
`;
