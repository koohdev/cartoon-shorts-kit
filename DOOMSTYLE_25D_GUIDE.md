# Doomstyle 2.5D Studio — Master AI Recreation Blueprint

This guide documents the complete **Doomstyle 2.5D** visual language, reusable character rig, South Park stepped cutout animation engine, universal backlit 2.5D silhouette system, analog cinema film grain, and 3-layer SVG + Three.js GLSL/HDRI stage architecture used across **Cosmic Sea**, **End of Time (Citadel)**, **Winter Camp**, and **Doomstadt**.

Any AI coding agent or engineer can use these Markdown specs to recreate the exact look, feel, proportions, lighting, and animation timing in this repo or in a brand-new project.

---

## Documentation Index

| Document | What It Covers |
| --- | --- |
| **[`docs/CHARACTER_SYSTEM.md`](docs/CHARACTER_SYSTEM.md)** | Exact proportions, zero-gap head-to-collar lock math, relaxed idle arm calibration, `defineCharacter()` blueprint schema, 6 painterly SVG surface textures (`wool`, `fur`, `metal`, `chrome`, `leather`, `paper`), mount props (`cosmic-surfboard`), auras, variants, and the full **Silver Surfer** walkthrough. |
| **[`docs/ANIMATION_SYSTEM.md`](docs/ANIMATION_SYSTEM.md)** | South Park stepped paper-cutout animation spec: hold-keyframe intervals, zero tweening, Hop-Waddle (hidden knees + sliding oval feet), pop mouths, Canadian split-head hinge, shoulder-only 2-pose snaps + hand swaps, and 1-frame `-100% X` flip turns. |
| **[`docs/SCENE_AND_SILHOUETTE_SPEC.md`](docs/SCENE_AND_SILHOUETTE_SPEC.md)** | 5-plane 2.5D depth layout (`686x386` 16:9 stage), exact color palettes for **Cosmic Sea** (procedural Equirectangular HDRI + custom GLSL ocean + cartoon-kit sea swells), **End of Time**, **Winter Camp**, and **Doomstadt**, backlit 2.5D silhouette `<feColorMatrix>` recipes, and analog film grain (`FilmGrainOverlay`). |
| **[`docs/ENV_25D_ROOM_AND_EXTERIOR_SPEC.md`](docs/ENV_25D_ROOM_AND_EXTERIOR_SPEC.md)** | **Mandatory standard for all new scenes**: 2.5D perspective room/house shells, recessed beveled windows, realistic exterior vistas, receding 2.5D mine shafts/tunnels, organic mud terrain, atmospheric dust motes (no confetti dots), headgear face clearance, running stride rules, and shot packing checklist. |

---

## Core Aesthetic Pillars (Do Not Compromise)

1. **Tactile 2.5D Illustrated Cutout — Never Generic Flat Vector or 3D Plastic**:
   - Every surface combines a **directional light-to-shadow `<linearGradient>`** (`fireOnRight` or cosmic key light) + a **tactile `<pattern>` overlay** (`wool`, `fur`, `metal`, `chrome`, `leather`, `paper`) + a **warm or cosmic rim-light stroke** on the light-facing edge.
   - Props (tents, caravan, obsidian desk, gothic columns, statues, cosmic surfboard) are drawn in **2.5D layered planes** with distinct front/side facets, drop shadows, and atmospheric depth separation.
2. **Universal Backlit 2.5D Silhouette Mode**:
   - Every scene supports an instant **Silhouettes (`S`)** toggle.
   - Characters crush into deep obsidian silhouettes (`#080A14`) surrounded by a crisp **1.25px backlit rim halo** colored by `palette.rimLight`, while **glowing eyes, campfire flames, Sacred Timeline ribbons, TemPad holograms, and Silver Surfer's cosmic wake remain luminous** outside the silhouette filter.
3. **Human-Crafted Character Proportions & Silhouette Identity**:
   - Characters never share a lazy recolored rectangle: Beast has a barrel chest (`armOffsetX: 21`), Nightcrawler is lean and agile (`armOffsetX: 17`) with a curling spade tail, Silver Surfer hovers (`hoverOffsetY: -12`) on a 2.5D liquid-chrome surfboard with balanced surfer arms, and Doom/Magneto/Kang drape heavy layered cloaks with bespoke clasps and headgear.
   - **Zero Head Gap Rule**: The torso neck connector (`y="-66"`, `height="13"`) always seats cleanly behind the chin (`head translate(0, -59)` with oval bottom at `y="+2"` → global `y="-57"`), guaranteeing zero floating head gap even during extreme head tilts or flaps.
4. **Stepped Stop-Motion Animation (Zero Easing)**:
   - Character animations snap cleanly on hold keyframes (`140ms–280ms`) via `computeCutoutFrame(action, tick)`—no CSS ease-in/out on limbs, mouths, or turns.

---

## Reusable Code Architecture

```text
src/
├── stage/
│   ├── index.ts                 # Public barrel export for the 2.5D stage kit
│   ├── stageDefs.tsx            # STAGE_W (686), STAGE_H (386), SilhouetteFilterDef, StageLandmarkGroup
│   ├── FilmGrainOverlay.tsx     # Stepped ~10fps SVG feTurbulence analog cinema grain overlay (G)
│   └── CompositeStage25D.tsx    # Reusable 3-layer stage (Backdrop SVG + Shader Canvas + Foreground SVG + Grain + PNG/SVG export)
│
├── characters/
│   ├── system/
│   │   ├── index.ts             # Public barrel export for the character & animation kit
│   │   ├── types.ts             # CharacterDefinition, CharacterVariant, CutoutFrameState, MountPropId
│   │   ├── roster.ts            # defineCharacter(), CHARACTER_ROSTER, scene rosters, resolveCharacterConfig()
│   │   ├── useCutoutFrame.ts    # Pure computeCutoutFrame() + useCutoutFrame() stepped clock
│   │   ├── CharacterRig.tsx     # Universal 2.5D paper-cutout rig (lighting, shadows, silhouette, mounts)
│   │   ├── RigTextures.tsx      # Shared SVG <pattern> library (wool, fur, metal, chrome, leather, paper)
│   │   ├── RigBody.tsx          # Back cape/tail, hidden-knee legs/feet, relaxed shoulder-pivot arms/hands, neck/torso
│   │   ├── RigOutfits.tsx       # Bespoke character torso outfits (Doom, Magneto, Beast, Kurt, Kang, Surfer)
│   │   ├── RigHead.tsx          # Head oval, headgear, hair, facial marks, Canadian flap split
│   │   ├── RigFaceExpressions.tsx # Stepped pop mouths + connected/gold/cosmic-white eyes
│   │   └── RigMountsAndAuras.tsx  # Hovering mounts (Cosmic Surfboard) & character auras (Power Cosmic, Bamf, etc.)
│   │
│   ├── sea/                     # Cosmic Sea scene (Procedural HDRI + Custom GLSL ocean + Cartoon-Kit waves + Silver Surfer)
│   ├── citadel/                 # End of Time scene (He Who Remains + Silver Surfer)
│   ├── camp/                    # Winter Camp scene (Beast, Nightcrawler, Magneto, Doom, Silver Surfer)
│   └── doom/                    # Doomstadt burning fortress portrait scene
```

---

## Quick-Start: Add a New Character in 4 Steps

1. **Extend union types** in `src/characters/system/types.ts` (add your new `CharacterId`, and any new `TorsoStyleId` / `HeadgearId` / `MountPropId` if needed).
2. **Author the blueprint** in `src/characters/system/roster.ts` using `defineCharacter({ ... })` with `shortLabel`, `scenes: ["citadel", "camp"]`, `proportions`, `textures`, `anatomy`, `palette`, and 2–3 switchable `variants`.
3. **Add bespoke outfit/head detail** (only if introducing a brand-new `torsoStyle`, `headgear`, or `mountProp`) in `RigOutfits.tsx`, `RigHead.tsx`, or `RigMountsAndAuras.tsx`.
4. **Add landmark metadata** in `src/logic/studioState.ts` (`CAMP_LANDMARKS`). The dock selectors, variant pickers, state sanitizers, silhouette halos, and all 6 South Park cutout animations wire up automatically!

---

## Quick-Start: Add a New 2.5D Scene in 3 Steps

1. **Wrap your scene in `<CompositeStage25D>`** from `src/stage` (gives you the exact `686x386` 16:9 stage, 3-layer z-stack, and PNG + merged-SVG export for free).
2. **Build 5 depth planes** inside `backdropContent` and `foregroundContent`:
   - Plane 1: Luminous sky/void focal source (Sacred Timeline, aurora/moon, or burning sky)
   - Plane 2: Far silhouette architecture/mountains
   - Plane 3: Midground 2.5D props wrapped in `<SilhouetteFilterDef preset="architecture" />` when `silhouetteMode` is on
   - Plane 4: Live Three.js Orthographic GLSL shader canvas (`shaderLayer`)
   - Plane 5: `<CharacterRig silhouetteMode={silhouetteMode} />` + foreground silhouette framing columns/props
3. **Keep glowing elements outside silhouette crush** so fires, eyes, holograms, and cosmic trails blaze against the dark 2.5D silhouettes.
