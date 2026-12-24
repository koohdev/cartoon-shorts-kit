import React from "react";
import { Composition } from "remotion";
import { REEL_SHOT_DURATIONS_MS, SHOT_SEQUENCE } from "../../src/logic/sotrReelController";
import { Sotr50thVideo } from "./Sotr50thVideo";

const FPS = 60;
const TOTAL_FRAMES = SHOT_SEQUENCE.reduce(
  (sum, s) => sum + Math.max(1, Math.round((REEL_SHOT_DURATIONS_MS[s] / 1000) * FPS)),
  0
);

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="Sotr50th"
      component={Sotr50thVideo}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={1920}
      height={1080}
      defaultProps={{ showCaptions: false }}
    />
    <Composition
      id="Sotr50thCaptions"
      component={Sotr50thVideo}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={1920}
      height={1080}
      defaultProps={{ showCaptions: true }}
    />
  </>
);
