import { forwardRef } from "react";
import {
  SHOT75_DURATION_SEC, SHOT75_START_SEC, SHOT75_TOTAL_TICKS, shot75Controller, type Shot75Settings,
  SHOT76_DURATION_SEC, SHOT76_START_SEC, SHOT76_TOTAL_TICKS, shot76Controller, type Shot76Settings,
  SHOT77_DURATION_SEC, SHOT77_START_SEC, SHOT77_TOTAL_TICKS, shot77Controller, type Shot77Settings,
  SHOT78_DURATION_SEC, SHOT78_START_SEC, SHOT78_TOTAL_TICKS, shot78Controller, type Shot78Settings,
  SHOT79_DURATION_SEC, SHOT79_START_SEC, SHOT79_TOTAL_TICKS, shot79Controller, type Shot79Settings,
  SHOT80_DURATION_SEC, SHOT80_START_SEC, SHOT80_TOTAL_TICKS, shot80Controller, type Shot80Settings,
  SHOT81_DURATION_SEC, SHOT81_START_SEC, SHOT81_TOTAL_TICKS, shot81Controller, type Shot81Settings,
  SHOT82_DURATION_SEC, SHOT82_START_SEC, SHOT82_TOTAL_TICKS, shot82Controller, type Shot82Settings,
} from "../../logic/sotrShot75To82State";
import { useShotPlayback60 } from "../../logic/useShotPlayback60";
import { type Stage25DHandle } from "../../stage";
import { SHOT78_TEARGAS_FOG_FRAG, SHOT80_FORCEFIELD_FRAG } from "../../shaders/sotrShot67To82Glsl";
import { SotrShaderCanvas } from "./SotrShaderCanvas";
import { SotrStageFrame } from "./SotrStageFrame";
import {
  Shot75MaysileeLayer, Shot76PorcupineLayer, Shot77GamemakersCrashLayer, Shot78TearGasLayer,
} from "./Shot75To78Layers";
import {
  Shot79HedgeTorchLayer, Shot80CliffSplitLayer, Shot81WaterbirdsLayer, Shot82WellieSilkaLayer,
} from "./Shot79To82Layers";

interface CommonStageProps<T> {
  settings: T;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  className?: string;
}

const ShaderWrap: React.FC<{ active: boolean; frag: string; uniforms: Record<string, number>; animate: boolean; testId: string; children: React.ReactNode }> = ({
  active, frag, uniforms, animate, testId, children,
}) => (
  <div className="relative h-full w-full overflow-hidden">
    {children}
    {active && (
      <div className="pointer-events-none absolute inset-0 z-20">
        <SotrShaderCanvas fragmentShader={frag} uniforms={uniforms} animate={animate} testId={testId} className="h-full w-full" />
      </div>
    )}
  </div>
);

export const HaymitchShot75Stage = forwardRef<Stage25DHandle, CommonStageProps<Shot75Settings>>(({ settings: s, idPrefix, ...rest }, ref) => {
  const live = useShotPlayback60(s.playbackTick, SHOT75_TOTAL_TICKS, SHOT75_DURATION_SEC, s.playing && s.phaseMode === "auto", true);
  const f = shot75Controller.computeFrame(s.playing && s.phaseMode === "auto" ? live : s.playbackTick, s.phaseMode, s.intensity);
  return (
    <SotrStageFrame ref={ref} shotNum={75} startSec={SHOT75_START_SEC} durationSec={SHOT75_DURATION_SEC} totalTicks={SHOT75_TOTAL_TICKS} frameIndex={f.frameIndex} globalTimeSec={f.globalTimeSec} progress={f.progress} phaseLabel={f.phaseLabel} voText={f.voText} backdropLabel="Sunlit parted hedge clearing" foregroundLabel="Maysilee lowers poison blowgun and pulls Haymitch up" skyPreset="alpine-afternoon" backdropFill="#1E522A" cameraTransform={`translate(343,193) scale(${f.zoom.toFixed(4)}) translate(-343,-193)`} showCaptions={s.showCaptions} animate={s.playing} idPrefix={idPrefix} {...rest}>
      <Shot75MaysileeLayer idPrefix={idPrefix} frame={f} layerHero={s.layerHero} layerSupport={s.layerSupport} layerFx={s.layerFx} layerBackdrop={s.layerBackdrop} />
    </SotrStageFrame>
  );
});
HaymitchShot75Stage.displayName = "HaymitchShot75Stage";

export const HaymitchShot76Stage = forwardRef<Stage25DHandle, CommonStageProps<Shot76Settings>>(({ settings: s, idPrefix, ...rest }, ref) => {
  const live = useShotPlayback60(s.playbackTick, SHOT76_TOTAL_TICKS, SHOT76_DURATION_SEC, s.playing && s.phaseMode === "auto", true);
  const f = shot76Controller.computeFrame(s.playing && s.phaseMode === "auto" ? live : s.playbackTick, s.phaseMode, s.intensity);
  return (
    <SotrStageFrame ref={ref} shotNum={76} startSec={SHOT76_START_SEC} durationSec={SHOT76_DURATION_SEC} totalTicks={SHOT76_TOTAL_TICKS} frameIndex={f.frameIndex} globalTimeSec={f.globalTimeSec} progress={f.progress} phaseLabel={f.phaseLabel} voText={f.voText} backdropLabel="Rocky pine forest hollow" foregroundLabel="Maysilee shields tarp as Haymitch faces giant porcupine mutt" skyPreset="alpine-afternoon" backdropFill="#184023" cameraTransform={`translate(343,193) scale(${f.zoom.toFixed(4)}) translate(-343,-193)`} showCaptions={s.showCaptions} animate={s.playing} idPrefix={idPrefix} {...rest}>
      <Shot76PorcupineLayer idPrefix={idPrefix} frame={f} layerHero={s.layerHero} layerSupport={s.layerSupport} layerFx={s.layerFx} layerBackdrop={s.layerBackdrop} />
    </SotrStageFrame>
  );
});
HaymitchShot76Stage.displayName = "HaymitchShot76Stage";

export const HaymitchShot77Stage = forwardRef<Stage25DHandle, CommonStageProps<Shot77Settings>>(({ settings: s, idPrefix, ...rest }, ref) => {
  const live = useShotPlayback60(s.playbackTick, SHOT77_TOTAL_TICKS, SHOT77_DURATION_SEC, s.playing && s.phaseMode === "auto", true);
  const f = shot77Controller.computeFrame(s.playing && s.phaseMode === "auto" ? live : s.playbackTick, s.phaseMode, s.intensity);
  return (
    <SotrStageFrame ref={ref} shotNum={77} startSec={SHOT77_START_SEC} durationSec={SHOT77_DURATION_SEC} totalTicks={SHOT77_TOTAL_TICKS} frameIndex={f.frameIndex} globalTimeSec={f.globalTimeSec} progress={f.progress} phaseLabel={f.phaseLabel} voText={f.voText} backdropLabel="Poppy-covered earthen berm with open Sub-A hatch" foregroundLabel="Four tributes crash three unique Gamemakers" skyPreset="alpine-afternoon" backdropFill="#205226" cameraTransform={`translate(343,193) scale(${f.zoom.toFixed(4)}) translate(-343,-193)`} showCaptions={s.showCaptions} animate={s.playing} idPrefix={idPrefix} {...rest}>
      <Shot77GamemakersCrashLayer idPrefix={idPrefix} frame={f} layerHero={s.layerHero} layerSupport={s.layerSupport} layerFx={s.layerFx} layerBackdrop={s.layerBackdrop} />
    </SotrStageFrame>
  );
});
HaymitchShot77Stage.displayName = "HaymitchShot77Stage";

export const HaymitchShot78Stage = forwardRef<Stage25DHandle, CommonStageProps<Shot78Settings>>(({ settings: s, idPrefix, ...rest }, ref) => {
  const live = useShotPlayback60(s.playbackTick, SHOT78_TOTAL_TICKS, SHOT78_DURATION_SEC, s.playing && s.phaseMode === "auto", true);
  const f = shot78Controller.computeFrame(s.playing && s.phaseMode === "auto" ? live : s.playbackTick, s.phaseMode, s.intensity);
  return (
    <ShaderWrap active={s.layerFx} frag={SHOT78_TEARGAS_FOG_FRAG} uniforms={{ uGas: f.gasDensity }} animate={s.playing} testId="shot78-teargas-shader">
      <SotrStageFrame ref={ref} shotNum={78} startSec={SHOT78_START_SEC} durationSec={SHOT78_DURATION_SEC} totalTicks={SHOT78_TOTAL_TICKS} frameIndex={f.frameIndex} globalTimeSec={f.globalTimeSec} progress={f.progress} phaseLabel={f.phaseLabel} voText={f.voText} backdropLabel="Capitol hovercraft descending over poppy berm hatch" foregroundLabel="Maritte strikes, Gamemaker falls, tear gas scatters tributes" skyPreset="clear-night" backdropFill="#1E3D22" cameraTransform={`translate(343,193) scale(${f.zoom.toFixed(4)}) translate(-343,-193)`} showCaptions={s.showCaptions} animate={s.playing} idPrefix={idPrefix} {...rest}>
        <Shot78TearGasLayer idPrefix={idPrefix} frame={f} layerHero={s.layerHero} layerSupport={s.layerSupport} layerFx={s.layerFx} layerBackdrop={s.layerBackdrop} />
      </SotrStageFrame>
    </ShaderWrap>
  );
});
HaymitchShot78Stage.displayName = "HaymitchShot78Stage";

export const HaymitchShot79Stage = forwardRef<Stage25DHandle, CommonStageProps<Shot79Settings>>(({ settings: s, idPrefix, ...rest }, ref) => {
  const live = useShotPlayback60(s.playbackTick, SHOT79_TOTAL_TICKS, SHOT79_DURATION_SEC, s.playing && s.phaseMode === "auto", true);
  const f = shot79Controller.computeFrame(s.playing && s.phaseMode === "auto" ? live : s.playbackTick, s.phaseMode, s.intensity);
  return (
    <SotrStageFrame ref={ref} shotNum={79} startSec={SHOT79_START_SEC} durationSec={SHOT79_DURATION_SEC} totalTicks={SHOT79_TOTAL_TICKS} frameIndex={f.frameIndex} globalTimeSec={f.globalTimeSec} progress={f.progress} phaseLabel={f.phaseLabel} voText={f.voText} backdropLabel="Charred 2.5D thorny hedge tunnel opening to sky" foregroundLabel="Haymitch blowtorches vines while Maysilee swats ladybug mutts" skyPreset="alpine-afternoon" backdropFill="#121F14" cameraTransform={`translate(343,193) scale(${f.zoom.toFixed(4)}) translate(-343,-193)`} showCaptions={s.showCaptions} animate={s.playing} idPrefix={idPrefix} {...rest}>
      <Shot79HedgeTorchLayer idPrefix={idPrefix} frame={f} layerHero={s.layerHero} layerSupport={s.layerSupport} layerFx={s.layerFx} layerBackdrop={s.layerBackdrop} />
    </SotrStageFrame>
  );
});
HaymitchShot79Stage.displayName = "HaymitchShot79Stage";

export const HaymitchShot80Stage = forwardRef<Stage25DHandle, CommonStageProps<Shot80Settings>>(({ settings: s, idPrefix, ...rest }, ref) => {
  const live = useShotPlayback60(s.playbackTick, SHOT80_TOTAL_TICKS, SHOT80_DURATION_SEC, s.playing && s.phaseMode === "auto", true);
  const f = shot80Controller.computeFrame(s.playing && s.phaseMode === "auto" ? live : s.playbackTick, s.phaseMode, s.intensity);
  return (
    <ShaderWrap active={s.layerFx} frag={SHOT80_FORCEFIELD_FRAG} uniforms={{ uRipple: f.ripplePulse }} animate={s.playing} testId="shot80-forcefield-shader">
      <SotrStageFrame ref={ref} shotNum={80} startSec={SHOT80_START_SEC} durationSec={SHOT80_DURATION_SEC} totalTicks={SHOT80_TOTAL_TICKS} frameIndex={f.frameIndex} globalTimeSec={f.globalTimeSec} progress={f.progress} phaseLabel={f.phaseLabel} voText={f.voText} backdropLabel="Windswept jagged limestone cliff over misty abyss" foregroundLabel="Pebble bounces off force field as Maysilee splits off" skyPreset="alpine-afternoon" backdropFill="#3E82C4" cameraTransform={`translate(343,193) scale(${f.zoom.toFixed(4)}) translate(-343,-193)`} showCaptions={s.showCaptions} animate={s.playing} idPrefix={idPrefix} {...rest}>
        <Shot80CliffSplitLayer idPrefix={idPrefix} frame={f} layerHero={s.layerHero} layerSupport={s.layerSupport} layerFx={s.layerFx} layerBackdrop={s.layerBackdrop} />
      </SotrStageFrame>
    </ShaderWrap>
  );
});
HaymitchShot80Stage.displayName = "HaymitchShot80Stage";

export const HaymitchShot81Stage = forwardRef<Stage25DHandle, CommonStageProps<Shot81Settings>>(({ settings: s, idPrefix, ...rest }, ref) => {
  const live = useShotPlayback60(s.playbackTick, SHOT81_TOTAL_TICKS, SHOT81_DURATION_SEC, s.playing && s.phaseMode === "auto", true);
  const f = shot81Controller.computeFrame(s.playing && s.phaseMode === "auto" ? live : s.playbackTick, s.phaseMode, s.intensity);
  return (
    <SotrStageFrame ref={ref} shotNum={81} startSec={SHOT81_START_SEC} durationSec={SHOT81_DURATION_SEC} totalTicks={SHOT81_TOTAL_TICKS} frameIndex={f.frameIndex} globalTimeSec={f.globalTimeSec} progress={f.progress} phaseLabel={f.phaseLabel} voText={f.voText} backdropLabel="Cloudless sky above scarred hedge clearing" foregroundLabel="Waterbird mutts attack then Haymitch holds Maysilee's hand" skyPreset="alpine-afternoon" backdropFill="#1E4D29" cameraTransform={`translate(343,193) scale(${f.zoom.toFixed(4)}) translate(-343,-193)`} showCaptions={s.showCaptions} animate={s.playing} idPrefix={idPrefix} {...rest}>
      <Shot81WaterbirdsLayer idPrefix={idPrefix} frame={f} layerHero={s.layerHero} layerSupport={s.layerSupport} layerFx={s.layerFx} layerBackdrop={s.layerBackdrop} />
    </SotrStageFrame>
  );
});
HaymitchShot81Stage.displayName = "HaymitchShot81Stage";

export const HaymitchShot82Stage = forwardRef<Stage25DHandle, CommonStageProps<Shot82Settings>>(({ settings: s, idPrefix, ...rest }, ref) => {
  const live = useShotPlayback60(s.playbackTick, SHOT82_TOTAL_TICKS, SHOT82_DURATION_SEC, s.playing && s.phaseMode === "auto", true);
  const f = shot82Controller.computeFrame(s.playing && s.phaseMode === "auto" ? live : s.playbackTick, s.phaseMode, s.intensity);
  return (
    <SotrStageFrame ref={ref} shotNum={82} startSec={SHOT82_START_SEC} durationSec={SHOT82_DURATION_SEC} totalTicks={SHOT82_TOTAL_TICKS} frameIndex={f.frameIndex} globalTimeSec={f.globalTimeSec} progress={f.progress} phaseLabel={f.phaseLabel} voText={f.voText} backdropLabel="Twilight misty pine forest" foregroundLabel="Haymitch shelters Wellie then faces Silka Sharp alone" skyPreset="clear-night" backdropFill="#12211C" cameraTransform={`translate(343,193) scale(${f.zoom.toFixed(4)}) translate(-343,-193)`} showCaptions={s.showCaptions} animate={s.playing} idPrefix={idPrefix} {...rest}>
      <Shot82WellieSilkaLayer idPrefix={idPrefix} frame={f} layerHero={s.layerHero} layerSupport={s.layerSupport} layerFx={s.layerFx} layerBackdrop={s.layerBackdrop} />
    </SotrStageFrame>
  );
});
HaymitchShot82Stage.displayName = "HaymitchShot82Stage";
