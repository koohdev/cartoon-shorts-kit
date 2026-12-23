# Doomstyle 2.5D Character System Specification

This document specifies how to design, proportion, texture, and register characters in the reusable **Doomstyle 2.5D Character Kit** (`src/characters/system/`).

---

## 1. Coordinate System & Sacred Proportions

Every character renders inside a local SVG coordinate system rooted at the **ground contact point `(0, 0)`** (between the feet), then positioned on the `686x386` stage via `transform="translate(x, y) scale(scale)"`.

| Anatomical Anchor | Local Coordinates | Notes |
| --- | --- | --- |
| Ground / Shadow Center | `(0, 0)` | Cast shadow ellipse sits at `cy="2"`–`"3.5"`. Hovering characters (e.g. Silver Surfer) apply `proportions.hoverOffsetY` (e.g. `-12`) to the body+mount group while leaving the ground shadow anchored at `(0, 0)`. |
| Mount Prop Anchor | `y = 0 .. +12` | Seated directly under the feet (`RigMountProp`), inside the cutout transform so the mount rocks/tilts cleanly with the rider. |
| Oval Feet (Flat Bottom) | `y = -8.4 .. +2`, `x = ±1.8 .. ±19` | Simple flat-bottomed ovals that slide during Hop-Waddle with zero knee bend. |
| Hidden-Knee Legs | `y = -22 .. -4` | Rendered when stationary; hidden when `animAction === "walk"` so feet appear cleanly tucked under the torso/coat hem (`hemY = -11`). |
| Torso / Outfit | `y = -63 .. hemY` (`-20` idle, `-11` walk) | Standard width `±21` (`±24.5` for broad Beast, `±19.5` for lean Nightcrawler). |
| **Neck Connector (Zero-Gap Lock)** | `x = -12, y = -66, w = 24, h = 13` | **CRITICAL**: Never leave air between head and shoulders. The neck block sits at `y = -66..-53` directly behind the chin. |
| Shoulder Arm Pivots | `(±armOffsetX, -51)` | Default `armOffsetX = 18.5`, `armWidth = 10.8`. Arms are rigid rounded capsules (`height = 28`) rotating strictly from the shoulder anchor. |
| Head Pivot Center | `translate(0, -59)` | The symmetrical rounded face oval spans local `y = -40 .. +2` (global `y = -99 .. -57`), overlapping the neck connector by `9px` so tilting or flapping never creates a gap. |
| Eyes Row | Local head `y = -21.2`, `x = ±7.4` | Matches the iconic Doomstyle connected calm eyes, golden catlike eyes, or Silver Surfer's glowing pure-white cosmic eyes. |
| Mouth / Flap Split | Local head `y = -9` | Pop mouths swap around `y = -7.6 .. -10.4`; Canadian flap splits cleanly along `y = -9`. |

---

## 2. Character Layering Order (Back to Front)

Inside `<CharacterRig>`, sub-components always paint in this exact z-order so capes, tails, limbs, collars, and headgear layer like authentic 2.5D paper cutouts:

1. **Ground Shadow & Hearth/Cosmic Floor Bounce** (stationary at `y = 0`)
2. **Cutout Transform Group** (`translate(0, bodyBounceY + hoverOffsetY) rotate(bodyTiltDeg + gatherLean) scale(facingFlip, 1)`)
   - Inside `<g filter={silhouetteMode ? "url(#pid-silhouette)" : undefined}>`:
     1. `RigMountProp` (e.g., Silver Surfer's hovering Cosmic Surfboard)
     2. `RigBackCapeAndTail` (draped cloak or curling spade tail)
     3. `RigLegsAndBoots` (legs + sliding oval feet)
     4. `RigArms` (shoulder-pivoted stiff arms + swapped mitten/open/point hands)
     5. `RigTorso` (solid neck connector + bespoke `RigOutfitDetail`)
     6. `RigHeadAndAccessories` (back collar/hood mantle → ears → back hair → clipped face oval → eyes/glasses/nose/mouth → crown hair/helmet/visor → `RigAuraOverlay` → front cape clasps)
   - Outside silhouette filter (when `silhouetteMode === true`):
     - **Luminous Eyes** (`ellipse` at `x = ±7.2, y = -21.2`) and **Mount Energy Wake** so characters remain unmistakably alive in dark backlit silhouette scenes.

---

## 3. Shared Surface Texture Library (`RigTextures.tsx`)

Never fill large character shapes with flat untextured colors. Every gradient fill is paired with a second identical `<path>` filled with `url(#${pid}-tex-${kind})`:

| Texture Kind | Pattern Size | Visual Recipe | Used For |
| --- | --- | --- | --- |
| `wool` | `8×8` | Crosshatch weave + soft ivory diagonal fiber + dark felt dots | Doom tunic/cape, Magneto suit, Beast blazer, Kang quilted robe |
| `fur` | `10×10` | Angled dark navy tuft strokes + pale cyan moonlight tips | Beast face, mane, hands, feet |
| `metal` | `16×6` | Horizontal brushed steel highlights + dark bevel grooves + warm gold catch | Doom steel mask/armor, Magneto helmet, Kang armor |
| `chrome` | `14×14` | Diagonal pure-white liquid-mercury specular bands + cyan cosmic sheen + deep indigo reflection | Silver Surfer body, head, and Cosmic Surfboard |
| `leather` | `7×7` | Curved stitched grain arcs + subtle warm crease highlight | Nightcrawler jacket, belts, boots, Kang gauntlets |
| `paper` | `12×12` | Subtle matte illustrated paper fiber speckles | Human faces so characters integrate into painterly backdrops |

---

## 4. `defineCharacter()` Schema & Variant System

Characters are pure declarative records registered in `src/characters/system/roster.ts`. Any field overridden inside a `variant` automatically merges via `resolveCharacterConfig(id, variantId)`:

```ts
export const surfer = defineCharacter({
  id: "surfer",
  landmarkId: "citadel_surfer",
  shortLabel: "Surfer",
  name: "Silver Surfer (Norrin Radd)",
  title: "Sentinel of the Spaceways",
  summary: "Herald of the Power Cosmic gliding on his hovering liquid-chrome surfboard.",
  scenes: ["citadel", "camp"], // Automatically appears in both scenes!
  defaultVariant: "classic",
  proportions: {
    armOffsetX: 18.2,
    armWidth: 10.2,
    neckUsesSkin: true,
    friendlySmile: false,
    hoverOffsetY: -12, // Floats cleanly above ground shadow
  },
  variants: [
    {
      id: "classic",
      label: "Classic Chrome",
      actorHint: "Liquid-mercury herald & surfboard",
      facialMarks: "surfer-chrome-sheen",
      aura: "power-cosmic",
      mountProp: "cosmic-surfboard",
    },
    {
      id: "cosmic",
      label: "Power Cosmic",
      actorHint: "Radiant starburst chest & cyan wake",
      palettePatch: {
        skinLit: "#FFFFFF",
        skinMid: "#D8EEFF",
        rimLight: "#A8F6FF",
        auraPrimary: "#5EEFFF",
      },
    },
    {
      id: "black",
      label: "Surfer: Black",
      actorHint: "Obsidian-void cosmic fractures",
      facialMarks: "surfer-black-cracks",
      palettePatch: {
        skinLit: "#5B6485",
        skinMid: "#2A3045",
        skinShadow: "#121524",
        rimLight: "#C2A6FF",
        auraPrimary: "#9D7BFF",
      },
    },
  ],
  textures: { torso: "chrome", cape: "chrome", limbs: "chrome", head: "chrome", boots: "chrome" },
  anatomy: {
    hasCape: false,
    ears: "round",
    handStyle: "chrome-sleek",
    footStyle: "chrome-bare",
    tailStyle: "none",
    hairStyle: "none",
    headgear: "none",
    facialMarks: "surfer-chrome-sheen",
    torsoStyle: "surfer-chrome",
    accessories: [],
    aura: "power-cosmic",
    mountProp: "cosmic-surfboard",
    eyeStyle: "cosmic-white",
  },
  palette: {
    skinLit: "#F8FCFF", skinMid: "#C9D6E6", skinShadow: "#7184A3",
    suitLit: "#F5FAFF", suitMid: "#BDCDE0", suitShadow: "#677B99",
    // ...rimLight, auraPrimary, auraSecondary
  },
});
```

---

## 5. Directional Scene Integration Checklist

When placing any `<CharacterRig>` in a scene:

- Set `side="left"` when the scene's primary light source (campfire, Sacred Timeline window) is to the **right** of the character, and `side="right"` when light is to the **left**.
- This automatically flips:
  - The `<linearGradient>` light-to-shadow direction (`x1`/`x2`).
  - The cast ground shadow direction (fanning **away** from the light).
  - The subtle inward gather/surfing lean (`±1.8°` or `±3.5°` for mounted characters).
  - The rim-light stroke edge and eye glint direction.
  - Which arm raises during `gesture` / `talk` and which direction the Cosmic Surfboard nose points!
