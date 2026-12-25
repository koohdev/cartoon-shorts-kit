import { forwardRef } from "react";
import {
  SHOT41_DURATION_SEC, SHOT41_START_SEC, SHOT41_TOTAL_TICKS, shot41Controller, type Shot41Settings,
  SHOT42_DURATION_SEC, SHOT42_START_SEC, SHOT42_TOTAL_TICKS, shot42Controller, type Shot42Settings,
  SHOT43_DURATION_SEC, SHOT43_START_SEC, SHOT43_TOTAL_TICKS, shot43Controller, type Shot43Settings,
  SHOT44_DURATION_SEC, SHOT44_START_SEC, SHOT44_TOTAL_TICKS, shot44Controller, type Shot44Settings,
  SHOT45_DURATION_SEC, SHOT45_START_SEC, SHOT45_TOTAL_TICKS, shot45Controller, type Shot45Settings,
} from "../../logic/sotrShot41To45State";
import { useShotPlayback60 } from "../../logic/useShotPlayback60";
import { type Stage25DHandle } from "../../stage";
import { SotrStageFrame } from "./SotrStageFrame";
import { Shot41BrawlLayer } from "./Shot41BrawlLayer";
import { Shot42ScoreLayer } from "./Shot42ScoreLayer";
import { Shot43LiftLayer } from "./Shot43LiftLayer";
import { Shot44MeadowLayer } from "./Shot44MeadowLayer";
import { Shot45CountdownLayer } from "./Shot45CountdownLayer";

interface CommonStageProps<T> {
  settings: T;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  className?: string;
}

export const HaymitchShot41Stage = forwardRef<Stage25DHandle, CommonStageProps<Shot41Settings>>(
  ({ settings: s, idPrefix, ...rest }, ref) => {
    const live = useShotPlayback60(s.playbackTick, SHOT41_TOTAL_TICKS, SHOT41_DURATION_SEC, s.playing && s.phaseMode === "auto", true);
    const f = shot41Controller.computeFrame(s.playing && s.phaseMode === "auto" ? live : s.playbackTick, s.phaseMode, s.intensity);
    return (
      <SotrStageFrame
        ref={ref} shotNum={41} startSec={SHOT41_START_SEC} durationSec={SHOT41_DURATION_SEC}
        totalTicks={SHOT41_TOTAL_TICKS} frameIndex={f.frameIndex} globalTimeSec={f.globalTimeSec}
        progress={f.progress} phaseLabel={f.phaseLabel} voText={f.voText}
        backdropLabel="Academy gym with Gamemaker observation balcony" foregroundLabel="Panache attacking Haymitch as guards stun him"
        skyPreset="alpine-afternoon" backdropFill="#B5AFA6"
        cameraTransform={`translate(${(343 + f.shakeX).toFixed(1)}, ${(193 + f.shakeY).toFixed(1)}) scale(${f.zoom.toFixed(4)}) translate(-343, -193)`}
        showCaptions={s.showCaptions} animate={s.playing} idPrefix={idPrefix} {...rest}
      >
        <Shot41BrawlLayer idPrefix={idPrefix} frame={f} layerHero={s.layerHero} layerSupport={s.layerSupport} layerFx={s.layerFx} layerBackdrop={s.layerBackdrop} />
      </SotrStageFrame>
    );
  }
);
HaymitchShot41Stage.displayName = "HaymitchShot41Stage";

export const HaymitchShot42Stage = forwardRef<Stage25DHandle, CommonStageProps<Shot42Settings>>(
  ({ settings: s, idPrefix, ...rest }, ref) => {
    const live = useShotPlayback60(s.playbackTick, SHOT42_TOTAL_TICKS, SHOT42_DURATION_SEC, s.playing && s.phaseMode === "auto", true);
    const f = shot42Controller.computeFrame(s.playing && s.phaseMode === "auto" ? live : s.playbackTick, s.phaseMode, s.intensity);
    return (
      <SotrStageFrame
        ref={ref} shotNum={42} startSec={SHOT42_START_SEC} durationSec={SHOT42_DURATION_SEC}
        totalTicks={SHOT42_TOTAL_TICKS} frameIndex={f.frameIndex} globalTimeSec={f.globalTimeSec}
        progress={f.progress} phaseLabel={f.phaseLabel} voText={f.voText}
        backdropLabel="Capitol lounge overlooking night skyline" foregroundLabel="Holographic scoreboard flashing 1 as Haymitch smirks"
        skyPreset="clear-night" backdropFill="#141024"
        cameraTransform={`translate(343, 193) scale(${f.zoom.toFixed(4)}) translate(-343, -193)`}
        showCaptions={s.showCaptions} animate={s.playing} idPrefix={idPrefix} {...rest}
      >
        <Shot42ScoreLayer idPrefix={idPrefix} frame={f} layerHero={s.layerHero} layerSupport={s.layerSupport} layerFx={s.layerFx} layerBackdrop={s.layerBackdrop} />
      </SotrStageFrame>
    );
  }
);
HaymitchShot42Stage.displayName = "HaymitchShot42Stage";

export const HaymitchShot43Stage = forwardRef<Stage25DHandle, CommonStageProps<Shot43Settings>>(
  ({ settings: s, idPrefix, ...rest }, ref) => {
    const live = useShotPlayback60(s.playbackTick, SHOT43_TOTAL_TICKS, SHOT43_DURATION_SEC, s.playing && s.phaseMode === "auto", true);
    const f = shot43Controller.computeFrame(s.playing && s.phaseMode === "auto" ? live : s.playbackTick, s.phaseMode, s.intensity);
    return (
      <SotrStageFrame
        ref={ref} shotNum={43} startSec={SHOT43_START_SEC} durationSec={SHOT43_DURATION_SEC}
        totalTicks={SHOT43_TOTAL_TICKS} frameIndex={f.frameIndex} globalTimeSec={f.globalTimeSec}
        progress={f.progress} phaseLabel={f.phaseLabel} voText={f.voText}
        backdropLabel="Vertical elevator tube opening onto sunlit arena" foregroundLabel="Haymitch rising in white fireproof cloak"
        skyPreset="alpine-afternoon" backdropFill="#1E7AE6"
        cameraTransform={`translate(343, 193) scale(${f.zoom.toFixed(4)}) translate(-343, -193)`}
        showCaptions={s.showCaptions} animate={s.playing} idPrefix={idPrefix} {...rest}
      >
        <Shot43LiftLayer idPrefix={idPrefix} frame={f} layerHero={s.layerHero} layerSupport={s.layerSupport} layerFx={s.layerFx} layerBackdrop={s.layerBackdrop} />
      </SotrStageFrame>
    );
  }
);
HaymitchShot43Stage.displayName = "HaymitchShot43Stage";

export const HaymitchShot44Stage = forwardRef<Stage25DHandle, CommonStageProps<Shot44Settings>>(
  ({ settings: s, idPrefix, ...rest }, ref) => {
    const live = useShotPlayback60(s.playbackTick, SHOT44_TOTAL_TICKS, SHOT44_DURATION_SEC, s.playing && s.phaseMode === "auto", true);
    const f = shot44Controller.computeFrame(s.playing && s.phaseMode === "auto" ? live : s.playbackTick, s.phaseMode, s.intensity);
    return (
      <SotrStageFrame
        ref={ref} shotNum={44} startSec={SHOT44_START_SEC} durationSec={SHOT44_DURATION_SEC}
        totalTicks={SHOT44_TOTAL_TICKS} frameIndex={f.frameIndex} globalTimeSec={f.globalTimeSec}
        progress={f.progress} phaseLabel={f.phaseLabel} voText={f.voText}
        backdropLabel="50th Arena meadow beneath snowcapped peak" foregroundLabel="Rippling toxic wildflowers and dazzled tributes"
        skyPreset="alpine-afternoon" backdropFill="#1E7AE6"
        cameraTransform={`translate(343, 193) scale(${f.zoom.toFixed(4)}) translate(-343, -193)`}
        showCaptions={s.showCaptions} animate={s.playing} idPrefix={idPrefix} {...rest}
      >
        <Shot44MeadowLayer idPrefix={idPrefix} frame={f} layerHero={s.layerHero} layerSupport={s.layerSupport} layerFx={s.layerFx} layerBackdrop={s.layerBackdrop} />
      </SotrStageFrame>
    );
  }
);
HaymitchShot44Stage.displayName = "HaymitchShot44Stage";

export const HaymitchShot45Stage = forwardRef<Stage25DHandle, CommonStageProps<Shot45Settings>>(
  ({ settings: s, idPrefix, ...rest }, ref) => {
    const live = useShotPlayback60(s.playbackTick, SHOT45_TOTAL_TICKS, SHOT45_DURATION_SEC, s.playing && s.phaseMode === "auto", true);
    const f = shot45Controller.computeFrame(s.playing && s.phaseMode === "auto" ? live : s.playbackTick, s.phaseMode, s.intensity);
    return (
      <SotrStageFrame
        ref={ref} shotNum={45} startSec={SHOT45_START_SEC} durationSec={SHOT45_DURATION_SEC}
        totalTicks={SHOT45_TOTAL_TICKS} frameIndex={f.frameIndex} globalTimeSec={f.globalTimeSec}
        progress={f.progress} phaseLabel={f.phaseLabel} voText={f.voText}
        backdropLabel="Arena countdown ring facing spiked Cornucopia" foregroundLabel="Haymitch launching first off steel pedestal"
        skyPreset="alpine-afternoon" backdropFill="#1E7AE6"
        cameraTransform={`translate(343, 193) scale(${f.zoom.toFixed(4)}) translate(-343, -193)`}
        showCaptions={s.showCaptions} animate={s.playing} idPrefix={idPrefix} {...rest}
      >
        <Shot45CountdownLayer idPrefix={idPrefix} frame={f} layerHero={s.layerHero} layerSupport={s.layerSupport} layerFx={s.layerFx} layerBackdrop={s.layerBackdrop} />
      </SotrStageFrame>
    );
  }
);
HaymitchShot45Stage.displayName = "HaymitchShot45Stage";
