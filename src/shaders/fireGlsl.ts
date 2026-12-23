/**
 * Procedural GLSL shaders for Doomstadt's burning rooftops, ramparts,
 * courtyard inferno, wall torches, and wind-blown ember sparks.
 *
 * Scene coordinates match the Dr. Doom SVG viewBox: x in [0, 686], y in [0, 386]
 * (with y=0 at top, y=386 at bottom, matching SVG screen space).
 */

export const FIRE_VERTEX_SHADER = /* glsl */ `
attribute vec4 aBounds; // (x, y, width, height) in SVG viewBox coords
attribute vec4 aMeta;   // (leanPx, tiltRad, layer [0=back, 1=front], variant [0=blaze, 1=roof, 2=torch, 3=beacon])
attribute float aSeed;

varying vec2 vLocal;
varying vec2 vScenePos;
varying vec4 vMeta;
varying float vSeed;

void main() {
  // Generously padded quad around the flame base so wind lean, curling tips,
  // detached wisps, and glow halos never clip against quad edges.
  float padW = aBounds.z * 2.1 + abs(aMeta.x) * 1.1;
  float padH = aBounds.w * 1.95;

  // Position quad relative to exact flame base (0, 0) in SVG coordinates (+Y down)
  float localX = position.x * padW + aMeta.x * 0.42;
  float localY = -(position.y + 0.34) * padH;

  // Exact base-centered normalized flame coordinates:
  // vLocal.x = 0 at base center, ±1 at half-width; vLocal.y = 0 at base, 1 at nominal height
  vLocal = vec2(localX / max(aBounds.z * 0.5, 1.0), -localY / max(aBounds.w, 1.0));
  vMeta = aMeta;
  vSeed = aSeed;

  // Apply subtle roof tilt around exact flame base
  float c = cos(aMeta.y);
  float s = sin(aMeta.y);
  vec2 rotated = vec2(
    localX * c - localY * s,
    localX * s + localY * c
  );

  vec2 scenePos = aBounds.xy + rotated;
  vScenePos = scenePos;

  // Map SVG top-left coords into OrthographicCamera world space (y=386 top, y=0 bottom)
  vec3 worldPos = vec3(scenePos.x, 386.0 - scenePos.y, aMeta.z * 2.0 + aSeed * 0.01);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(worldPos, 1.0);
}
`;

export const FIRE_FRAGMENT_SHADER = /* glsl */ `
uniform float uTime;
uniform float uIntensity;
uniform float uStyle; // 0.0 = Painterly Cel-Glow (matches illustration), 1.0 = Volumetric Realistic

varying vec2 vLocal;
varying vec2 vScenePos;
varying vec4 vMeta;
varying float vSeed;

// --- Fast, artifact-free 2D Simplex Noise ---
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

float snoise(vec2 v) {
  const vec4 C = vec4(
    0.211324865405187,
    0.366025403784439,
   -0.577350269189626,
    0.024390243902439
  );
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);

  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;

  i = mod289(i);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));

  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;

  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;

  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);

  vec3 g;
  g.x  = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

// 4-octave fractal Brownian motion
float fbm(vec2 p) {
  float value = 0.0;
  float amp = 0.54;
  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 4; i++) {
    value += amp * snoise(p);
    p = rot * p * 2.08 + vec2(1.7, -3.1);
    amp *= 0.5;
  }
  return value;
}

// Analytical occlusion mask for back-layer flames (behind curtain wall, towers, DOOMSTADT sign)
float computeWallVisibility(vec2 p) {
  float vis = 1.0;

  // 1) Left curtain wall (x < 448, coping at y=264 + crenellations at y=254)
  if (p.x < 450.0) {
    float wallMask = 1.0 - smoothstep(262.0, 265.0, p.y);
    float cell = mod(p.x + 4.0, 26.0);
    float inMerlon = step(0.0, cell) * (1.0 - step(16.5, cell)) * step(p.x, 434.0);
    float merlonMask = 1.0 - inMerlon * smoothstep(253.0, 255.5, p.y);
    vis = min(vis, min(wallMask, merlonMask));
  }

  // 2) Right curtain wall (x > 602, gently ascending toward horizon)
  if (p.x > 602.0) {
    float rightTop = 268.0 - (p.x - 604.0) * 0.073;
    float rWallMask = 1.0 - smoothstep(rightTop - 1.5, rightTop + 1.5, p.y);
    float cellR = mod(p.x - 608.0, 26.0);
    float inMerlonR = step(0.0, cellR) * (1.0 - step(17.5, cellR)) * step(607.0, p.x) * (1.0 - step(678.0, p.x));
    float merlonTopR = 258.5 - ((p.x - 608.0) / 26.0) * 1.8;
    float rMerlonMask = 1.0 - inMerlonR * smoothstep(merlonTopR - 1.5, merlonTopR + 1.0, p.y);
    vis = min(vis, min(rWallMask, rMerlonMask));
  }

  // 3) Left 3D Tower body (x in [446, 508], y > 199)
  float inLeftTower =
    smoothstep(444.5, 447.5, p.x) * (1.0 - smoothstep(506.5, 509.5, p.x)) *
    smoothstep(197.0, 200.5, p.y);
  vis = min(vis, 1.0 - inLeftTower);

  // 4) Right 3D Tower body (x in [532, 606], y > 199)
  float inRightTower =
    smoothstep(530.5, 534.0, p.x) * (1.0 - smoothstep(604.5, 607.5, p.x)) *
    smoothstep(197.5, 201.0, p.y);
  vis = min(vis, 1.0 - inRightTower);

  // 5) DOOMSTADT Gatehouse Signboard & forged cornice (x in [504, 566], y in [252, 286])
  float inSign =
    smoothstep(503.0, 506.0, p.x) * (1.0 - smoothstep(564.0, 567.0, p.x)) *
    smoothstep(251.5, 255.0, p.y) * (1.0 - smoothstep(284.0, 287.0, p.y));
  vis = min(vis, 1.0 - inSign);

  return clamp(vis, 0.0, 1.0);
}

void main() {
  float leanPx  = vMeta.x;
  float layer   = vMeta.z;
  float variant = vMeta.w;

  vec2 q = vLocal;

  // Variant flags: 0=blaze, 1=roof, 2=torch, 3=beacon
  float isRoof   = step(0.5, variant) * (1.0 - step(1.5, variant));
  float isTorch  = step(1.5, variant) * (1.0 - step(2.5, variant));
  float isBeacon = step(2.5, variant);

  float speed = mix(2.4, 3.6, isTorch) * (0.9 + 0.22 * uIntensity);
  float t = uTime * speed + vSeed * 19.73;

  // Smooth wind shear leaning flame tongues upper-right (100% pow-safe)
  float windStrength = clamp(leanPx / 34.0, 0.14, 0.85) * (1.0 - 0.52 * isTorch);
  float hClamped = max(q.y, 0.0);
  float windCurve = hClamped * sqrt(hClamped + 0.001);
  float gust = sin(t * 0.78 + vSeed * 5.0) * 0.08;

  vec2 p = q;
  p.x -= (windStrength + gust) * windCurve;
  p.x *= mix(1.0, 1.42, isTorch);
  p.x *= mix(1.0, 0.90, isRoof);

  // --- Domain-Warped Turbulent Advection ---
  vec2 nCoord = vec2(p.x * 2.05, p.y * 1.80 - t * 0.72);
  vec2 warp = vec2(
    fbm(nCoord + vec2(vSeed * 3.1, 0.0)),
    fbm(nCoord * 1.25 + vec2(-2.4, t * 0.18 + vSeed * 5.7))
  );

  // Secondary high-frequency curling licks near upper tips
  float fine = fbm(vec2(p.x * 4.2 - warp.x * 1.1, p.y * 3.6 - t * 1.18) + vSeed * 7.3);
  float curlStrength = mix(0.24, 0.44, smoothstep(0.08, 0.95, hClamped));
  vec2 warped = p + vec2(warp.x * curlStrength + fine * 0.13, warp.y * 0.16);

  // --- Multi-Tongue Stylized Flame Envelope ---
  float taper = mix(0.90, 0.16, smoothstep(0.0, 1.15, hClamped));
  float tongues = 0.14 * sin(warped.x * 5.0 + vSeed * 4.0) * (1.0 - isTorch) * smoothstep(0.06, 0.72, hClamped);
  float radial = abs(warped.x) / max(taper, 0.08);

  // Rounded glowing ember base hugging the roofline / sconce
  float baseCurve = smoothstep(-0.20, 0.10, q.y + 0.08 * max(0.0, 1.0 - radial * radial));
  float heightScale = (0.94 + 0.20 * uIntensity) * mix(1.0, 1.12, isBeacon);
  float verticalFade = 1.0 - smoothstep(0.08, 1.22 * heightScale, q.y + tongues - warp.y * 0.24);

  // Core turbulent fire density field
  float nField = 0.5 + 0.5 * fbm(vec2(warped.x * 2.4, warped.y * 2.05 - t * 0.88) + vSeed * 11.1);
  float bodyShape = (1.0 - smoothstep(0.18, 1.04, radial)) * verticalFade * baseCurve;

  float heat = bodyShape * (0.64 + 0.62 * nField + 0.20 * fine);
  float dy = p.y - 0.16;
  float coreBoost = exp(-(p.x * p.x * 5.8 + dy * dy * 8.2));
  heat = clamp(heat + coreBoost * 0.34 * baseCurve * min(uIntensity, 1.25), 0.0, 1.15);

  // Detached rising wisp tongues near upper-right edge
  float wispZone = smoothstep(0.50, 0.90, q.y) * (1.0 - smoothstep(0.92, 1.40, q.y))
                 * (1.0 - smoothstep(0.18, 0.88, abs(p.x - 0.06)));
  float wisp = smoothstep(0.56, 0.78, nField + 0.18 * fine) * wispZone * 0.62;
  heat = max(heat, wisp);

  // --- Color Grading: Painterly Cel-Glow (uStyle=0) vs Volumetric Realistic (uStyle=1) ---
  vec3 cDeepRed  = vec3(0.80, 0.17, 0.05); // #CC2B0D
  vec3 cOrange   = vec3(0.97, 0.40, 0.08); // #F76614
  vec3 cAmber    = vec3(1.00, 0.65, 0.14); // #FFA624
  vec3 cYellow   = vec3(1.00, 0.87, 0.34); // #FFDE57
  vec3 cCreamHot = vec3(1.00, 0.96, 0.76); // #FFF5C2 (warm cream core, never harsh clipped white)

  // Painterly stylized bands (crisp animated-feature transitions matching Doom artwork)
  vec3 painterlyCol = cDeepRed;
  painterlyCol = mix(painterlyCol, cOrange,   smoothstep(0.18, 0.30, heat));
  painterlyCol = mix(painterlyCol, cAmber,    smoothstep(0.36, 0.50, heat));
  painterlyCol = mix(painterlyCol, cYellow,   smoothstep(0.58, 0.74, heat));
  painterlyCol = mix(painterlyCol, cCreamHot, smoothstep(0.84, 1.04, heat));

  // Realistic smooth blackbody volumetric gradient
  vec3 realCol = mix(cDeepRed * 0.88, cOrange,   smoothstep(0.10, 0.38, heat));
  realCol      = mix(realCol,         cAmber,    smoothstep(0.32, 0.60, heat));
  realCol      = mix(realCol,         cYellow,   smoothstep(0.56, 0.84, heat));
  realCol      = mix(realCol,         cCreamHot, smoothstep(0.82, 1.10, heat));

  vec3 fireColor = mix(painterlyCol, realCol, uStyle);

  float edgeLow  = mix(0.20, 0.11, uStyle);
  float edgeHigh = mix(0.30, 0.42, uStyle);
  float flameAlpha = smoothstep(edgeLow, edgeHigh, heat);

  // Soft warm atmospheric glow halo around every blaze
  vec2 haloP = vec2((q.x - windStrength * 0.28) * 0.68, (q.y - 0.36) * 0.78);
  float haloDist = length(haloP);
  float flicker = 0.92 + 0.08 * sin(t * 2.4 + vSeed * 13.0) * cos(t * 1.7 + vSeed * 7.0);
  float halo = exp(-haloDist * haloDist * 2.55) * 0.44 * uIntensity * flicker;
  vec3 haloColor = mix(vec3(0.94, 0.36, 0.08), vec3(1.0, 0.68, 0.20), clamp(1.0 - haloDist, 0.0, 1.0));

  // Occlude back-layer flame bodies behind curtain wall / towers / DOOMSTADT sign,
  // while letting subtle warm bloom wrap softly over the stone rim
  float vis = (layer < 0.5) ? computeWallVisibility(vScenePos) : 1.0;
  float bodyAlpha = flameAlpha * vis;
  float haloAlpha = halo * mix(0.22, 1.0, vis);

  float outAlpha = clamp(bodyAlpha + haloAlpha * (1.0 - bodyAlpha), 0.0, 1.0);
  vec3 outColor = (fireColor * bodyAlpha + haloColor * haloAlpha * (1.0 - bodyAlpha * 0.85))
                / max(outAlpha, 0.0001);

  outColor = min(outColor * (0.94 + 0.08 * uIntensity), vec3(1.0, 0.98, 0.86));

  if (outAlpha < 0.004) discard;
  gl_FragColor = vec4(outColor, outAlpha);
}
`;

export const EMBER_VERTEX_SHADER = /* glsl */ `
attribute vec4 aEmber; // (originX, originY, speed, phase)
attribute float aSize;

uniform float uTime;
uniform float uPixelRatio;
uniform float uIntensity;
uniform float uScaleY;

varying float vLife;
varying float vTwinkle;

void main() {
  float life = fract(uTime * aEmber.z * 0.22 + aEmber.w);
  vLife = life;

  float sway = sin(life * 9.0 + aEmber.w * 24.0) * 7.5 * life;
  float rise = life * (115.0 + 45.0 * uIntensity);
  float driftX = life * (48.0 + 18.0 * uIntensity) + sway;

  vec2 scenePos = vec2(aEmber.x + driftX, aEmber.y - rise);
  vTwinkle = 0.65 + 0.35 * sin(uTime * 11.0 + aEmber.w * 41.0);

  vec3 worldPos = vec3(scenePos.x, 386.0 - scenePos.y, 3.0);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(worldPos, 1.0);

  float shrink = 1.0 - life * 0.65;
  gl_PointSize = aSize * shrink * uScaleY * uPixelRatio * (0.85 + 0.25 * uIntensity);
}
`;

export const EMBER_FRAGMENT_SHADER = /* glsl */ `
varying float vLife;
varying float vTwinkle;

void main() {
  vec2 uv = gl_PointCoord * 2.0 - 1.0;
  mat2 rot = mat2(0.91, -0.41, 0.41, 0.91);
  vec2 p = rot * uv;
  p.x *= 1.45;

  float d = length(p);
  float core = smoothstep(0.65, 0.0, d);
  float glow = exp(-d * d * 3.8);

  float fadeIn = smoothstep(0.0, 0.12, vLife);
  float fadeOut = 1.0 - smoothstep(0.55, 1.0, vLife);
  float alpha = clamp((core * 0.95 + glow * 0.55) * fadeIn * fadeOut * vTwinkle, 0.0, 1.0);

  vec3 col = mix(vec3(1.0, 0.48, 0.12), vec3(1.0, 0.94, 0.62), core);
  if (alpha < 0.01) discard;
  gl_FragColor = vec4(col, alpha);
}
`;
