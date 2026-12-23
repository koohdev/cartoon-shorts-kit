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
  CUTOUT_ANIMATION_OPTIONS,
  type CharacterId,
} from "../characters/system";
import { CampObjectsPanel } from "./CampObjectsPanel";
import { ChoiceButton, SliderControl } from "./DockPrimitives";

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
  { id: "wave", label: "Classic Stance" },
  { id: "warm", label: "Warm Hands" },
  { id: "stargaze", label: "Stargaze" },
];

const DOOM_MASK_MODES: { id: DoomMaskMode; label: string }[] = [
  { id: "split", label: "Split" },
  { id: "masked", label: "Mask" },
  { id: "unmasked", label: "Unmasked" },
];

const CAMP_LAYOUT_OPTIONS: { id: CampCastLayout; label: string }[] = [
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
    return (
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {SEA_HDRI_LIST.map((preset) => (
            <ChoiceButton
              key={preset.id}
              active={sea.hdriPreset === preset.id}
              onClick={() => onUpdateSea({ hdriPreset: preset.id })}
              label={preset.label}
              testId={`sea-hdri-${preset.id}`}
            />
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-4 sm:gap-5">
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
      </div>
    );
  }

  const surferDef = CHARACTER_ROSTER.surfer;
  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {surferDef.variants.map((v) => (
            <ChoiceButton
              key={v.id}
              active={sea.surferVariant === v.id}
              onClick={() => onUpdateSea({ surferVariant: v.id })}
              label={v.label}
              testId={`sea-surfer-${v.id}`}
            />
          ))}
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {POSE_OPTIONS.map((p) => (
            <ChoiceButton
              key={p.id}
              active={sea.pose === p.id}
              onClick={() => onUpdateSea({ pose: p.id })}
              label={p.label}
              testId={`sea-pose-${p.id}`}
            />
          ))}
        </div>
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar border-t border-white/[0.06] pt-2">
        <span className="mr-1 text-[11px] font-medium text-[#8D9AB5] whitespace-nowrap">
          Animation
        </span>
        {CUTOUT_ANIMATION_OPTIONS.map((a) => (
          <ChoiceButton
            key={a.id}
            active={sea.animAction === a.id}
            onClick={() => onUpdateSea({ animAction: a.id })}
            label={a.label}
            testId={`sea-anim-${a.id}`}
          />
        ))}
      </div>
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {TIMELINE_MODES.map((m) => (
            <ChoiceButton
              key={m.id}
              active={citadel.timelineMode === m.id}
              onClick={() => onUpdateCitadel({ timelineMode: m.id })}
              label={m.label}
              testId={`citadel-timeline-${m.id}`}
            />
          ))}
        </div>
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
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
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
          <span className="mx-1 h-4 w-px bg-white/[0.12] shrink-0" aria-hidden="true" />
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
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => onUpdateCitadel({ showSurfer: !citadel.showSurfer })}
            aria-pressed={citadel.showSurfer}
            data-testid="citadel-toggle-surfer"
            className={`min-h-[38px] rounded-lg px-3 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B942] ${
              citadel.showSurfer
                ? "bg-[#70E4FF]/15 text-[#CCF7FF] border border-[#70E4FF]/40"
                : "bg-white/[0.04] text-[#9AA6C4] border border-white/[0.08] hover:text-white"
            }`}
          >
            {citadel.showSurfer ? "Surfer: On" : "Surfer: Off"}
          </button>
          {POSE_OPTIONS.map((p) => (
            <ChoiceButton
              key={p.id}
              active={citadel.pose === p.id}
              onClick={() => onUpdateCitadel({ pose: p.id })}
              label={p.label}
              testId={`citadel-pose-${p.id}`}
            />
          ))}
        </div>
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar border-t border-white/[0.06] pt-2">
        <span className="mr-1 text-[11px] font-medium text-[#8D9AB5] whitespace-nowrap">
          Animation
        </span>
        {CUTOUT_ANIMATION_OPTIONS.map((a) => (
          <ChoiceButton
            key={a.id}
            active={citadel.animAction === a.id}
            onClick={() => onUpdateCitadel({ animAction: a.id })}
            label={a.label}
            testId={`citadel-anim-${a.id}`}
          />
        ))}
      </div>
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
    if (camp.castLayout === "solo") {
      onUpdateCamp({ soloCharacter: id });
    } else if (camp.castLayout === "duo") {
      if (id !== camp.leftCharacter && id !== camp.rightCharacter) {
        onUpdateCamp({ leftCharacter: camp.rightCharacter, rightCharacter: id });
      }
    } else if (!SQUAD_CHARACTER_IDS.includes(id)) {
      // Automatically switch to Duo so guest heroes like Silver Surfer appear immediately in Winter Camp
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
    return (
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {CAMP_MOOD_LIST.map((m) => (
            <ChoiceButton
              key={m.id}
              active={camp.mood === m.id}
              onClick={() => onUpdateCamp({ mood: m.id as CampMoodId })}
              label={m.label}
              testId={`camp-mood-${m.id}`}
            />
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-4 sm:gap-5">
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
      </div>
    );
  }

  if (tab === "fire") {
    return (
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {FIRE_MODES.map((m) => (
            <ChoiceButton
              key={m.id}
              active={camp.fireMode === m.id}
              onClick={() => onUpdateCamp({ fireMode: m.id })}
              label={m.label}
              testId={`camp-fire-${m.id}`}
            />
          ))}
        </div>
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
      </div>
    );
  }

  if (tab === "objects") {
    return <CampObjectsPanel camp={camp} onUpdateCamp={onUpdateCamp} />;
  }

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {CAMP_LAYOUT_OPTIONS.map((opt) => (
            <ChoiceButton
              key={opt.id}
              active={camp.castLayout === opt.id}
              onClick={() => onUpdateCamp({ castLayout: opt.id })}
              label={opt.label}
              testId={`camp-layout-${opt.id}`}
            />
          ))}
          <span className="mx-1 h-4 w-px bg-white/[0.12] shrink-0" aria-hidden="true" />
          {CAMP_CHARACTER_LIST.map((ch) => (
            <ChoiceButton
              key={ch.id}
              active={activeCharId === ch.id}
              onClick={() => handleSelectCharacter(ch.id)}
              label={ch.shortLabel}
              testId={`camp-char-${ch.id}`}
            />
          ))}
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {POSE_OPTIONS.map((p) => (
            <ChoiceButton
              key={p.id}
              active={camp.pose === p.id}
              onClick={() => onUpdateCamp({ pose: p.id })}
              label={p.label}
              testId={`camp-pose-${p.id}`}
            />
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-2">
        <div className="flex items-center gap-2 text-xs text-[#A7B3CC]">
          <span className="font-semibold text-[#F5EFE0]">{activeCharDef.name}</span>
          {activeCharDef.variants.find((v) => v.id === activeVariantId)?.actorHint && (
            <span className="hidden sm:inline text-[#8D9AB5]">
              — {activeCharDef.variants.find((v) => v.id === activeVariantId)?.actorHint}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {activeCharDef.variants.map((v) => (
            <ChoiceButton
              key={v.id}
              active={activeVariantId === v.id}
              onClick={() => handleSelectVariant(v.id)}
              label={v.label}
              testId={`camp-variant-${activeCharId}-${v.id}`}
            />
          ))}
        </div>
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar border-t border-white/[0.06] pt-2">
        <span className="mr-1 text-[11px] font-medium text-[#8D9AB5] whitespace-nowrap">
          Animation
        </span>
        {CUTOUT_ANIMATION_OPTIONS.map((a) => (
          <ChoiceButton
            key={a.id}
            active={camp.animAction === a.id}
            onClick={() => onUpdateCamp({ animAction: a.id })}
            label={a.label}
            testId={`camp-anim-${a.id}`}
          />
        ))}
      </div>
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {DOOM_MASK_MODES.map((m) => (
            <ChoiceButton
              key={m.id}
              active={doom.maskMode === m.id}
              onClick={() => onUpdateDoom({ maskMode: m.id })}
              label={m.label}
              testId={`doom-mask-${m.id}`}
            />
          ))}
          <button
            type="button"
            onClick={() => onUpdateDoom({ showBrokenOverlay: !doom.showBrokenOverlay })}
            aria-pressed={doom.showBrokenOverlay}
            data-testid="doom-toggle-broken"
            className={`min-h-[38px] rounded-lg px-3.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B942] ${
              doom.showBrokenOverlay
                ? "bg-white/[0.12] text-[#FFF4D2] border border-white/[0.2]"
                : "bg-white/[0.04] text-[#9AA6C4] border border-white/[0.08] hover:text-white"
            }`}
          >
            &ldquo;broken&rdquo; Title
          </button>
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
      </div>
    );
  }

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
        {FIRE_MODES.map((m) => (
          <ChoiceButton
            key={m.id}
            active={doom.fireMode === m.id}
            onClick={() => onUpdateDoom({ fireMode: m.id })}
            label={m.label}
            testId={`doom-fire-${m.id}`}
          />
        ))}
      </div>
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
    </div>
  );
};
