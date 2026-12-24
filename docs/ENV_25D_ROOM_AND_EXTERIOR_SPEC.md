# 2.5D Room, House & Exterior Environment Spec

Every new scene built in this studio (interior room, wooden house, basement, tunnel, mine shaft, or outdoor yard) **must** be constructed as a **true 2.5D perspective space** — never a flat straight-on wall, flat rectangle building, or flat cutout trapezoid.

---

## 1. Mandatory 2.5D Interior Room / House Formula

1. **Perspective Shell (5 Planes, One Vanishing Point)**:
   - Place the central back wall inset inside the `686×386` frame (e.g., `x = 120..566`) with **angled left and right side return walls** sloping outward to the frame edges.
   - Angle **ceiling rafters, wall wainscoting, baseboards, and floorboard planks** toward a single soft horizon vanishing point near `(343, 150..185)`.
   - Shade side return walls `15%–28%` darker than the back wall and add subtle corner ambient-occlusion gradients where planes meet.
2. **Recessed Beveled Openings (Windows & Doorways)**:
   - Cut openings with `fillRule="evenodd"` so the live `HdriSkyCanvas` shines through.
   - Draw **inner side jambs** (left/right trapezoid reveals), a **darkened top header shadow**, and a **deep projecting wooden sill** catching key light.
   - Add thin beveled sash mullions and subtle diagonal frosted-glass specular streaks.
3. **Protruding 2.5D Architecture & Props**:
   - Brick hearths, chimneys, cabinets, shelves, and tables must show at least **two visible facets** (lit front face + shaded side return face) plus an **underside soffit/shadow** and **corbel/bracket depth**.
   - Cast soft directional shadows onto the back wall and floor planks.
4. **Realistic Window Exteriors**:
   - Never draw blocky flat squares with solid stroke smoke lines outside a window.
   - Always layer: **HDRI sky → distant hazy mountain ridge with fine treeline → 2.5D neighbor shacks/houses (front + side wall, sloped corrugated roof, siding seams, shuttered windows, porches) → soft multi-puff fading smoke clouds → split-rail fence / alley / swaying weeds → atmospheric mist veil**.

---

## 2. Mandatory 2.5D Exterior Shaft / Tunnel / Structure Formula

1. **Receding Perspective Cavity**:
   - Any mine shaft, cave, doorway, or alley opening must recede inward with **3+ stepped inner perspective frames** (e.g., shrinking timber bents lining side walls and ceiling) converging toward a lit or dark vanishing point.
2. **Beveled Timber & Stone Facets**:
   - Outer vertical posts, crossbeams, and snapped braces require a **lit front/inner face + shaded side plane + underside rim catch-light** and iron bolt/bracket plates.
   - Surround embankments with **layered angular rock facets and strata ledges** rather than a single smooth flat dome.
3. **2.5D Secondary Structures & Tracks**:
   - Sheds, hoist houses, and carts show front + side walls + open interior depth + overhanging roofs.
   - Rails, paths, and roads **converge toward the opening vanishing point** with 3D sleepers/ties spaced tighter in the distance.

---

## 3. Ground Terrain & Mud Standard

- Never represent mud puddles with bare hollow concentric rings.
- Build terrain with: **irregular organic mud banks → churned diagonal wheel/boot ruts → layered glossy puddles reflecting key light colors → mud mounds & dark clots around props → dynamic splash plumes kicked up behind running boots**.

---

## 4. Atmospheric Dust Standard (No Confetti Dots)

- **Never scatter bright red/yellow/orange particle dots evenly across the entire sky or dark backdrop.**
- Reuse the studio's existing **atmospheric dust haze pattern** (`src/shaders/sotrShot10Glsl.ts` & `src/characters/sotr/Shot10ForegroundHerbs.tsx`):
  - Layered drifting `fbm()` haze/smoke veil tinted by the scene's light source.
  - Soft subtle **dust motes suspended strictly inside the active light cone** (window sunbeam or fire-portal glow cone).
  - For fire scenes, keep flames roaring inside the opening, smoke billowing overhead with warm under-lighting, and floating ash flakes subtle and dark — zero dot-spam confetti.

---

## 5. Character Visibility, Headgear & Running Stride Rules

- **Headgear Clearance**: Inside `RigHead.tsx`, the head spans `y = -40` (crown) to `y = +2` (chin), brows sit at `y = -27..-32`, and eyes sit at `y = -21..-26`. Any attached helmet/hat **must** translate high enough (e.g. `translate(0, -37)` for `MinerHelmetProp`) so the brim clears the eyebrows and **100% of the face remains legible**.
- **Running Motion**: Never leave fleeing/running characters static at the feet. Drive smooth sinusoidal `leftFootX`/`rightFootX` (`±8..10px`), boot lift `leftFootY`/`rightFootY` (`-6..0px`), forward `bodyTiltDeg` lean, pumping `leftArmAngleDelta`/`rightArmAngleDelta`, and grounded contact shadows + mud splashes.
- **Handheld Props**: Keep biscuits, mugs, and small handheld food realistic (`scale ≈ 0.48–0.58` on child rigs) with **no leftover white napkin polygons** sticking out beneath them unless explicitly framed on a plate.

---

## 6. Modularity & Asset Packing Checklist

- Keep every new/modified `.ts` / `.tsx` module **under 24 KB** by splitting exterior vistas, terrain/mud layers, and standalone props into focused files.
- Keep timeline and kinematics math in **pure OOP controller classes** with `node:test` unit tests.
- When packing a shot, register every standalone character, prop, environment module, and FX shader in `src/library/sotrShot<N>Library.json` and include a matching preview in `SotrShot<N>PreviewArtwork.tsx`.
