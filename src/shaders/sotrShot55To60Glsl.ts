/**
 * Custom GLSL Fragment Shaders for 50th Hunger Games Shots 55–60 (Act 3: The Poison Paradise).
 * Follows docs/ENV_25D_ROOM_AND_EXTERIOR_SPEC.md:
 *   - Atmospheric fbm() mist, volumetric god rays, plasma/fire blooms, and iridescent prism light
 *   - Zero evenly scattered sky confetti dots (particles strictly masked inside light cones / plumes)
 */

const GLSL_NOISE_HELPERS = /* glsl */ `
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
`;

/**
 * Shot 55 — Scarlet Bee-Balm Poison Blooms:
 * Swirling crimson-amber toxic pollen mist rising from the flower patch
 * paired with warm dappled golden sunlight shafts slicing across the meadow.
 */
export const SHOT55_TOXIC_POLLEN_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uIntensity;
  uniform float uToxic;
  uniform float uSilhouette;
  varying vec2 vUv;
  ${GLSL_NOISE_HELPERS}

  void main() {
    vec2 uv = vUv;
    vec2 sunOrigin = vec2(0.84, 0.94);
    vec2 toFrag = uv - sunOrigin;
    float dSun = length(toFrag * vec2(0.95, 1.15));
    float ang = atan(toFrag.y, toFrag.x);

    // Warm meadow sunlight shafts
    float rays = pow(sin(ang * 11.0 + uTime * 0.14) * 0.5 + 0.5, 2.6) * smoothstep(1.15, 0.12, dSun);
    float sunBloom = exp(-dSun * 2.8) * 0.24 * uIntensity;

    // Swirling crimson-scarlet toxic pollen haze rising softly near the lower-center blooms
    float toxicBand = exp(-pow((uv.y - 0.28) / 0.22, 2.0)) * smoothstep(0.02, 0.26, uv.x) * smoothstep(0.98, 0.62, uv.x);
    float swirl = fbm(vec2(uv.x * 4.4 - uTime * 0.12, uv.y * 3.8 - uTime * 0.22));
    float swirl2 = fbm(vec2(uv.x * 6.5 + uTime * 0.08, uv.y * 5.0 - uTime * 0.30));
    float toxicMist = toxicBand * (swirl * 0.62 + swirl2 * 0.38) * 0.36 * uToxic * uIntensity;

    // Pollen motes strictly suspended inside the rising toxic mist cone
    vec2 grid = vec2(uv.x * 26.0 - uTime * 0.18, uv.y * 16.0 - uTime * 0.42);
    float r = hash21(floor(grid));
    vec2 f = fract(grid) - 0.5 - (vec2(r, fract(r * 13.7)) - 0.5) * 0.45;
    float motes = smoothstep(0.11, 0.018, length(f)) * step(0.84, r) * smoothstep(0.05, 0.20, toxicMist) * uToxic;

    // Soft dread vignette deepening gently as poison takes hold
    vec2 edge = (uv - 0.5) * vec2(1.28, 1.44);
    float vig = clamp(dot(edge, edge) - 0.38, 0.0, 0.55) * (0.14 + 0.16 * uToxic);

    vec3 col = vec3(1.0, 0.88, 0.54) * (sunBloom + rays * 0.18 * uIntensity)
             + vec3(0.96, 0.18, 0.24) * toxicMist
             + vec3(1.0, 0.62, 0.42) * motes * 0.85
             + vec3(0.24, 0.04, 0.06) * vig;

    float alpha = clamp(sunBloom * 0.48 + rays * 0.10 + toxicMist * 0.66 + motes * 0.55 + vig * 0.34, 0.0, 0.48);
    alpha *= mix(1.0, 1.08, uSilhouette);
    gl_FragColor = vec4(col, alpha);
  }
`;

/**
 * Shot 56 — Hovercraft & Iridescent Butterfly Mutt Swarm:
 * Crisp daylight sky atmosphere, hovercraft cyan rotor-wash dust haze,
 * and sweeping iridescent prism glint ribbons along the swarm's flight path.
 */
export const SHOT56_HOVERCRAFT_SWARM_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uIntensity;
  uniform float uThruster;
  uniform float uSilhouette;
  varying vec2 vUv;
  ${GLSL_NOISE_HELPERS}

  void main() {
    vec2 uv = vUv;
    // Cyan-white hovercraft thruster wash hitting upper-left meadow trees
    vec2 craftPos = vec2(0.76, 0.78);
    float washDist = length((uv - craftPos) * vec2(1.3, 0.85));
    float washCone = smoothstep(0.62, 0.06, washDist) * smoothstep(0.84, 0.42, uv.y);
    float dustStream = fbm(vec2(uv.x * 7.0 + uTime * 0.45, uv.y * 5.0 + uTime * 0.65));
    float thrusterGlow = washCone * (0.45 + 0.55 * dustStream) * 0.26 * uThruster * uIntensity;

    // Sweeping iridescent prism veil trailing the butterfly swarm arc
    float arcY = 0.46 + sin(uv.x * 4.2 - 0.5) * 0.18;
    float band = exp(-pow((uv.y - arcY) / 0.15, 2.0)) * smoothstep(0.06, 0.28, uv.x);
    float shimmer = fbm(vec2(uv.x * 8.0 - uTime * 0.95, uv.y * 7.0 + uTime * 0.22));
    vec3 prism = 0.5 + 0.5 * cos(6.28318 * (uv.x * 1.4 - uTime * 0.35 + vec3(0.0, 0.33, 0.67)));
    float prismMask = band * shimmer * 0.22 * uIntensity;

    // Bright upper-left daylight sun bloom
    float sun = exp(-length((uv - vec2(0.18, 0.94)) * vec2(0.95, 1.2)) * 2.7) * 0.18 * uIntensity;

    vec3 col = vec3(0.45, 0.86, 1.0) * thrusterGlow
             + prism * prismMask
             + vec3(1.0, 0.94, 0.76) * sun;

    float alpha = clamp(thrusterGlow * 0.62 + prismMask * 0.68 + sun * 0.42, 0.0, 0.40);
    alpha *= mix(1.0, 1.05, uSilhouette);
    gl_FragColor = vec4(col, alpha);
  }
`;

/**
 * Shot 57 — Electric Shocks & Gas Plant Pit:
 * High-voltage cyan-blue pulse bloom + shimmering translucent mint-white gas fumes
 * rising heavily inside the recessed pit.
 */
export const SHOT57_ELECTRIC_GAS_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uIntensity;
  uniform float uShock;
  uniform float uGas;
  uniform float uSilhouette;
  varying vec2 vUv;
  ${GLSL_NOISE_HELPERS}

  void main() {
    vec2 uv = vUv;
    // Translucent rising gas-plant fumes swirling in the lower pit basin
    float pitMask = smoothstep(0.60, 0.16, uv.y);
    float gasA = fbm(vec2(uv.x * 4.8 - uTime * 0.16, uv.y * 3.6 - uTime * 0.36));
    float gasB = fbm(vec2(uv.x * 8.2 + uTime * 0.11, uv.y * 6.0 - uTime * 0.48));
    float gasField = pitMask * smoothstep(0.32, 0.82, gasA * 0.6 + gasB * 0.4) * 0.34 * uGas * uIntensity;

    // Electric cyan-blue shock corona flashing near Haymitch center-left
    float arcFlash = (0.4 + 0.6 * abs(sin(uTime * 19.0))) * uShock;
    float dHero = length((uv - vec2(0.47, 0.42)) * vec2(1.0, 1.15));
    float elecBloom = exp(-dHero * 4.0) * 0.30 * arcFlash * uIntensity;

    // Subtle cool storm rim darkening edges
    vec2 edge = (uv - 0.5) * vec2(1.3, 1.45);
    float vig = clamp(dot(edge, edge) - 0.36, 0.0, 0.56) * 0.22;

    vec3 col = vec3(0.76, 0.98, 0.88) * gasField
             + vec3(0.32, 0.82, 1.0) * elecBloom
             + vec3(0.05, 0.10, 0.18) * vig;

    float alpha = clamp(gasField * 0.66 + elecBloom * 0.62 + vig * 0.42, 0.0, 0.48);
    alpha *= mix(1.0, 1.06, uSilhouette);
    gl_FragColor = vec4(col, alpha);
  }
`;

/**
 * Shot 58 — Flint Strike & Gas Pit Inferno:
 * Blazing electric-blue base igniting into roaring amber-orange firelight bloom
 * with subtle upward heat shimmer distortion feel.
 */
export const SHOT58_GAS_INFERNO_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uIntensity;
  uniform float uFire;
  uniform float uSilhouette;
  varying vec2 vUv;
  ${GLSL_NOISE_HELPERS}

  void main() {
    vec2 uv = vUv;
    vec2 core = vec2(0.50, 0.34);
    float dCore = length((uv - core) * vec2(0.95, 0.78));
    float flicker = 0.88 + 0.12 * sin(uTime * 14.0 + fbm(vec2(uv.x * 5.0, uTime * 3.0)) * 5.0);

    // Roaring blue gas core transitioning outward to scorching orange-amber wash
    float blueCore = exp(-dCore * 5.2) * 0.36 * uFire * flicker;
    float orangeWash = exp(-dCore * 2.2) * 0.42 * uFire * flicker * uIntensity;

    // Rising billowing heat-haze ribbons
    float heat = fbm(vec2(uv.x * 5.5 + sin(uv.y * 8.0 - uTime * 4.0) * 0.08, uv.y * 4.2 - uTime * 0.95));
    float plume = smoothstep(0.45, 0.0, abs(uv.x - 0.5)) * smoothstep(0.05, 0.35, uv.y) * heat * 0.28 * uFire * uIntensity;

    vec3 col = vec3(0.38, 0.78, 1.0) * blueCore
             + vec3(1.0, 0.54, 0.14) * orangeWash
             + vec3(1.0, 0.74, 0.28) * plume;

    float alpha = clamp(blueCore * 0.58 + orangeWash * 0.56 + plume * 0.48, 0.0, 0.50);
    alpha *= mix(1.0, 1.08, uSilhouette);
    gl_FragColor = vec4(col, alpha);
  }
`;

/**
 * Shot 59 — Hidden Steel Door Jammed with Oak Branch:
 * Crisp warm afternoon sunbeams piercing rising hillside smoke
 * with a bright grinding spark bloom right at the hatch jaws.
 */
export const SHOT59_SUBA_SUNBEAM_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uIntensity;
  uniform float uSpark;
  uniform float uSilhouette;
  varying vec2 vUv;
  ${GLSL_NOISE_HELPERS}

  void main() {
    vec2 uv = vUv;
    // Slanted afternoon sunbeams cutting through rising smoke
    vec2 sunOrigin = vec2(0.16, 1.05);
    vec2 d = uv - sunOrigin;
    float ang = atan(d.y, d.x);
    float ray = pow(sin(ang * 10.0 + uTime * 0.09) * 0.5 + 0.5, 2.8) * smoothstep(1.25, 0.15, length(d));
    float sunGlow = ray * 0.22 * uIntensity;

    // Drifting smoke ribbons rising across the grassy berm
    float smoke = fbm(vec2(uv.x * 3.8 - uTime * 0.12, uv.y * 3.2 - uTime * 0.26));
    float smokeMask = smoothstep(0.12, 0.45, uv.y) * smoothstep(0.95, 0.52, uv.y) * smoothstep(0.35, 0.85, smoke) * 0.18;

    // Warm orange torch & steel-grinding spark bloom near center-right hatch jaws
    float dTorch = length((uv - vec2(0.39, 0.44)) * vec2(1.1, 1.2));
    float torchGlow = exp(-dTorch * 4.5) * 0.24 * (0.86 + 0.14 * sin(uTime * 11.0)) * uIntensity;
    float dSpark = length((uv - vec2(0.56, 0.36)) * vec2(1.2, 1.2));
    float sparkGlow = exp(-dSpark * 5.8) * 0.34 * uSpark * uIntensity;

    vec3 col = vec3(1.0, 0.92, 0.68) * sunGlow
             + vec3(0.62, 0.66, 0.72) * smokeMask
             + vec3(1.0, 0.56, 0.18) * torchGlow
             + vec3(1.0, 0.86, 0.48) * sparkGlow;

    float alpha = clamp(sunGlow * 0.48 + smokeMask * 0.46 + torchGlow * 0.50 + sparkGlow * 0.56, 0.0, 0.44);
    alpha *= mix(1.0, 1.06, uSilhouette);
    gl_FragColor = vec4(col, alpha);
  }
`;

/**
 * Shot 60 — Ampert & Sunflower Charges:
 * Warm serene Day 3 dappled woodland sunlight shafts with soft golden haze
 * and gentle halo highlighting the brass sunflower charges on the mossy log.
 */
export const SHOT60_CLEARING_GOLD_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uIntensity;
  uniform float uGold;
  uniform float uSilhouette;
  varying vec2 vUv;
  ${GLSL_NOISE_HELPERS}

  void main() {
    vec2 uv = vUv;
    vec2 sunOrigin = vec2(0.76, 1.02);
    vec2 toFrag = uv - sunOrigin;
    float dSun = length(toFrag * vec2(0.95, 1.1));
    float ang = atan(toFrag.y, toFrag.x);

    // Dappled shifting woodland sunbeams
    float rays = pow(sin(ang * 13.0 + uTime * 0.11) * 0.5 + 0.5, 2.5) * smoothstep(1.18, 0.10, dSun);
    float dapple = fbm(vec2(uv.x * 4.5 + uTime * 0.05, uv.y * 4.0 - uTime * 0.03));
    float sunShaft = rays * (0.55 + 0.45 * dapple) * 0.24 * uIntensity;

    // Gentle distant ridge mist separating background mountains from clearing
    float mist = exp(-pow((uv.y - 0.58) / 0.14, 2.0)) * fbm(vec2(uv.x * 3.8 - uTime * 0.04, uv.y * 3.2)) * 0.18;

    // Soft golden glint bloom directly around the sunflower charges resting on center log
    float dCharges = length((uv - vec2(0.50, 0.36)) * vec2(1.1, 1.35));
    float chargeHalo = exp(-dCharges * 5.2) * 0.22 * uGold * uIntensity;

    // Tiny sunlit dust motes strictly inside the active dappled beams
    vec2 grid = vec2(uv.x * 28.0 - uTime * 0.14, uv.y * 16.0 - uTime * 0.06);
    float r = hash21(floor(grid));
    vec2 f = fract(grid) - 0.5 - (vec2(r, fract(r * 19.3)) - 0.5) * 0.44;
    float motes = smoothstep(0.10, 0.016, length(f)) * step(0.89, r) * smoothstep(0.05, 0.18, sunShaft) * uIntensity;

    vec3 col = vec3(1.0, 0.90, 0.58) * sunShaft
             + vec3(0.86, 0.95, 0.88) * mist
             + vec3(1.0, 0.80, 0.26) * chargeHalo
             + vec3(1.0, 0.97, 0.82) * motes * 0.78;

    float alpha = clamp(sunShaft * 0.52 + mist * 0.44 + chargeHalo * 0.50 + motes * 0.50, 0.0, 0.40);
    alpha *= mix(1.0, 1.06, uSilhouette);
    gl_FragColor = vec4(col, alpha);
  }
`;
