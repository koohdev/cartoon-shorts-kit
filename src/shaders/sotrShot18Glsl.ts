/**
 * Fast custom GLSL shader for Shot 18 (Drusilla Sickle Reaping Stage):
 *   - Overcast silver stage atmosphere + subtle scarlet-gold rim warmth
 *   - Intermittent camera lens flash glint sweeping gently behind Drusilla
 */
export const SHOT18_REAPING_STAGE_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uWind;
  uniform float uFlash;
  uniform float uSilhouette;
  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 34.53);
    return fract(p.x * p.y);
  }

  void main() {
    vec2 uv = vUv;
    // Cool overcast stage top wash
    float topWash = smoothstep(0.32, 0.98, uv.y) * 0.22;
    vec3 skyCol = vec3(0.24, 0.27, 0.34) * topWash;

    // Subtle Capitol spotlight & flash pulse behind central lectern
    float dCenter = length((uv - vec2(0.5, 0.56)) * vec2(1.2, 1.45));
    float spot = exp(-dCenter * 2.8) * (0.14 + uFlash * 0.32);
    vec3 spotCol = mix(vec3(0.95, 0.84, 0.62), vec3(1.0, 0.96, 0.90), clamp(uFlash, 0.0, 1.0)) * spot;

    // Tiny swirling dust/ash flecks
    vec2 g = vec2(uv.x * 30.0 - uTime * (0.5 + uWind * 0.2), uv.y * 18.0 - uTime * 0.14);
    float h = hash21(floor(g));
    vec2 f = fract(g) - 0.5 - (vec2(h, fract(h * 13.7)) - 0.5) * 0.5;
    float motes = smoothstep(0.10, 0.018, length(f)) * step(0.86, h) * 0.42;
    vec3 moteCol = vec3(0.86, 0.84, 0.80) * motes;

    vec3 col = skyCol + spotCol + moteCol;
    float alpha = clamp(topWash * 0.65 + spot * 0.55 + motes * 0.5, 0.0, 0.52);
    alpha *= mix(1.0, 1.15, uSilhouette);
    gl_FragColor = vec4(col, alpha);
  }
`;
