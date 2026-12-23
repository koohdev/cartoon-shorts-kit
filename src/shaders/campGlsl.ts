/**
 * Procedural GLSL shaders for Winter Camp in the Doomstadt painterly cel-glow style:
 * crackling campfire hearth, lantern flames, rising golden embers, and winter snowfall.
 * Scene coordinates match the 686x386 SVG viewBox (y=0 top, y=386 bottom).
 */

export const CAMP_FIRE_VERTEX_SHADER = /* glsl */ `
attribute vec4 aBounds; // (x, y, width, height) in SVG viewBox coords
attribute vec4 aMeta;   // (leanPx, tiltRad, haloBoost, variant [0=main, 1=tongue, 2=lantern])
attribute float aSeed;

varying vec2 vLocal;
varying vec4 vMeta;
varying float vSeed;

void main() {
  float padW = aBounds.z * 2.25 + abs(aMeta.x) * 1.1;
  float padH = aBounds.w * 2.05;

  float localX = position.x * padW + aMeta.x * 0.35;
  float localY = -(position.y + 0.34) * padH;

  vLocal = vec2(localX / max(aBounds.z * 0.5, 1.0), -localY / max(aBounds.w, 1.0));
  vMeta = aMeta;
  vSeed = aSeed;

  float c = cos(aMeta.y);
  float s = sin(aMeta.y);
  vec2 rotated = vec2(
    localX * c - localY * s,
    localX * s + localY * c
  );

  vec2 scenePos = aBounds.xy + rotated;
  vec3 worldPos = vec3(scenePos.x, 386.0 - scenePos.y, 1.0 + aSeed * 0.01);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(worldPos, 1.0);
}
`;

export const CAMP_FIRE_FRAGMENT_SHADER = /* glsl */ `
uniform float uTime;
uniform float uIntensity;
uniform float uStyle; // 0.0 = Painterly Cel-Glow (Doomstyle), 1.0 = Volumetric Realistic

varying vec2 vLocal;
varying vec4 vMeta;
varying float vSeed;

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

void main() {
  float leanPx  = vMeta.x;
  float haloMul = vMeta.z;
  float variant = vMeta.w;

  float isLantern = step(1.5, variant);
  float isSide    = step(0.5, variant) * (1.0 - isLantern);

  float speed = mix(2.7, 3.8, isLantern) * (0.88 + 0.24 * uIntensity);
  float t = uTime * speed + vSeed * 17.31;

  vec2 q = vLocal;
  float hClamped = max(q.y, 0.0);
  float windStrength = clamp(leanPx / 38.0, -0.45, 0.45) * (1.0 - 0.5 * isLantern);
  float sway = sin(t * 0.92 + vSeed * 4.0) * (0.09 + 0.05 * isSide);

  vec2 p = q;
  p.x -= (windStrength + sway) * hClamped * sqrt(hClamped + 0.001);
  p.x *= mix(1.0, 1.35, isLantern);

  vec2 nCoord = vec2(p.x * 2.15, p.y * 1.85 - t * 0.78);
  vec2 warp = vec2(
    fbm(nCoord + vec2(vSeed * 2.7, 0.0)),
    fbm(nCoord * 1.25 + vec2(-2.1, t * 0.22 + vSeed * 5.1))
  );

  float fine = fbm(vec2(p.x * 4.4 - warp.x * 1.0, p.y * 3.8 - t * 1.25) + vSeed * 6.9);
  float curlStrength = mix(0.22, 0.42, smoothstep(0.08, 0.95, hClamped));
  vec2 warped = p + vec2(warp.x * curlStrength + fine * 0.12, warp.y * 0.16);

  float taper = mix(0.92, 0.15, smoothstep(0.0, 1.12, hClamped));
  float tongues = 0.13 * sin(warped.x * 5.4 + vSeed * 3.2) * (1.0 - isLantern) * smoothstep(0.08, 0.72, hClamped);
  float radial = abs(warped.x) / max(taper, 0.08);

  float baseCurve = smoothstep(-0.22, 0.08, q.y + 0.10 * max(0.0, 1.0 - radial * radial));
  float heightScale = (0.86 + 0.26 * uIntensity) * mix(1.0, 0.92, isSide);
  float verticalFade = 1.0 - smoothstep(0.06, 1.18 * heightScale, q.y + tongues - warp.y * 0.22);

  float nField = 0.5 + 0.5 * fbm(vec2(warped.x * 2.5, warped.y * 2.1 - t * 0.92) + vSeed * 9.3);
  float bodyShape = (1.0 - smoothstep(0.18, 1.02, radial)) * verticalFade * baseCurve;

  float heat = bodyShape * (0.66 + 0.60 * nField + 0.18 * fine);
  float dy = p.y - 0.18;
  float coreBoost = exp(-(p.x * p.x * 5.2 + dy * dy * 7.8));
  heat = clamp(heat + coreBoost * 0.36 * baseCurve * min(uIntensity, 1.3), 0.0, 1.18);

  // Detached curling tip licks
  float wispZone = smoothstep(0.55, 0.92, q.y) * (1.0 - smoothstep(0.95, 1.42, q.y))
                 * (1.0 - smoothstep(0.16, 0.84, abs(p.x)));
  float wisp = smoothstep(0.58, 0.79, nField + 0.16 * fine) * wispZone * 0.58 * (1.0 - isLantern);
  heat = max(heat, wisp);

  // Doomstyle Painterly Cel-Glow Palette vs Smooth Realistic Volumetric
  vec3 cDeepRed  = vec3(0.82, 0.18, 0.05);
  vec3 cOrange   = vec3(0.98, 0.43, 0.09);
  vec3 cAmber    = vec3(1.00, 0.68, 0.16);
  vec3 cYellow   = vec3(1.00, 0.89, 0.36);
  vec3 cCreamHot = vec3(1.00, 0.97, 0.78);

  vec3 painterlyCol = cDeepRed;
  painterlyCol = mix(painterlyCol, cOrange,   smoothstep(0.18, 0.30, heat));
  painterlyCol = mix(painterlyCol, cAmber,    smoothstep(0.36, 0.50, heat));
  painterlyCol = mix(painterlyCol, cYellow,   smoothstep(0.58, 0.74, heat));
  painterlyCol = mix(painterlyCol, cCreamHot, smoothstep(0.84, 1.04, heat));

  vec3 realCol = mix(cDeepRed * 0.9, cOrange,   smoothstep(0.10, 0.38, heat));
  realCol      = mix(realCol,        cAmber,    smoothstep(0.32, 0.60, heat));
  realCol      = mix(realCol,        cYellow,   smoothstep(0.56, 0.84, heat));
  realCol      = mix(realCol,        cCreamHot, smoothstep(0.82, 1.10, heat));

  vec3 fireColor = mix(painterlyCol, realCol, uStyle);

  float edgeLow  = mix(0.20, 0.11, uStyle);
  float edgeHigh = mix(0.30, 0.42, uStyle);
  float flameAlpha = smoothstep(edgeLow, edgeHigh, heat);

  vec2 haloP = vec2(q.x * 0.64, (q.y - 0.34) * 0.76);
  float haloDist = length(haloP);
  float flicker = 0.92 + 0.08 * sin(t * 2.3 + vSeed * 11.0) * cos(t * 1.6 + vSeed * 5.0);
  float halo = exp(-haloDist * haloDist * 2.4) * 0.46 * haloMul * uIntensity * flicker;
  vec3 haloColor = mix(vec3(0.96, 0.39, 0.09), vec3(1.0, 0.72, 0.24), clamp(1.0 - haloDist, 0.0, 1.0));

  float outAlpha = clamp(flameAlpha + halo * (1.0 - flameAlpha), 0.0, 1.0);
  vec3 outColor = (fireColor * flameAlpha + haloColor * halo * (1.0 - flameAlpha * 0.85))
                / max(outAlpha, 0.0001);

  outColor = min(outColor * (0.95 + 0.07 * uIntensity), vec3(1.0, 0.98, 0.88));
  if (outAlpha < 0.004) discard;
  gl_FragColor = vec4(outColor, outAlpha);
}
`;

export const CAMP_EMBER_VERTEX_SHADER = /* glsl */ `
attribute vec4 aEmber; // (originX, originY, speed, phase)
attribute float aSize;

uniform float uTime;
uniform float uPixelRatio;
uniform float uIntensity;
uniform float uScaleY;

varying float vLife;
varying float vTwinkle;

void main() {
  float life = fract(uTime * aEmber.z * 0.21 + aEmber.w);
  vLife = life;

  float sway = sin(life * 8.5 + aEmber.w * 28.0) * 12.0 * life;
  float rise = life * (150.0 + 55.0 * uIntensity);
  float driftX = life * 26.0 + sway;

  vec2 scenePos = vec2(aEmber.x + driftX, aEmber.y - rise);
  vTwinkle = 0.62 + 0.38 * sin(uTime * 10.5 + aEmber.w * 37.0);

  vec3 worldPos = vec3(scenePos.x, 386.0 - scenePos.y, 2.5);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(worldPos, 1.0);

  float shrink = 1.0 - life * 0.62;
  gl_PointSize = aSize * shrink * uScaleY * uPixelRatio * (0.85 + 0.28 * uIntensity);
}
`;

export const CAMP_EMBER_FRAGMENT_SHADER = /* glsl */ `
varying float vLife;
varying float vTwinkle;

void main() {
  vec2 uv = gl_PointCoord * 2.0 - 1.0;
  float d = length(uv);
  float core = smoothstep(0.62, 0.0, d);
  float glow = exp(-d * d * 3.6);

  float fadeIn = smoothstep(0.0, 0.14, vLife);
  float fadeOut = 1.0 - smoothstep(0.55, 1.0, vLife);
  float alpha = clamp((core * 0.95 + glow * 0.52) * fadeIn * fadeOut * vTwinkle, 0.0, 1.0);

  vec3 col = mix(vec3(1.0, 0.50, 0.12), vec3(1.0, 0.95, 0.68), core);
  if (alpha < 0.01) discard;
  gl_FragColor = vec4(col, alpha);
}
`;

export const CAMP_SNOW_VERTEX_SHADER = /* glsl */ `
attribute vec4 aFlake; // (originX, originY, speed, phase)
attribute float aSize;

uniform float uTime;
uniform float uPixelRatio;
uniform float uSnowIntensity;
uniform float uScaleY;

varying float vAlpha;
varying float vWarmth;

void main() {
  float fallSpeed = aFlake.z * (0.55 + 0.65 * uSnowIntensity);
  float y = mod(aFlake.y + uTime * fallSpeed * 42.0, 398.0) - 6.0;
  float sway = sin(uTime * (0.75 + aFlake.z) + aFlake.w * 31.4) * (10.0 + aSize * 2.2);
  float x = mod(aFlake.x + uTime * 7.5 + sway + 686.0, 686.0);

  vec3 worldPos = vec3(x, 386.0 - y, 3.0);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(worldPos, 1.0);

  // Subtle warm golden tint when snowflakes pass through the campfire glow halo
  float distFire = length(vec2(x - 343.0, y - 285.0));
  vWarmth = exp(-distFire * distFire / 11500.0);

  float edgeFade = smoothstep(-6.0, 16.0, y) * (1.0 - smoothstep(362.0, 392.0, y));
  vAlpha = clamp(uSnowIntensity * 0.72, 0.0, 0.92) * (0.48 + 0.52 * (aSize / 6.4)) * edgeFade;

  gl_PointSize = aSize * uScaleY * uPixelRatio;
}
`;

export const CAMP_SNOW_FRAGMENT_SHADER = /* glsl */ `
varying float vAlpha;
varying float vWarmth;

void main() {
  vec2 uv = gl_PointCoord * 2.0 - 1.0;
  float d = length(uv);
  float flake = smoothstep(0.95, 0.18, d);
  float alpha = flake * vAlpha;
  if (alpha < 0.01) discard;

  vec3 coolSnow = vec3(0.91, 0.95, 1.0);
  vec3 fireLitSnow = vec3(1.0, 0.87, 0.66);
  vec3 col = mix(coolSnow, fireLitSnow, vWarmth * 0.65);

  gl_FragColor = vec4(col, alpha);
}
`;
