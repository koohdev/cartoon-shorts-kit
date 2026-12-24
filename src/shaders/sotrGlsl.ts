/**
 * Custom GLSL Shaders & Object-Oriented Software-WebGL-Safe Factory
 * for 50th Hunger Games Shot 2 (Flint Sparks, Forest Mist, Azure HDRI Cliff Force Field)
 * and Shot 3 (Stormy District 12 HDRI Rain Sky, Window Glass Rain Streaks & Lamp Volumetric Glow).
 */

export const SOTR_QUAD_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

/**
 * Shared GLSL noise & HDRI sky helpers injected into Shot 2 & Shot 3 fragment shaders.
 */
const GLSL_NOISE_LIB = /* glsl */ `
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
      p = p * 2.03 + vec2(6.3, 4.1);
      a *= 0.5;
    }
    return v;
  }

  // Hexagonal distance field for Capitol arena force field wall
  vec2 hexDist(vec2 p) {
    const vec2 s = vec2(1.0, 1.7320508);
    vec4 hC = floor(vec4(p, p - vec2(0.5, 1.0)) / s.xyxy) + 0.5;
    vec4 h = vec4(p - hC.xy * s, p - (hC.zw + 0.5) * s);
    return dot(h.xy, h.xy) < dot(h.zw, h.zw) ? h.xy : h.zw;
  }
`;

/**
 * Shot 2 Multi-Cut Custom GLSL Fragment Shader:
 *   uCut = 0 (Fuse): Warm incandescent flint spark glow, rising embers, dark soil haze
 *   uCut = 1 (Squirrels): Sun-dappled forest canopy mist, drifting spores & golden slash glow
 *   uCut = 2 (Force Field): Vibrant HDRI azure sky glow + animated hexagonal blue force-field ripple
 */
export const SHOT2_FX_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uCut;
  uniform float uFx;
  uniform float uSpark;
  uniform float uFieldGlow;
  uniform float uImpactT;
  varying vec2 vUv;

  ${GLSL_NOISE_LIB}

  void main() {
    vec2 uv = vUv;
    vec3 col = vec3(0.0);
    float alpha = 0.0;

    if (uCut < 0.5) {
      // CUT 1: Flint sparking copper fuse close-up
      vec2 origin = vec2(0.49, 0.43);
      vec2 d = (uv - origin) * vec2(1.77, 1.0);
      float dist = length(d);

      float emberGlow = exp(-dist * 3.8) * (0.38 + uSpark * 0.85) * uFx;
      float flare = exp(-dist * 11.5) * uSpark * uFx;
      float haze = fbm(uv * 5.0 - vec2(uTime * 0.4, uTime * 0.55));
      float smoke = smoothstep(0.32, 0.85, haze) * exp(-dist * 2.2) * 0.34;

      col += mix(vec3(0.95, 0.30, 0.05), vec3(1.0, 0.88, 0.48), clamp(flare * 1.4, 0.0, 1.0)) * emberGlow;
      col += vec3(1.0, 0.96, 0.78) * flare * 1.1;
      col += vec3(0.38, 0.22, 0.14) * smoke;
      alpha = clamp(emberGlow * 0.55 + flare * 0.85 + smoke * 0.45, 0.0, 0.9);
    } else if (uCut < 1.5) {
      // CUT 2: Forest sunlight shafts & swirling golden spore dust
      float ray = sin((uv.x * 7.5 + uv.y * 3.4) + uTime * 0.25) * 0.5 + 0.5;
      float shafts = pow(ray, 3.0) * smoothstep(0.0, 0.95, uv.y) * smoothstep(0.95, 0.15, uv.x) * 0.24;
      float mistN = fbm(vec2(uv.x * 4.5 + uTime * 0.22, uv.y * 3.0 - uTime * 0.08));
      float mist = smoothstep(0.35, 0.82, mistN) * (1.0 - uv.y * 0.65) * 0.28;

      // Subtle glowing slash sweep around center
      vec2 sd = (uv - vec2(0.52, 0.47)) * vec2(1.77, 1.0);
      float arc = exp(-abs(length(sd) - 0.32) * 28.0) * smoothstep(-0.2, 0.35, sd.x) * 0.22 * uFx;

      col += vec3(0.92, 0.95, 0.74) * shafts;
      col += vec3(0.30, 0.54, 0.42) * mist;
      col += vec3(1.0, 0.82, 0.34) * arc;
      alpha = clamp(shafts * 0.72 + mist * 0.62 + arc * 0.75, 0.0, 0.65);
    } else {
      // CUT 3: Shimmering Blue Hexagonal Cliff Force Field Wall + Ripple Shockwave
      vec2 impact = vec2(544.0 / 686.0, (386.0 - 176.0) / 386.0);
      vec2 d = (uv - impact) * vec2(686.0 / 386.0, 1.0);
      float dist = length(d);

      // Wall occupies right edge curving diagonally from x=0.69..1.0
      float wallEdge = smoothstep(0.66, 0.77, uv.x + (uv.y - 0.5) * 0.08);
      vec2 hexUv = vec2(uv.x * 24.0 + uTime * 0.06, uv.y * 14.0);
      vec2 hd = hexDist(hexUv);
      float edgeDist = max(abs(hd.x), abs(hd.x) * 0.5 + abs(hd.y) * 0.866);
      float hexGrid = smoothstep(0.41, 0.49, edgeDist);

      // Concentric ripple wave expanding off the axe impact
      float rippleR = 0.06 + uImpactT * 0.68;
      float rippleRing = exp(-pow((dist - rippleR) * 22.0, 2.0)) * (1.0 - uImpactT * 0.65) * uFieldGlow;
      float innerRing = exp(-pow((dist - rippleR * 0.55) * 26.0, 2.0)) * (1.0 - uImpactT * 0.5) * uFieldGlow;
      float impactCore = exp(-dist * 7.5) * uFieldGlow * 1.1;

      // Subtle atmospheric plasma shimmer across the invisible wall
      float shim = fbm(vec2(uv.x * 8.0 - uTime * 0.4, uv.y * 6.0 + uTime * 0.5));
      float wallAlpha = wallEdge * (0.14 + hexGrid * 0.34 + shim * 0.14) * (0.45 + uFieldGlow * 0.7);
      float pulseAlpha = (rippleRing * 0.85 + innerRing * 0.55 + impactCore * 0.92) * (0.35 + wallEdge * 0.65);

      vec3 cyan = vec3(0.22, 0.80, 1.0);
      vec3 coreWhite = vec3(0.86, 0.97, 1.0);
      col += cyan * (wallAlpha * 0.95 + rippleRing * 0.85 + innerRing * 0.65);
      col += coreWhite * (impactCore * 0.95 + hexGrid * wallEdge * rippleRing * 0.75);
      alpha = clamp((wallAlpha + pulseAlpha) * uFx * 0.78, 0.0, 0.88);
    }

    gl_FragColor = vec4(col, alpha);
  }
`;

/**
 * Shot 3 Exterior Storm GLSL Fragment Shader:
 * Rendered STRICTLY BEHIND the kitchen wall & window cutout (`shaderBehindBackdrop`),
 * so pouring rain streaks, distant storm fog, subtle lightning sheen, and wind-blown mist
 * can NEVER overlap the wooden window mullions, curtains, sill, or interior room!
 */
export const SHOT3_FX_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uRain;
  uniform float uLampWarmth;
  uniform float uLampFlicker;
  uniform float uShowRain;
  varying vec2 vUv;

  ${GLSL_NOISE_LIB}

  void main() {
    vec2 uv = vUv;
    vec3 col = vec3(0.0);
    float alpha = 0.0;

    if (uShowRain > 0.01) {
      // Deep moody stormy overcast wash behind the window glass
      float stormCloud = fbm(vec2(uv.x * 3.6 + uTime * 0.09, uv.y * 3.2 - uTime * 0.03));
      float lightning = pow(max(0.0, sin(uTime * 0.72) * sin(uTime * 1.9 + 1.1)), 18.0) * 0.22;
      col += mix(vec3(0.08, 0.14, 0.22), vec3(0.24, 0.36, 0.50), stormCloud) + vec3(0.55, 0.72, 0.95) * lightning;
      alpha += (0.28 + stormCloud * 0.18 + lightning * 0.5) * uRain;

      // Layer 1: crisp fast slanted pouring rain streaks outside
      vec2 rUv1 = vec2(uv.x * 74.0 + uv.y * 13.0, uv.y * 10.5 + uTime * 5.2);
      float streak1 = smoothstep(0.83, 0.99, hash21(floor(rUv1))) *
                      smoothstep(0.16, 0.02, abs(fract(rUv1.x) - 0.5));
      // Layer 2: heavier closer wind-driven rain streaks
      vec2 rUv2 = vec2(uv.x * 46.0 + uv.y * 9.0 + 4.7, uv.y * 7.2 + uTime * 3.8);
      float streak2 = smoothstep(0.86, 0.99, hash21(floor(rUv2))) *
                      smoothstep(0.20, 0.02, abs(fract(rUv2.x) - 0.5));
      // Layer 3: distant fine mist-rain curtain
      vec2 rUv3 = vec2(uv.x * 112.0 + uv.y * 16.0 - 2.3, uv.y * 15.0 + uTime * 6.4);
      float streak3 = smoothstep(0.88, 0.99, hash21(floor(rUv3))) *
                      smoothstep(0.22, 0.03, abs(fract(rUv3.x) - 0.5));

      // Drifting blue-grey exterior mist banks near ridge horizon
      float extMist = fbm(vec2(uv.x * 5.2 + uTime * 0.16, uv.y * 4.2)) * smoothstep(0.85, 0.28, uv.y) * 0.24;

      float rainSum = clamp((streak1 * 0.62 + streak2 * 0.48 + streak3 * 0.34) * uRain, 0.0, 0.95);
      col += vec3(0.68, 0.84, 0.98) * rainSum * 0.85;
      col += vec3(0.38, 0.54, 0.72) * extMist * uRain;
      alpha += rainSum * 0.74 + extMist * 0.36;
    }

    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.88));
  }
`;

/**
 * Shot 4 Overcast District 12 GLSL Fragment Shader:
 * Fast-shifting stormy grey Appalachian cloud bands, diffused silver sunlight shafts,
 * cold coal-valley mist curling behind rooftops, and subtle crosswind ash/drizzle veil.
 */
export const SHOT4_FX_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uWind;
  uniform float uSmoke;
  uniform float uCloudShift;
  varying vec2 vUv;

  ${GLSL_NOISE_LIB}

  void main() {
    vec2 uv = vUv;

    // Fast-shifting layered grey Appalachian clouds overhead
    float c1 = fbm(vec2(uv.x * 3.8 + uTime * 0.24 * uWind + uCloudShift, uv.y * 2.4));
    float c2 = fbm(vec2(uv.x * 6.5 - uTime * 0.14 * uWind + uCloudShift * 0.5, uv.y * 3.8 + 1.7));
    float cloudBand = smoothstep(0.28, 0.85, c1 * 0.65 + c2 * 0.35) * smoothstep(0.25, 0.92, uv.y);

    // Subtle diffused silver overcast shafts slanting across Justice Building
    float ray = sin((uv.x * 6.2 + uv.y * 2.8) + uTime * 0.12 * uWind) * 0.5 + 0.5;
    float shafts = pow(ray, 4.0) * smoothstep(0.18, 0.95, uv.y) * 0.14;

    // Valley coal mist hovering along distant ridges and square horizon
    float mistN = fbm(vec2(uv.x * 4.4 + uTime * 0.18 * uWind, uv.y * 3.2 - uTime * 0.04));
    float valleyMist = smoothstep(0.26, 0.82, mistN) * exp(-pow((uv.y - 0.44) * 3.6, 2.0)) * 0.36 * uSmoke;

    // Ambient grey overcast tint unifying roofs, brick square & distant ridges
    vec3 skyGrey = mix(vec3(0.22, 0.25, 0.30), vec3(0.54, 0.57, 0.62), c1);
    vec3 col = skyGrey * (0.45 + cloudBand * 0.62);
    col += vec3(0.76, 0.78, 0.82) * shafts;
    col += vec3(0.46, 0.49, 0.53) * valleyMist;

    float alpha = clamp(0.28 * smoothstep(0.32, 0.9, uv.y) + cloudBand * 0.52 + shafts * 0.42 + valleyMist * 0.68, 0.0, 0.84);
    gl_FragColor = vec4(col, alpha);
  }
`;

export const SHOT5_FX_FRAG = `
  precision mediump float;
  varying vec2 vUv;
  uniform float uTime;
  uniform float uSunbeam;
  uniform float uLightShift;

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
      p *= 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;

    // Dramatic diagonal golden afternoon light shafts sweeping across archive room
    float shift = uLightShift * 0.28 + sin(uTime * 0.16) * 0.04;
    float band1 = exp(-pow((uv.x * 0.92 + uv.y * 0.52 - 0.86 - shift) * 4.8, 2.0));
    float band2 = exp(-pow((uv.x * 0.92 + uv.y * 0.52 - 0.62 - shift) * 6.5, 2.0)) * 0.65;
    float haze = fbm(vec2(uv.x * 3.5 + uTime * 0.04, uv.y * 3.0 - uTime * 0.03));
    float beam = (band1 + band2) * (0.65 + haze * 0.45) * uSunbeam;

    // Subtle dusty golden motes suspended inside sunbeam
    vec2 g = uv * vec2(32.0, 18.0) + vec2(sin(uTime * 0.15) * 0.6, -uTime * 0.32);
    vec2 gi = floor(g);
    vec2 gf = fract(g) - 0.5;
    float rnd = hash(gi);
    float d = length(gf + (vec2(rnd, fract(rnd * 9.3)) - 0.5) * 0.55);
    float mote = smoothstep(0.11, 0.02, d) * step(0.84, rnd) * (0.4 + beam * 1.4);

    vec3 col = vec3(1.0, 0.82, 0.42) * beam * 0.44 + vec3(1.0, 0.93, 0.68) * mote;
    float alpha = clamp(beam * 0.38 + mote * 0.85, 0.0, 0.72);
    gl_FragColor = vec4(col, alpha);
  }
`;

/**
 * Shot 6 Capitol Live Broadcast GLSL Fragment Shader:
 * Deep burgundy-gold grand hall spotlights sweeping softly behind President Snow
 * plus crisp incandescent flash-bulb blooms synchronized with `uFlash`.
 */
export const SHOT6_FX_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uFlash;
  uniform float uSpotlight;
  uniform float uFlashIdx;
  varying vec2 vUv;

  ${GLSL_NOISE_LIB}

  void main() {
    vec2 uv = vUv;

    // Two regal stage spotlights converging softly onto President Snow's podium
    float sway = sin(uTime * 0.22) * 0.04;
    float sL = exp(-pow(((uv.x - 0.50) - (0.52 - uv.y) * 0.44 + sway) * 5.2, 2.0)) * smoothstep(0.0, 0.92, uv.y);
    float sR = exp(-pow(((uv.x - 0.50) + (0.52 - uv.y) * 0.44 - sway) * 5.2, 2.0)) * smoothstep(0.0, 0.92, uv.y);
    float centerHalo = exp(-dot((uv - vec2(0.5, 0.46)) * vec2(1.4, 1.0), (uv - vec2(0.5, 0.46)) * vec2(1.4, 1.0)) * 5.5);

    // Subtle suspended golden broadcast dust haze
    float haze = fbm(vec2(uv.x * 4.2 + uTime * 0.05, uv.y * 3.4 - uTime * 0.03));
    float spotSum = (sL + sR) * 0.34 * (0.7 + haze * 0.5) * uSpotlight;

    // Synchronized incandescent camera bulb strobe burst from rotating balcony/floor positions
    vec2 fPos = uFlashIdx < 0.5 ? vec2(0.18, 0.36)
              : uFlashIdx < 1.5 ? vec2(0.82, 0.38)
              : uFlashIdx < 2.5 ? vec2(0.24, 0.62)
              : vec2(0.76, 0.60);
    vec2 fd = (uv - fPos) * vec2(1.77, 1.0);
    float fDist = length(fd);
    float flashBloom = exp(-fDist * 4.8) * uFlash * 0.85;
    float flashWash = uFlash * 0.14;

    vec3 col = vec3(1.0, 0.82, 0.48) * (spotSum + centerHalo * 0.14 * uSpotlight);
    col += vec3(1.0, 0.97, 0.90) * (flashBloom + flashWash);
    float alpha = clamp(spotSum * 0.6 + centerHalo * 0.12 + flashBloom * 0.72 + flashWash, 0.0, 0.74);
    gl_FragColor = vec4(col, alpha);
  }
`;

/**
 * Shot 7 Outdoor District 12 Wall Broadcast GLSL Fragment Shader:
 * Moody overcast coal-smoke twilight washed with flickering pale cyan-amber CRT
 * broadcast projection light spilling from the brick wall screen onto grim faces below.
 */
export const SHOT7_FX_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uFlicker;
  uniform float uScreenGlow;
  varying vec2 vUv;

  ${GLSL_NOISE_LIB}

  void main() {
    vec2 uv = vUv;

    // Drifting smoky coal haze framing the outdoor Seam square
    float smoke = fbm(vec2(uv.x * 3.8 + uTime * 0.08, uv.y * 2.6 - uTime * 0.02));
    float ashBand = smoothstep(0.65, 1.0, uv.y) * smoke * 0.24;

    // Flickering cyan-white projection spill radiating outward from the wall screen center
    vec2 sPos = vec2(0.50, 0.72);
    vec2 d = (uv - sPos) * vec2(1.45, 1.0);
    float dist = length(d);
    float spill = exp(-dist * 2.6) * (0.24 + uFlicker * 0.24) * uScreenGlow;

    // Downward pale light cone grazing the crowd of miners' faces & hats
    float cone = exp(-pow((uv.x - 0.50) * (1.8 + (0.72 - uv.y) * 0.9), 2.0) * 3.0)
               * smoothstep(0.05, 0.70, uv.y) * (1.0 - smoothstep(0.70, 0.96, uv.y));
    float coneGlow = cone * (0.18 + uFlicker * 0.14) * uScreenGlow;

    // Faint falling coal ash specks drifting across screen beam
    vec2 g = uv * vec2(44.0, 26.0) + vec2(uTime * 0.45, uTime * 1.1);
    vec2 id = floor(g);
    vec2 f = fract(g) - 0.5;
    float rnd = hash21(id);
    float ash = smoothstep(0.14, 0.02, length(f)) * step(0.955, rnd) * 0.55;

    vec3 col = vec3(0.58, 0.76, 0.90) * (spill + coneGlow);
    col += vec3(0.28, 0.30, 0.34) * ashBand;
    col += vec3(0.82, 0.80, 0.75) * ash;
    float alpha = clamp(spill * 0.40 + coneGlow * 0.34 + ashBand * 0.42 + ash * 0.65, 0.0, 0.44);
    gl_FragColor = vec4(col, alpha);
  }
`;

/**
 * Shot 8 District 12 Four Crystal Reaping Bowls GLSL Fragment Shader:
 * Overcast cool storm mist paired with warm amber spill from lit Justice Building
 * windows behind the bowls, directional whip-pan wind streaks, and crystal rim sparkle.
 */
export const SHOT8_FX_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uWhipVel;
  uniform float uWind;
  uniform float uWarmWindows;
  varying vec2 vUv;

  ${GLSL_NOISE_LIB}

  void main() {
    vec2 uv = vUv;

    // Drifting overcast silver-grey wind mist across upper sky & cornice
    float mist = fbm(vec2(uv.x * 4.2 + uTime * 0.55 * uWind, uv.y * 2.8));
    float mistBand = smoothstep(0.28, 0.86, mist) * smoothstep(0.22, 0.92, uv.y) * 0.24;

    // Warm golden amber window spill halo behind the four crystal bowls
    float wGlow = exp(-pow((uv.y - 0.66) * 4.2, 2.0)) *
                  (0.45 + 0.55 * sin(uv.x * 16.0 - 1.2) * sin(uv.x * 16.0 - 1.2)) *
                  0.18 * uWarmWindows;

    // Soft organic wind wisps ONLY during peak whip-pan velocity (no persistent horizontal lines!)
    float wisp = fbm(vec2(uv.x * 2.8 + uTime * 3.2 * uWind, uv.y * 8.5));
    float whipWisps = smoothstep(0.58, 0.90, wisp) * smoothstep(0.28, 0.85, uWhipVel) * 0.24;

    // Subtle crisp glass glint specks drifting near mid-frame crystal rims
    vec2 g = uv * vec2(30.0, 16.0) + vec2(-uTime * 1.4 * uWind, uTime * 0.35);
    float gRnd = hash21(floor(g));
    float spark = smoothstep(0.14, 0.02, length(fract(g) - 0.5)) *
                  step(0.95, gRnd) *
                  exp(-pow((uv.y - 0.44) * 3.8, 2.0)) * 0.62;

    vec3 col = vec3(0.54, 0.60, 0.68) * mistBand;
    col += vec3(1.0, 0.72, 0.34) * wGlow;
    col += vec3(0.88, 0.93, 0.98) * (whipWisps + spark);

    float alpha = clamp(mistBand * 0.50 + wGlow * 0.46 + whipWisps * 0.45 + spark * 0.75, 0.0, 0.40);
    gl_FragColor = vec4(col, alpha);
  }
`;

/**
 * Shot 9 Overhead 50th Arena Ring GLSL Fragment Shader:
 * High-speed flash-cut bloom on entry, soft spinning sunlight shaft wash,
 * and drifting luminous meadow pollen spores floating overhead.
 */
export const SHOT9_FX_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uFlashCut;
  uniform float uSpinRad;
  uniform float uWind;
  varying vec2 vUv;

  ${GLSL_NOISE_LIB}

  void main() {
    vec2 uv = vUv;
    vec2 c = (uv - vec2(0.5, 0.52)) * vec2(1.77, 1.0);
    float r = length(c);
    float ang = atan(c.y, c.x) + uSpinRad;

    // Subtle rotating golden sunbeam rays sweeping across emerald arena bowl
    float rays = pow(max(0.0, sin(ang * 5.0 + sin(uTime * 0.25)) * 0.5 + 0.5), 3.0)
               * smoothstep(0.08, 0.62, r) * (1.0 - smoothstep(0.75, 1.25, r)) * 0.14;

    // Translucent drifting white alpine cloud wisps skimming edges
    float cld = fbm(vec2(uv.x * 2.6 - uTime * 0.18 * uWind, uv.y * 2.2 + uTime * 0.08));
    float wisp = smoothstep(0.56, 0.88, cld) * smoothstep(0.28, 0.85, r) * 0.22;

    // Glowing meadow pollen specks swept smoothly along wind arc
    vec2 pUv = uv * vec2(38.0, 22.0) + vec2(-uTime * 0.75 * uWind, uTime * 0.28);
    float pRnd = hash21(floor(pUv));
    float pollen = smoothstep(0.16, 0.02, length(fract(pUv) - 0.5)) * step(0.955, pRnd) * 0.62;

    // High-speed bright white-gold flash-cut transition burst at shot entry
    float flash = uFlashCut * 0.72;

    vec3 col = vec3(1.0, 0.94, 0.72) * (rays + pollen * 0.85);
    col += vec3(0.94, 0.97, 1.0) * wisp;
    col += vec3(1.0, 0.98, 0.92) * flash;

    float alpha = clamp(rays * 0.52 + wisp * 0.45 + pollen * 0.58 + flash, 0.0, 0.82);
    gl_FragColor = vec4(col, alpha);
  }
`;

export function detectSoftwareWebGL(): boolean {
  try {
    const probe = document.createElement("canvas");
    const gl = probe.getContext("webgl2") || probe.getContext("webgl");
    if (!gl) return true;
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? "");
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}
