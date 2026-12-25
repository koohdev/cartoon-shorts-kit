/**
 * Custom GLSL Fragment Shader for 50th Hunger Games Shot 15:
 * Golden-Hour Wildflower Meadow Outside District 12.
 * Follows docs/ENV_25D_ROOM_AND_EXTERIOR_SPEC.md:
 *   - Soft radial golden-hour upper-right sun bloom
 *   - Diagonal willow-canopy god-ray shafts sweeping across Haymitch & Lenore Dove
 *   - Layered drifting fbm() golden valley mist softening the distant 2.5D hillside houses
 *   - Subtle sunlit pollen motes strictly suspended inside the active god-ray light cones
 *     (zero evenly scattered confetti dots across the sky)
 */
export const SHOT15_MEADOW_SUNLIGHT_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uSun;
  uniform float uBreeze;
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
    for (int i = 0; i < 3; i++) {
      v += a * noise2(p);
      p = p * 2.07 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    vec2 sunOrigin = vec2(0.80, 0.86);
    vec2 toFrag = uv - sunOrigin;

    // 1. Soft radial golden-hour sun bloom near upper-right horizon
    float dSun = length(toFrag * vec2(0.95, 1.15));
    float bloom = exp(-dSun * 2.75) * 0.24 * uSun;

    // 2. Diagonal willow-canopy god rays sweeping softly down-left
    float ang = atan(toFrag.y, toFrag.x);
    float raySweep = sin(ang * 12.0 + uTime * 0.11 * uBreeze) * 0.5 + 0.5;
    float rayDetail = sin(ang * 21.0 - uTime * 0.07) * 0.5 + 0.5;
    float rayBand = pow(raySweep * 0.65 + rayDetail * 0.35, 2.5);
    float rayEnv = smoothstep(1.02, 0.14, dSun) * smoothstep(0.08, 0.28, uv.y);
    float godRays = rayBand * rayEnv * 0.21 * uSun;

    // 3. Layered drifting fbm() golden valley mist softening the distant hill crest
    float mistBand = exp(-pow((uv.y - 0.52) / 0.14, 2.0));
    float mistNoise = fbm(vec2(uv.x * 4.2 - uTime * 0.055 * uBreeze, uv.y * 3.6));
    float valleyHaze = mistBand * mistNoise * 0.18 * uSun;

    // 4. Subtle pollen motes strictly suspended inside the active god-ray cones
    vec2 grid = vec2(uv.x * 28.0 - uTime * 0.26 * uBreeze, uv.y * 16.0 - uTime * 0.05);
    vec2 id = floor(grid);
    float r = hash21(id);
    vec2 f = fract(grid) - 0.5 - (vec2(r, fract(r * 17.3)) - 0.5) * 0.44;
    float moteDot = smoothstep(0.11, 0.015, length(f)) * step(0.88, r);
    float rayMask = smoothstep(0.03, 0.14, godRays + bloom * 0.4);
    float motes = moteDot * rayMask * (0.55 + 0.45 * sin(uTime * 2.2 + r * 20.0)) * uSun;

    // 5. Gentle sunlit amber warmth along top edge
    vec2 edge = (uv - 0.5) * vec2(1.35, 1.5);
    float warmVig = clamp(dot(edge, edge) - 0.42, 0.0, 0.48) * 0.13;

    vec3 sunCol = vec3(1.0, 0.87, 0.54);
    vec3 rayCol = vec3(1.0, 0.93, 0.70);
    vec3 hazeCol = vec3(1.0, 0.91, 0.72);
    vec3 moteCol = vec3(1.0, 0.97, 0.84);

    vec3 col = sunCol * bloom
             + rayCol * godRays
             + hazeCol * valleyHaze
             + moteCol * motes * 0.75
             + vec3(0.20, 0.13, 0.04) * warmVig;

    float alpha = clamp(
      bloom * 0.56 +
      godRays * 0.52 +
      valleyHaze * 0.48 +
      motes * 0.52 +
      warmVig * 0.35,
      0.0,
      0.40
    );

    alpha *= mix(1.0, 1.1, uSilhouette);
    gl_FragColor = vec4(col, alpha);
  }
`;
