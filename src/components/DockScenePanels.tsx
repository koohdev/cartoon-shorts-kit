import React, { useState } from "react";
import {
  CAMP_MOOD_LIST,
  type CampCastLayout,
  type CampMoodId,
  type CampSettings,
  type CitadelSettings,
  type CitadelTimelineMode,
  type DoomMaskMode,
  type DoomSettings,
  type FireStyleMode,
  type SeaSettings,
  type TravelerPoseId,
} from "../logic/studioState";
import { SEA_HDRI_LIST } from "../characters/sea/seaHdri";
import {
  CAMP_CHARACTER_LIST,
  CHARACTER_ROSTER,
  type CharacterId,
} from "../characters/system";
import { CampObjectsPanel } from "./CampObjectsPanel";
import {
  BackgroundLayerStrip,
  CharacterActionStrip,
} from "./CharacterActionStrip";
import {
  ChoiceButton,
  ControlRow,
  SegmentedGroup,
  SliderControl,
  ToggleChip,
} from "./DockPrimitives";

const TIMELINE_MODES: { id: CitadelTimelineMode; label: string }[] = [
  { id: "sacred", label: "Sacred Timeline" },
  { id: "branching", label: "Branching" },
  { id: "shattered", label: "Shattered" },
];

const FIRE_MODES: { id: FireStyleMode; label: string }[] = [
  { id: "painterly", label: "Painterly" },
  { id: "realistic", label: "Realistic" },
  { id: "vector", label: "Vector" },
];

const POSE_OPTIONS: { id: TravelerPoseId; label: string }[] = [
  { id: "wave", label: "Classic" },
  { id: "warm", label: "Warm Hands" },
  { id: "stargaze", label: "Stargaze" },
];

const DOOM_MASK_MODES: { id: DoomMaskMode; label: string }[] = [
  { id: "split", label: "Split" },
  { id: "masked", label: "Mask" },
  { id: "unmasked", label: "Unmasked" },
];

const CAMP_LAYOUT_OPTIONS: { id: CampCastLayout; label: string }[] = [
  { id: "none", label: "None" },
  { id: "squad", label: "All 4" },
  { id: "duo", label: "Duo" },
  { id: "solo", label: "Solo" },
];

const SQUAD_CHARACTER_IDS: CharacterId[] = ["beast", "nightcrawler", "magneto", "doom"];

export const SeaDockPanels: React.FC<{
  tab: "ocean" | "surfer";
  sea: SeaSettings;
  grainEnabled: boolean;
  grainIntensity: number;
  onUpdateSea: (patch: Partial<SeaSettings>) => void;
  onUpdateGrainIntensity: (intensity: number) => void;
}> = ({ tab, sea, grainEnabled, grainIntensity, onUpdateSea, onUpdateGrainIntensity }) => {
  if (tab === "ocean") {
    const layers = sea.backgroundLayers;
    const toggleLayer = (key: keyof typeof layers) =>
      onUpdateSea({
        backgroundLayers: { ...layers, [key]: !layers[key] },
      });

    return (
      <div className="flex flex-col gap-2">
        <ControlRow label="HDRI Sky">
          <SegmentedGroup>
            {SEA_HDRI_LIST.map((preset) => (
              <ChoiceButton
                key={preset.id}
                active={sea.hdriPreset === preset.id}
                onClick={() => onUpdateSea({ hdriPreset: preset.id })}
                label={preset.label}
                testId={`sea-hdri-${preset.id}`}
              />
            ))}
          </SegmentedGroup>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <SliderControl
              id="sea-wave-chop"
              label="Wave Chop"
              value={sea.waveIntensity}
              min={0.3}
              max={1.6}
              step={0.05}
              display={`${Math.round(sea.waveIntensity * 100)}%`}
              onChange={(v) => onUpdateSea({ waveIntensity: v })}
            />
            <SliderControl
              id="studio-film-grain"
              label="Film Grain"
              value={grainEnabled ? grainIntensity : 0}
              min={0}
              max={1}
              step={0.02}
              display={`${Math.round((grainEnabled ? grainIntensity : 0) * 100)}%`}
              onChange={onUpdateGrainIntensity}
            />
          </div>
        </ControlRow>

        <BackgroundLayerStrip
          prefix="sea"
          items={[
            { id: "clouds", label: "Cloud Wisps", active: layers.clouds, onToggle: () => toggleLayer("clouds") },
            { id: "islands", label: "Far Islands", active: layers.islands, onToggle: () => toggleLayer("islands") },
            { id: "sailboat", label: "Sailboat", active: layers.sailboat, onToggle: () => toggleLayer("sailboat") },
            { id: "seagulls", label: "Seagulls", active: layers.seagulls, onToggle: () => toggleLayer("seagulls") },
          ]}
        />
      </div>
    );
  }

  const surferDef = CHARACTER_ROSTER.surfer;
  return (
    <div className="flex flex-col gap-2">
      <ControlRow label="Style">
        <SegmentedGroup>
          {surferDef.variants.map((v) => (
            <ChoiceButton
              key={v.id}
              active={sea.surferVariant === v.id}
              onClick={() => onUpdateSea({ surferVariant: v.id })}
              label={v.label}
              testId={`sea-surfer-${v.id}`}
            />
          ))}
        </SegmentedGroup>

        <SegmentedGroup>
          {POSE_OPTIONS.map((p) => (
            <ChoiceButton
              key={p.id}
              active={sea.pose === p.id}
              onClick={() => onUpdateSea({ pose: p.id })}
              label={p.label}
              testId={`sea-pose-${p.id}`}
            />
          ))}
        </SegmentedGroup>
      </ControlRow>

      <CharacterActionStrip
        prefix="sea"
        animAction={sea.animAction}
        heldProp={sea.heldProp}
        onChangeAnim={(animAction) => onUpdateSea({ animAction })}
        onChangeProp={(heldProp) => onUpdateSea({ heldProp })}
      />
    </div>
  );
};

export const CitadelDockPanels: React.FC<{
  tab: "timeline" | "kang";
  citadel: CitadelSettings;
  onUpdateCitadel: (patch: Partial<CitadelSettings>) => void;
}> = ({ tab, citadel, onUpdateCitadel }) => {
  const [selectedCitadelChar, setSelectedCitadelChar] = useState<"kang" | "surfer">("surfer");
  const activeDef = CHARACTER_ROSTER[selectedCitadelChar];
  const activeVariantId =
    selectedCitadelChar === "kang" ? citadel.kangVariant : citadel.surferVariant;

  if (tab === "timeline") {
    return (
      <ControlRow label="Timeline">
        <SegmentedGroup>
          {TIMELINE_MODES.map((m) => (
            <ChoiceButton
              key={m.id}
              active={citadel.timelineMode === m.id}
              onClick={() => onUpdateCitadel({ timelineMode: m.id })}
              label={m.label}
              testId={`citadel-timeline-${m.id}`}
            />
          ))}
        </SegmentedGroup>
        <SliderControl
          id="citadel-glow"
          label="Timeline Glow"
          value={citadel.glowIntensity}
          min={0.3}
          max={1.6}
          step={0.05}
          display={`${Math.round(citadel.glowIntensity * 100)}%`}
          onChange={(v) => onUpdateCitadel({ glowIntensity: v })}
        />
      </ControlRow>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <ControlRow label="Cast">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <SegmentedGroup>
            <ChoiceButton
              active={selectedCitadelChar === "kang"}
              onClick={() => setSelectedCitadelChar("kang")}
              label="He Who Remains"
              testId="citadel-select-kang"
            />
            <ChoiceButton
              active={selectedCitadelChar === "surfer"}
              onClick={() => {
                setSelectedCitadelChar("surfer");
                if (!citadel.showSurfer) onUpdateCitadel({ showSurfer: true });
              }}
              label="Silver Surfer"
              testId="citadel-select-surfer"
            />
          </SegmentedGroup>

          <SegmentedGroup>
            {activeDef.variants.map((v) => (
              <ChoiceButton
                key={v.id}
                active={activeVariantId === v.id}
                onClick={() =>
                  selectedCitadelChar === "kang"
                    ? onUpdateCitadel({ kangVariant: v.id })
                    : onUpdateCitadel({ surferVariant: v.id, showSurfer: true })
                }
                label={v.label}
                testId={`citadel-${selectedCitadelChar}-${v.id}`}
              />
            ))}
          </SegmentedGroup>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <ToggleChip
            active={citadel.showSurfer}
            onClick={() => onUpdateCitadel({ showSurfer: !citadel.showSurfer })}
            label="Silver Surfer"
            testId="citadel-toggle-surfer"
          />
          <SegmentedGroup>
            {POSE_OPTIONS.map((p) => (
              <ChoiceButton
                key={p.id}
                active={citadel.pose === p.id}
                onClick={() => onUpdateCitadel({ pose: p.id })}
                label={p.label}
                testId={`citadel-pose-${p.id}`}
              />
            ))}
          </SegmentedGroup>
        </div>
      </ControlRow>

      <CharacterActionStrip
        prefix="citadel"
        animAction={citadel.animAction}
        heldProp={citadel.heldProp}
        onChangeAnim={(animAction) => onUpdateCitadel({ animAction })}
        onChangeProp={(heldProp) => onUpdateCitadel({ heldProp })}
      />
    </div>
  );
};

export const CampDockPanels: React.FC<{
  tab: "atmosphere" | "fire" | "character" | "objects";
  camp: CampSettings;
  selectedChar: CharacterId;
  onSelectChar: (id: CharacterId) => void;
  onUpdateCamp: (patch: Partial<CampSettings>) => void;
}> = ({ tab, camp, selectedChar, onSelectChar, onUpdateCamp }) => {
  const activeCharId = camp.castLayout === "solo" ? camp.soloCharacter : selectedChar;
  const activeCharDef = CHARACTER_ROSTER[activeCharId];
  const activeVariantId = camp.variants[activeCharId] ?? activeCharDef.defaultVariant;

  const handleSelectCharacter = (id: CharacterId) => {
    onSelectChar(id);
    if (camp.castLayout === "none") {
      onUpdateCamp({ castLayout: "solo", soloCharacter: id });
    } else if (camp.castLayout === "solo") {
      onUpdateCamp({ soloCharacter: id });
    } else if (camp.castLayout === "duo") {
      if (id !== camp.leftCharacter && id !== camp.rightCharacter) {
        onUpdateCamp({ leftCharacter: camp.rightCharacter, rightCharacter: id });
      }
    } else if (!SQUAD_CHARACTER_IDS.includes(id)) {
      onUpdateCamp({
        castLayout: "duo",
        leftCharacter: "doom",
        rightCharacter: id,
      });
    }
  };

  const handleSelectVariant = (variantId: string) => {
    onUpdateCamp({
      variants: { ...camp.variants, [activeCharId]: variantId },
    });
  };

  if (tab === "atmosphere") {
    const layers = camp.backgroundLayers;
    const toggleLayer = (key: keyof typeof layers) =>
      onUpdateCamp({
        backgroundLayers: { ...layers, [key]: !layers[key] },
      });

    return (
      <div className="flex flex-col gap-2">
        <ControlRow label="Lighting">
          <SegmentedGroup>
            {CAMP_MOOD_LIST.map((m) => (
              <ChoiceButton
                key={m.id}
                active={camp.mood === m.id}
                onClick={() => onUpdateCamp({ mood: m.id as CampMoodId })}
                label={m.label}
                testId={`camp-mood-${m.id}`}
              />
            ))}
          </SegmentedGroup>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <SliderControl
              id="camp-fire-intensity"
              label="Fire Heat"
              value={camp.fireIntensity}
              min={0.4}
              max={1.6}
              step={0.05}
              display={`${Math.round(camp.fireIntensity * 100)}%`}
              onChange={(v) => onUpdateCamp({ fireIntensity: v })}
            />
            <SliderControl
              id="camp-snow-intensity"
              label="Snowfall"
              value={camp.snowIntensity}
              min={0}
              max={1.5}
              step={0.05}
              display={`${Math.round((camp.snowIntensity / 1.5) * 100)}%`}
              onChange={(v) => onUpdateCamp({ snowIntensity: v })}
            />
          </div>
        </ControlRow>

        <BackgroundLayerStrip
          prefix="camp"
          items={[
            { id: "hdriSky", label: "HDRI Sky", active: layers.hdriSky, onToggle: () => toggleLayer("hdriSky") },
            { id: "clouds", label: "Clouds & Mist", active: layers.clouds, onToggle: () => toggleLayer("clouds") },
            { id: "farPeaks", label: "Far Peaks", active: layers.farPeaks, onToggle: () => toggleLayer("farPeaks") },
            { id: "forest", label: "Pine Forest", active: layers.forest, onToggle: () => toggleLayer("forest") },
          ]}
        />
      </div>
    );
  }

  if (tab === "fire") {
    return (
      <ControlRow label="Style">
        <SegmentedGroup>
          {FIRE_MODES.map((m) => (
            <ChoiceButton
              key={m.id}
              active={camp.fireMode === m.id}
              onClick={() => onUpdateCamp({ fireMode: m.id })}
              label={m.label}
              testId={`camp-fire-${m.id}`}
            />
          ))}
        </SegmentedGroup>
        <SliderControl
          id="camp-fire-scale"
          label="Flame Intensity"
          value={camp.fireIntensity}
          min={0.4}
          max={1.6}
          step={0.05}
          display={`${Math.round(camp.fireIntensity * 100)}%`}
          onChange={(v) => onUpdateCamp({ fireIntensity: v })}
        />
      </ControlRow>
    );
  }

  if (tab === "objects") {
    return <CampObjectsPanel camp={camp} onUpdateCamp={onUpdateCamp} />;
  }

  const activeVariantHint = activeCharDef.variants.find(
    (v) => v.id === activeVariantId
  )?.actorHint;

  return (
    <div className="flex flex-col gap-2">
      <ControlRow label="Cast">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <SegmentedGroup>
            {CAMP_LAYOUT_OPTIONS.map((opt) => (
              <ChoiceButton
                key={opt.id}
                active={camp.castLayout === opt.id}
                onClick={() => onUpdateCamp({ castLayout: opt.id })}
                label={opt.label}
                testId={`camp-layout-${opt.id}`}
              />
            ))}
          </SegmentedGroup>

          <SegmentedGroup>
            {CAMP_CHARACTER_LIST.map((ch) => (
              <ChoiceButton
                key={ch.id}
                active={activeCharId === ch.id}
                onClick={() => handleSelectCharacter(ch.id)}
                label={ch.shortLabel}
                testId={`camp-char-${ch.id}`}
              />
            ))}
          </SegmentedGroup>
        </div>

        <SegmentedGroup>
          {POSE_OPTIONS.map((p) => (
            <ChoiceButton
              key={p.id}
              active={camp.pose === p.id}
              onClick={() => onUpdateCamp({ pose: p.id })}
              label={p.label}
              testId={`camp-pose-${p.id}`}
            />
          ))}
        </SegmentedGroup>
      </ControlRow>

      <ControlRow label="Variant" bordered>
        <div className="flex items-center gap-1.5 text-xs text-[#94A1BE] min-w-0 truncate">
          <span className="font-semibold text-[#F5EFE0]">{activeCharDef.name}</span>
          {activeVariantHint && (
            <>
              <span aria-hidden="true" className="hidden sm:inline text-[#5C6884]">·</span>
              <span className="hidden sm:inline truncate text-[#8592AE]">
                {activeVariantHint}
              </span>
            </>
          )}
        </div>
        <SegmentedGroup>
          {activeCharDef.variants.map((v) => (
            <ChoiceButton
              key={v.id}
              active={activeVariantId === v.id}
              onClick={() => handleSelectVariant(v.id)}
              label={v.label}
              testId={`camp-variant-${activeCharId}-${v.id}`}
            />
          ))}
        </SegmentedGroup>
      </ControlRow>

      <CharacterActionStrip
        prefix="camp"
        animAction={camp.animAction}
        heldProp={camp.heldProp}
        onChangeAnim={(animAction) => onUpdateCamp({ animAction })}
        onChangeProp={(heldProp) => onUpdateCamp({ heldProp })}
      />
    </div>
  );
};

export const DoomDockPanels: React.FC<{
  tab: "doom" | "fire";
  doom: DoomSettings;
  onUpdateDoom: (patch: Partial<DoomSettings>) => void;
}> = ({ tab, doom, onUpdateDoom }) => {
  if (tab === "doom") {
    return (
      <ControlRow label="Mask">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <SegmentedGroup>
            {DOOM_MASK_MODES.map((m) => (
              <ChoiceButton
                key={m.id}
                active={doom.maskMode === m.id}
                onClick={() => onUpdateDoom({ maskMode: m.id })}
                label={m.label}
                testId={`doom-mask-${m.id}`}
              />
            ))}
          </SegmentedGroup>
          <ToggleChip
            active={doom.showBrokenOverlay}
            onClick={() => onUpdateDoom({ showBrokenOverlay: !doom.showBrokenOverlay })}
            label="Title Overlay"
            testId="doom-toggle-broken"
          />
        </div>
        <SliderControl
          id="doom-eye-glow"
          label="Eye Glow"
          value={doom.glowIntensity}
          min={0.3}
          max={1.6}
          step={0.05}
          display={`${Math.round(doom.glowIntensity * 100)}%`}
          onChange={(v) => onUpdateDoom({ glowIntensity: v })}
        />
      </ControlRow>
    );
  }

  return (
    <ControlRow label="Style">
      <SegmentedGroup>
        {FIRE_MODES.map((m) => (
          <ChoiceButton
            key={m.id}
            active={doom.fireMode === m.id}
            onClick={() => onUpdateDoom({ fireMode: m.id })}
            label={m.label}
            testId={`doom-fire-${m.id}`}
          />
        ))}
      </SegmentedGroup>
      <SliderControl
        id="doom-fire-intensity"
        label="Inferno Heat"
        value={doom.fireIntensity}
        min={0.4}
        max={1.6}
        step={0.05}
        display={`${Math.round(doom.fireIntensity * 100)}%`}
        onChange={(v) => onUpdateDoom({ fireIntensity: v })}
      />
    </ControlRow>
  );
};
