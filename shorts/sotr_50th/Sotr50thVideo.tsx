import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { HaymitchShot1Stage } from "../../src/characters/haymitch/HaymitchShot1Stage";
import { HaymitchShot0Stage } from "../../src/characters/sotr/HaymitchShot0Stage";
import { HaymitchShot2Stage } from "../../src/characters/sotr/HaymitchShot2Stage";
import { HaymitchShot3Stage } from "../../src/characters/sotr/HaymitchShot3Stage";
import { HaymitchShot4Stage } from "../../src/characters/sotr/HaymitchShot4Stage";
import { HaymitchShot5Stage } from "../../src/characters/sotr/HaymitchShot5Stage";
import { HaymitchShot6Stage } from "../../src/characters/sotr/HaymitchShot6Stage";
import { HaymitchShot7Stage } from "../../src/characters/sotr/HaymitchShot7Stage";
import { HaymitchShot8Stage } from "../../src/characters/sotr/HaymitchShot8Stage";
import { HaymitchShot9Stage } from "../../src/characters/sotr/HaymitchShot9Stage";
import { DEFAULT_HAYMITCH_SHOT1 } from "../../src/logic/haymitchShot1State";
import { REEL_SHOT_DURATIONS_MS, SHOT_SEQUENCE, type ReelShotId } from "../../src/logic/sotrReelController";
import { DEFAULT_SHOT2_SETTINGS } from "../../src/logic/sotrShot2State";
import { DEFAULT_SHOT3_SETTINGS } from "../../src/logic/sotrShot3State";
import { DEFAULT_SHOT4_SETTINGS } from "../../src/logic/sotrShot4State";
import { DEFAULT_SHOT5_SETTINGS } from "../../src/logic/sotrShot5State";
import { DEFAULT_SHOT6_SETTINGS } from "../../src/logic/sotrShot6State";
import { DEFAULT_SHOT7_SETTINGS } from "../../src/logic/sotrShot7State";
import { DEFAULT_SHOT8_SETTINGS } from "../../src/logic/sotrShot8State";
import { DEFAULT_SHOT9_SETTINGS } from "../../src/logic/sotrShot9State";

function useTick(totalTicks: number, durationInFrames: number): number {
  const frame = useCurrentFrame();
  if (durationInFrames <= 1) return 0;
  const p = Math.max(0, Math.min(1, frame / (durationInFrames - 1)));
  return Math.min(totalTicks - 1, Math.floor(p * totalTicks));
}

const ShotRenderer: React.FC<{
  shot: ReelShotId;
  durationInFrames: number;
  showCaptions: boolean;
}> = ({ shot, durationInFrames, showCaptions }) => {
  const tick300 = useTick(300, durationInFrames);
  const tick312 = useTick(312, durationInFrames);

  switch (shot) {
    case "shot0":
      return (
        <HaymitchShot0Stage
          playbackTick={tick312}
          showCaptions={showCaptions}
          animate={false}
          grainEnabled
          grainIntensity={0.26}
          idPrefix="rem-s0"
          className="h-full w-full"
        />
      );
    case "shot1":
      return (
        <HaymitchShot1Stage
          {...DEFAULT_HAYMITCH_SHOT1}
          cameraPhase="auto"
          playbackTick={tick300}
          showDebris
          showBatMutts
          showCables
          showCaptions={showCaptions}
          animate={false}
          idPrefix="rem-s1"
          className="h-full w-full"
        />
      );
    case "shot2":
      return (
        <HaymitchShot2Stage
          {...DEFAULT_SHOT2_SETTINGS}
          cutMode="auto"
          playbackTick={tick300}
          showCaptions={showCaptions}
          animate={false}
          idPrefix="rem-s2"
          className="h-full w-full"
        />
      );
    case "shot3":
      return (
        <HaymitchShot3Stage
          {...DEFAULT_SHOT3_SETTINGS}
          phaseMode="auto"
          playbackTick={tick300}
          showCaptions={showCaptions}
          animate={false}
          idPrefix="rem-s3"
          className="h-full w-full"
        />
      );
    case "shot4":
      return (
        <HaymitchShot4Stage
          {...DEFAULT_SHOT4_SETTINGS}
          phaseMode="auto"
          playbackTick={tick300}
          showCaptions={showCaptions}
          animate={false}
          idPrefix="rem-s4"
          className="h-full w-full"
        />
      );
    case "shot5":
      return (
        <HaymitchShot5Stage
          {...DEFAULT_SHOT5_SETTINGS}
          phaseMode="auto"
          playbackTick={tick300}
          showCaptions={showCaptions}
          animate={false}
          idPrefix="rem-s5"
          className="h-full w-full"
        />
      );
    case "shot6":
      return (
        <HaymitchShot6Stage
          {...DEFAULT_SHOT6_SETTINGS}
          phaseMode="auto"
          playbackTick={tick300}
          showCaptions={showCaptions}
          animate={false}
          idPrefix="rem-s6"
          className="h-full w-full"
        />
      );
    case "shot7":
      return (
        <HaymitchShot7Stage
          {...DEFAULT_SHOT7_SETTINGS}
          phaseMode="auto"
          playbackTick={tick300}
          showCaptions={showCaptions}
          animate={false}
          idPrefix="rem-s7"
          className="h-full w-full"
        />
      );
    case "shot8":
      return (
        <HaymitchShot8Stage
          {...DEFAULT_SHOT8_SETTINGS}
          phaseMode="auto"
          playbackTick={tick300}
          showCaptions={showCaptions}
          animate={false}
          idPrefix="rem-s8"
          className="h-full w-full"
        />
      );
    case "shot9":
      return (
        <HaymitchShot9Stage
          {...DEFAULT_SHOT9_SETTINGS}
          phaseMode="auto"
          playbackTick={tick300}
          showCaptions={showCaptions}
          animate={false}
          idPrefix="rem-s9"
          className="h-full w-full"
        />
      );
  }
};

export interface Sotr50thVideoProps {
  showCaptions?: boolean;
}

export const Sotr50thVideo: React.FC<Sotr50thVideoProps> = ({ showCaptions = false }) => {
  const { fps } = useVideoConfig();
  let cursor = 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0B0C18" }}>
      <Audio src={staticFile("audio/v2.mp3")} />
      {SHOT_SEQUENCE.map((shot) => {
        const durFrames = Math.max(1, Math.round((REEL_SHOT_DURATIONS_MS[shot] / 1000) * fps));
        const from = cursor;
        cursor += durFrames;
        return (
          <Sequence key={shot} from={from} durationInFrames={durFrames} name={shot}>
            <AbsoluteFill>
              <ShotRenderer shot={shot} durationInFrames={durFrames} showCaptions={showCaptions} />
            </AbsoluteFill>
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
