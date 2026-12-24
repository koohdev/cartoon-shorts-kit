import React from "react";
import { CLOCK_MOOD_LIST } from "../logic/clockState";
import { KATNISS_ACTS, type KatnissSettings } from "../logic/katnissState";
import { CHARACTER_ROSTER } from "../characters/system";
import {
  ChoiceButton,
  ControlRow,
  SegmentedGroup,
  ToggleChip,
} from "./DockPrimitives";

export const KatnissDockPanels: React.FC<{
  tab: "story" | "katniss";
  katniss: KatnissSettings;
  onUpdateKatniss: (patch: Partial<KatnissSettings>) => void;
}> = ({ tab, katniss, onUpdateKatniss }) => {
  if (tab === "story") {
    return (
      <div className="flex flex-col gap-2">
        <ControlRow label="Story Act">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <SegmentedGroup>
              {KATNISS_ACTS.map((act) => (
                <ChoiceButton
                  key={act.id}
                  active={katniss.act === act.id}
                  onClick={() => onUpdateKatniss({ act: act.id })}
                  label={act.shortLabel}
                  testId={`katniss-act-${act.id}`}
                />
              ))}
            </SegmentedGroup>

            <ToggleChip
              active={katniss.autoPlay}
              onClick={() => onUpdateKatniss({ autoPlay: !katniss.autoPlay })}
              label="Auto-Play Story"
              testId="katniss-toggle-autoplay"
            />
            <ToggleChip
              active={katniss.showCaptions}
              onClick={() => onUpdateKatniss({ showCaptions: !katniss.showCaptions })}
              label="Captions"
              testId="katniss-toggle-captions"
            />
            <ToggleChip
              active={katniss.showLightningTree}
              onClick={() =>
                onUpdateKatniss({ showLightningTree: !katniss.showLightningTree })
              }
              label="Lightning & Tree"
              testId="katniss-toggle-lightning-tree"
            />
          </div>
        </ControlRow>

        <ControlRow label="Atmosphere" bordered>
          <SegmentedGroup>
            {CLOCK_MOOD_LIST.map((m) => (
              <ChoiceButton
                key={m.id}
                active={katniss.mood === m.id}
                onClick={() => onUpdateKatniss({ mood: m.id })}
                label={m.label}
                testId={`katniss-mood-${m.id}`}
              />
            ))}
          </SegmentedGroup>
        </ControlRow>
      </div>
    );
  }

  const katnissDef = CHARACTER_ROSTER.katniss;
  const activeVariant = katnissDef.variants.find((v) => v.id === katniss.katnissVariant);

  return (
    <div className="flex flex-col gap-2">
      <ControlRow label="Katniss">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <span className="text-xs font-semibold text-[#F5EFE0] truncate">
            {katnissDef.name}
          </span>
          {activeVariant?.actorHint && (
            <span className="text-[11px] text-[#9EB0C7] truncate">
              · {activeVariant.actorHint}
            </span>
          )}
        </div>

        <SegmentedGroup>
          {katnissDef.variants.map((v) => (
            <ChoiceButton
              key={v.id}
              active={katniss.katnissVariant === v.id}
              onClick={() => onUpdateKatniss({ katnissVariant: v.id })}
              label={v.label}
              testId={`katniss-variant-${v.id}`}
            />
          ))}
        </SegmentedGroup>
      </ControlRow>

      <ControlRow label="Key Beats" bordered>
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <SegmentedGroup>
            <ChoiceButton
              active={katniss.act === "tube"}
              onClick={() => onUpdateKatniss({ act: "tube", autoPlay: true, playing: true })}
              label="Replay From Tube"
              testId="katniss-jump-replay"
            />
            <ChoiceButton
              active={katniss.act === "bangle"}
              onClick={() => onUpdateKatniss({ act: "bangle", playing: true })}
              label="Bangle Reveal"
              testId="katniss-jump-bangle"
            />
            <ChoiceButton
              active={katniss.act === "bloodbath"}
              onClick={() => onUpdateKatniss({ act: "bloodbath", playing: true })}
              label="Career Fight"
              testId="katniss-jump-bloodbath"
            />
          </SegmentedGroup>
        </div>
      </ControlRow>
    </div>
  );
};
