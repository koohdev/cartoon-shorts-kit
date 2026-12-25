import { forwardRef } from "react";
import {
  SHOT46_DURATION_SEC, SHOT46_START_SEC, SHOT46_TOTAL_TICKS, shot46Controller, type Shot46Settings,
  SHOT47_DURATION_SEC, SHOT47_START_SEC, SHOT47_TOTAL_TICKS, shot47Controller, type Shot47Settings,
  SHOT48_DURATION_SEC, SHOT48_START_SEC, SHOT48_TOTAL_TICKS, shot48Controller, type Shot48Settings,
  SHOT49_DURATION_SEC, SHOT49_START_SEC, SHOT49_TOTAL_TICKS, shot49Controller, type Shot49Settings,
  SHOT50_DURATION_SEC, SHOT50_START_SEC, SHOT50_TOTAL_TICKS, shot50Controller, type Shot50Settings,
} from "../../logic/sotrShot46To50State";
import { useShotPlayback60 } from "../../logic/useShotPlayback60";
import { type Stage25DHandle } from "../../stage";
import { SotrStageFrame } from "./SotrStageFrame";
import { Shot46GrabLayer } from "./Shot46GrabLayer";
import { Shot47BloodbathLayer } from "./Shot47BloodbathLayer";
import { Shot48FallenLayer } from "./Shot48FallenLayer";
import { Shot49WoodsLayer } from "./Shot49WoodsLayer";
import { Shot50CreekLayer } from "./Shot50CreekLayer";

interface CommonStageProps<T> {
  settings: T;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  className?: string;
}

export const HaymitchShot46Stage = forwardRef<Stage25DHandle, CommonStageProps<Shot46Settings>>(
  ({ settings: s, idPrefix, ...rest }, ref) => {
    const live = useShotPlayback60(s.playbackTick, SHOT46_TOTAL_TICKS, SHOT46_DURATION_SEC, s.playing && s.phaseMode === "auto", true);
    const f = shot46Controller.computeFrame(s.playing && s.phaseMode === "auto" ? live : s.playbackTick, s.phaseMode, s.intensity);
    return (
      <SotrStageFrame
        ref={ref} shotNum={46} startSec={SHOT46_START_SEC} durationSec={SHOT46_DURATION_SEC}
        totalTicks={SHOT46_TOTAL_TICKS} frameIndex={f.frameIndex} globalTimeSec={f.globalTimeSec}
        progress={f.progress} phaseLabel={f.phaseLabel} voText={f.voText}
        backdropLabel="Side-view spiked white Cornucopia in wildflower meadow" foregroundLabel="Haymitch grabs pack and axe dodging a spear"
        skyPreset="alpine-afternoon" backdropFill="#1E7AE6"
        cameraTransform={`translate(343, 193) scale(${f.zoom.toFixed(4)}) translate(-343, -193)`}
        showCaptions={s.showCaptions} animate={s.playing} idPrefix={idPrefix} {...rest}
      >
        <Shot46GrabLayer idPrefix={idPrefix} frame={f} layerHero={s.layerHero} layerSupport={s.layerSupport} layerFx={s.layerFx} layerBackdrop={s.layerBackdrop} />
      </SotrStageFrame>
    );
  }
);
HaymitchShot46Stage.displayName = "HaymitchShot46Stage";

export const HaymitchShot47Stage = forwardRef<Stage25DHandle, CommonStageProps<Shot47Settings>>(
  ({ settings: s, idPrefix, ...rest }, ref) => {
    const live = useShotPlayback60(s.playbackTick, SHOT47_TOTAL_TICKS, SHOT47_DURATION_SEC, s.playing && s.phaseMode === "auto", true);
    const f = shot47Controller.computeFrame(s.playing && s.phaseMode === "auto" ? live : s.playbackTick, s.phaseMode, s.intensity);
    return (
      <SotrStageFrame
        ref={ref} shotNum={47} startSec={SHOT47_START_SEC} durationSec={SHOT47_DURATION_SEC}
        totalTicks={SHOT47_TOTAL_TICKS} frameIndex={f.frameIndex} globalTimeSec={f.globalTimeSec}
        progress={f.progress} phaseLabel={f.phaseLabel} voText={f.voText}
        backdropLabel="Chaotic melee in front of spiked Cornucopia" foregroundLabel="Panache clashes blades while Maysilee escapes"
        skyPreset="alpine-afternoon" backdropFill="#1E7AE6"
        cameraTransform={`translate(343, 193) scale(${f.zoom.toFixed(4)}) translate(-343, -193)`}
        showCaptions={s.showCaptions} animate={s.playing} idPrefix={idPrefix} {...rest}
      >
        <Shot47BloodbathLayer idPrefix={idPrefix} frame={f} layerHero={s.layerHero} layerSupport={s.layerSupport} layerFx={s.layerFx} layerBackdrop={s.layerBackdrop} />
      </SotrStageFrame>
    );
  }
);
HaymitchShot47Stage.displayName = "HaymitchShot47Stage";

export const HaymitchShot48Stage = forwardRef<Stage25DHandle, CommonStageProps<Shot48Settings>>(
  ({ settings: s, idPrefix, ...rest }, ref) => {
    const live = useShotPlayback60(s.playbackTick, SHOT48_TOTAL_TICKS, SHOT48_DURATION_SEC, s.playing && s.phaseMode === "auto", true);
    const f = shot48Controller.computeFrame(s.playing && s.phaseMode === "auto" ? live : s.playbackTick, s.phaseMode, s.intensity);
    return (
      <SotrStageFrame
        ref={ref} shotNum={48} startSec={SHOT48_START_SEC} durationSec={SHOT48_DURATION_SEC}
        totalTicks={SHOT48_TOTAL_TICKS} frameIndex={f.frameIndex} globalTimeSec={f.globalTimeSec}
        progress={f.progress} phaseLabel={f.phaseLabel} voText={f.voText}
        backdropLabel="Aerial view of scarred 50th Hunger Games arena ring" foregroundLabel="14 Careers holding Cornucopia and 18 fallen tributes"
        skyPreset="alpine-afternoon" backdropFill="#12341D"
        showCaptions={s.showCaptions} animate={s.playing} idPrefix={idPrefix} {...rest}
      >
        <Shot48FallenLayer idPrefix={idPrefix} frame={f} layerHero={s.layerHero} layerSupport={s.layerSupport} layerFx={s.layerFx} layerBackdrop={s.layerBackdrop} />
      </SotrStageFrame>
    );
  }
);
HaymitchShot48Stage.displayName = "HaymitchShot48Stage";

export const HaymitchShot49Stage = forwardRef<Stage25DHandle, CommonStageProps<Shot49Settings>>(
  ({ settings: s, idPrefix, ...rest }, ref) => {
    const live = useShotPlayback60(s.playbackTick, SHOT49_TOTAL_TICKS, SHOT49_DURATION_SEC, s.playing && s.phaseMode === "auto", true);
    const f = shot49Controller.computeFrame(s.playing && s.phaseMode === "auto" ? live : s.playbackTick, s.phaseMode, s.intensity);
    return (
      <SotrStageFrame
        ref={ref} shotNum={49} startSec={SHOT49_START_SEC} durationSec={SHOT49_DURATION_SEC}
        totalTicks={SHOT49_TOTAL_TICKS} frameIndex={f.frameIndex} globalTimeSec={f.globalTimeSec}
        progress={f.progress} phaseLabel={f.phaseLabel} voText={f.voText}
        backdropLabel="Deep gnarled arena forest bathed in golden rays" foregroundLabel="Haymitch escaping past mossy logs and ferns"
        skyPreset="alpine-afternoon" backdropFill="#0D2918"
        cameraTransform={`translate(343, 193) scale(${f.zoom.toFixed(4)}) translate(-343, -193)`}
        showCaptions={s.showCaptions} animate={s.playing} idPrefix={idPrefix} {...rest}
      >
        <Shot49WoodsLayer idPrefix={idPrefix} frame={f} layerHero={s.layerHero} layerSupport={s.layerSupport} layerFx={s.layerFx} layerBackdrop={s.layerBackdrop} />
      </SotrStageFrame>
    );
  }
);
HaymitchShot49Stage.displayName = "HaymitchShot49Stage";

export const HaymitchShot50Stage = forwardRef<Stage25DHandle, CommonStageProps<Shot50Settings>>(
  ({ settings: s, idPrefix, ...rest }, ref) => {
    const live = useShotPlayback60(s.playbackTick, SHOT50_TOTAL_TICKS, SHOT50_DURATION_SEC, s.playing && s.phaseMode === "auto", true);
    const f = shot50Controller.computeFrame(s.playing && s.phaseMode === "auto" ? live : s.playbackTick, s.phaseMode, s.intensity);
    return (
      <SotrStageFrame
        ref={ref} shotNum={50} startSec={SHOT50_START_SEC} durationSec={SHOT50_DURATION_SEC}
        totalTicks={SHOT50_TOTAL_TICKS} frameIndex={f.frameIndex} globalTimeSec={f.globalTimeSec}
        progress={f.progress} phaseLabel={f.phaseLabel} voText={f.voText}
        backdropLabel="Crystal woodland stream framed by toxic crimson blossoms" foregroundLabel="Haymitch opening canteen as white rabbit approaches"
        skyPreset="alpine-afternoon" backdropFill="#143D22"
        cameraTransform={`translate(343, 193) scale(${f.zoom.toFixed(4)}) translate(-343, -193)`}
        showCaptions={s.showCaptions} animate={s.playing} idPrefix={idPrefix} {...rest}
      >
        <Shot50CreekLayer idPrefix={idPrefix} frame={f} layerHero={s.layerHero} layerSupport={s.layerSupport} layerFx={s.layerFx} layerBackdrop={s.layerBackdrop} />
      </SotrStageFrame>
    );
  }
);
HaymitchShot50Stage.displayName = "HaymitchShot50Stage";
