# 2.5D Scene Architecture, Palettes & Backlit Silhouette Spec

This document captures the exact composition rules, color palettes, backlit 2.5D silhouette filters, and 3-layer SVG + Three.js GLSL shader canvas architecture shared across **End of Time (Citadel)**, **Winter Camp**, and **Doomstadt**.

---

## 1. Master Stage Geometry & 3-Layer Stack (`CompositeStage25D`)

All stages render in an exact **16:9 theatrical aspect ratio**:

- **Logical ViewBox**: `0 0 686 386` (`STAGE_W = 686`, `STAGE_H = 386`)
- **Responsive Viewport Frame**: `aspect-[686/386] max-h-full max-w-[1280px] rounded-2xl`
- **3-Layer Composite Stack + Film Grain**:
  1. **Layer 1 — Backdrop SVG (`z-0`, or `z-10` when `shaderBehindBackdrop` is enabled)**: Sky/cosmic void, glowing horizon or Sacred Timeline, far mountains/architecture, or cartoon-kit 2.5D ocean swells.
  2. **Layer 2 — Live Three.js Orthographic GLSL Shader Canvas (`z-10`, or `z-0` when `shaderBehindBackdrop` is enabled)**: Transparent or full-frame WebGL `<canvas>` running custom GLSL particle/fire/snow/HDRI-ocean shaders aligned pixel-for-pixel to `686×386`.
  3. **Layer 3 — Foreground SVG (`z-20`, `pointer-events-none` container with `pointer-events-auto` clickable landmarks)**: Characters (`<CharacterRig>`), foreground props (desk, cauldron, rooster-tail surf wake, crashing wave), and dark foreground 2.5D silhouette framing.
  4. **Layer 4 — Analog Cinema Film Grain (`z-30`, `<FilmGrainOverlay>`)**: Stepped ~10fps SVG `feTurbulence` fractal noise texture composited with `mix-blend-mode: overlay`, toggleable globally with `G`.

### Export Parity (`Stage25DHandle`)
- **PNG Export**: Rasterizes layers in exact visual order (Layer 1 → Layer 2 → Layer 3, or Shader → Layer 1 → Layer 3 when `shaderBehindBackdrop` is `true`) at 2× crisp resolution.
- **SVG Export**: Clones Layer 1 SVG and appends all children of Layer 3 SVG into a clean standalone vector file.

---

## 2. The 5-Plane 2.5D Depth Formula

To prevent flat, boring scenes, every Doomstyle 2.5D stage builds **5 distinct atmospheric depth planes**:

| Plane | Z-Role | Lighting & Value Rule |
| --- | --- | --- |
| **Plane 1: Luminous Focal Backdrop** | Behind everything | Highest luminance & saturation (Sacred Timeline ring, Aurora/Moon sky, or Doomstadt burning inferno sky). |
| **Plane 2: Far Silhouette Horizon** | `y = 140..250` | Cool desaturated silhouettes (castle battlements, alpine ridges, cosmic asteroid ruins) separating the bright sky from midground. |
| **Plane 3: Midground 2.5D Architecture & Props** | `y = 170..330` | Multi-plane 2.5D shapes (gothic cathedral arches, Time-Keepers statue, orrery, bookshelves, patched tents, crimson caravan). Crushed slightly darker when `silhouetteMode` is ON. |
| **Plane 4: Live GLSL Atmosphere** | Between Midground & Foreground | Additive-blended sparks, embers, temporal dust, snowfall, or painterly flames so particles drift *behind* characters and *in front* of backdrops. |
| **Plane 5: Characters & Foreground Silhouette Framing** | `y = 260..386` | Hero characters (`<CharacterRig>`) + darkest foreground anchors (obsidian columns, hearth stones, corner candelabra, antique desk) creating dramatic theatrical framing. |

---

## 3. Universal Backlit 2.5D Silhouette Filter Recipes (`stageDefs.tsx`)

The **Silhouettes (`S`)** toggle transforms any scene into crisp high-contrast backlit 2.5D art using `<SilhouetteFilterDef>`:

### Character Rim-Halo Silhouette (`preset="character"`)
```xml
<filter id="char-sil" x="-25%" y="-25%" width="150%" height="150%">
  <!-- Crush body to deep obsidian-indigo silhouette -->
  <feColorMatrix
    type="matrix"
    values="0.04 0 0 0 0.03  0 0.04 0 0 0.03  0 0 0.08 0 0.07  0 0 0 1 0"
    result="darkBody"
  />
  <!-- Dilate alpha by 1.25px and flood with character's palette.rimLight -->
  <feMorphology in="SourceAlpha" operator="dilate" radius="1.25" result="expanded" />
  <feFlood floodColor="#FFE08A" floodOpacity="0.78" result="rimColor" />
  <feComposite in="rimColor" in2="expanded" operator="in" result="rimHalo" />
  <feGaussianBlur in="rimHalo" stdDeviation="0.95" result="softRim" />
  <feMerge>
    <feMergeNode in="softRim" />
    <feMergeNode in="darkBody" />
  </feMerge>
</filter>
```

### Architecture & Midground Props (`preset="architecture"` / `"props"`)
- `architecture`: `0.16 0 0 0 0.02  0 0.17 0 0 0.03  0 0 0.24 0 0.07  0 0 0 1 0`
- `props`: `0.14 0 0 0 0.01  0 0.15 0 0 0.02  0 0 0.22 0 0.06  0 0 0 1 0`

### Golden Rule of Silhouettes
**Never apply the silhouette filter to self-luminous story elements.** Always keep these *outside* or *above* the filter:
- Character eyes (`#FFFFFF` for Silver Surfer, `palette.rimLight` for others)
- Silver Surfer's cosmic surfboard plasma wake
- Sacred Timeline ring & multiverse branches
- Campfire / Doomstadt inferno flames & lantern glass
- He Who Remains' holographic TemPad & glowing kintsugi gold seams

---

## 4. Exact Scene Color Palettes

### Scene 0: Cosmic Sea (`sea`)
- **Architecture**: Uses `shaderBehindBackdrop={true}` so a full-viewport **procedural Equirectangular HDRI** (`createSeaHdriTexture` `THREE.DataTexture`) + **custom GLSL reflective ocean & mist shader** renders behind layered **cartoon-kit 2.5D scalloped sea swells**, with **Silver Surfer** tilted dynamically (`translate(343, 294) rotate(-6.5)`) carving directly on top of the wave crest with a foreground rooster-tail spray plume.
- **HDRI Presets**:
  - `cosmic-sunset`: Zenith `#101233`, Mid `#4B2859`, Horizon `#F28D49`, Sun `#FFE89E`, Swells `#1B2E52 / #123C5C / #0A233A`, Foam `#FFF0D6`
  - `nebula-night`: Zenith `#06081A`, Mid `#1B1B4B`, Horizon `#3C5C9E`, Moon `#D8F4FF`, Nebula `#8D52E8`, Foam `#D4F7FF`
  - `storm-aurora`: Zenith `#07131F`, Mid `#113245`, Horizon `#3FA698`, Glow `#C8FFF0`, Aurora `#4AE8B5`, Foam `#D9FFF6`

### Scene 1: End of Time — Citadel Chamber (`citadel`)
- **Cosmic Void**: `#060712` → `#0D1126` → `#161B38`
- **Obsidian Architecture & Kintsugi Gold**: Stone `#0C0E1B` / `#161A2E`, molten gold seams `#F2C15A` & `#FFE8A3`
- **Sacred Timeline Modes**:
  - `sacred`: Luminous gold-white `#FFF6D6` / `#F7C654` / `#C48422`
  - `branching`: Electric cyan-violet `#6CEEFF` / `#9F7BFF` / `#FFE28A`
  - `shattered`: Crimson-magenta fracture `#FF5E7E` / `#B44CFF` / `#FFD166`
- **Cast Staging**: He Who Remains behind central desk `(343, 316, scale 1.06)`, Silver Surfer hovering in right cathedral arch `(548, 292, scale 0.86)`.

### Scene 2: Winter Camp (`camp`)
- **Midnight Camp**: Sky `#0E1130 → #1E254D → #38416B`, Mountains `#1B2242`, Snow `#9AA9C9 → #5D6C92 → #283254`, Hearth Glow `#FFB84D` / `#E67A28`.
- **Aurora Sky**: Sky `#091829 → #123045 → #234C5E`, Aurora Ribbons `#4CC9B0` / `#8CF0D8`.
- **Twilight Dusk**: Sky `#141036 → #3B2B5C → #A66368`, Cloud Rim `#E08B5E`.
- **2.5D Camp Assets**: Patched khaki canvas tents with bunting, crimson sunburst wooden caravan with green shutters, tripod cast-iron cauldron over stone-ringed hearth, snow-dusted crates/barrels/firewood.

### Scene 3: Doomstadt (`doomstadt`)
- **Inferno Sky**: `#1B0912 → #59161E → #C94A22 → #FFAE42`
- **Fortress Silhouette**: `#0F0C18` gothic spires with `#FF8B3D` ember back-rim
- **Hero Portrait**: Split / Full Mask / Unmasked Doctor Doom framed symmetrically with blazing emerald-gold eye glow (`glowIntensity`) and live GLSL inferno layer.

---

## 5. Software-WebGL Safe Three.js GLSL Canvas Pattern

For reliability across headless browsers, low-power GPUs, and PNG exports:
- Use `THREE.OrthographicCamera(0, 686, 386, 0, -10, 10)` so shader coordinates match SVG coordinates (`y_gl = 386 - y_svg`).
- Initialize `WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true })` inside a `try/catch` so environments without WebGL gracefully fall back to SVG layers.
- Call `gl.flush()` (or render right before capture) inside `captureCanvas()` and respect `animate === false` by rendering a crisp static frame instead of burning CPU in `requestAnimationFrame`.
- Always dispose geometries, materials, textures, and the renderer cleanly on unmount.
