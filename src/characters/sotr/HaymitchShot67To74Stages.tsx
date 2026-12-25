import { forwardRef } from "react";
import {
  SHOT67_DURATION_SEC, SHOT67_START_SEC, SHOT67_TOTAL_TICKS, shot67Controller, type Shot67Settings,
  SHOT68_DURATION_SEC, SHOT68_START_SEC, SHOT68_TOTAL_TICKS, shot68Controller, type Shot68Settings,
  SHOT69_DURATION_SEC, SHOT69_START_SEC, SHOT69_TOTAL_TICKS, shot69Controller, type Shot69Settings,
  SHOT70_DURATION_SEC, SHOT70_START_SEC, SHOT70_TOTAL_TICKS, shot70Controller, type Shot70Settings,
  SHOT71_DURATION_SEC, SHOT71_START_SEC, SHOT71_TOTAL_TICKS, shot71Controller, type Shot71Settings,
  SHOT72_DURATION_SEC, SHOT72_START_SEC, SHOT72_TOTAL_TICKS, shot72Controller, type Shot72Settings,
  SHOT73_DURATION_SEC, SHOT73_START_SEC, SHOT73_TOTAL_TICKS, shot73Controller, type Shot73Settings,
  SHOT74_DURATION_SEC, SHOT74_START_SEC, SHOT74_TOTAL_TICKS, shot74Controller, type Shot74Settings,
} from "../../logic/sotrShot67To74State";
import { useShotPlayback60 } from "../../logic/useShotPlayback60";
import { type Stage25DHandle } from "../../stage";
import { SHOT67_GLITCH_SKY_FRAG, SHOT68_VOLCANO_LAVA_FRAG } from "../../shaders/sotrShot67To82Glsl";
import { SotrShaderCanvas } from "./SotrShaderCanvas";
import { SotrStageFrame } from "./SotrStageFrame";
import {
  Shot67MalfunctionLayer, Shot68VolcanoLayer, Shot69LavaChaseLayer, Shot70RainResolveLayer,
} from "./Shot67To70Layers";
import {
  Shot71LavaRunLayer, Shot72MazeAmbushLayer, Shot73DuelLayer, Shot74DartSaveLayer,
} from "./Shot71To74Layers";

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

export const HaymitchShot67Stage = forwardRef<Stage25DHandle, CommonStageProps<Shot67Settings>>(({ settings: s, idPrefix, ...rest }, ref) => {
  const live = useShotPlayback60(s.playbackTick, SHOT67_TOTAL_TICKS, SHOT67_DURATION_SEC, s.playing && s.phaseMode === "auto", true);
  const f = shot67Controller.computeFrame(s.playing && s.phaseMode === "auto" ? live : s.playbackTick, s.phaseMode, s.intensity);
  return (
    <ShaderWrap active={s.layerFx} frag={SHOT67_GLITCH_SKY_FRAG} uniforms={{ uGlitch: f.skyGlitch, uSpark: f.sparkIntensity }} animate={s.playing} testId="shot67-glitch-shader">
      <SotrStageFrame ref={ref} shotNum={67} startSec={SHOT67_START_SEC} durationSec={SHOT67_DURATION_SEC} totalTicks={SHOT67_TOTAL_TICKS} frameIndex={f.frameIndex} globalTimeSec={f.globalTimeSec} progress={f.progress} phaseLabel={f.phaseLabel} voText={f.voText} backdropLabel="Arena sky breaking into real stars above sparking apple tree" foregroundLabel="Furious Haymitch hacks smoking roots" skyPreset="clear-night" backdropFill="#0E2640" cameraTransform={`translate(343,193) scale(${f.zoom.toFixed(4)}) translate(-343,-193)`} showCaptions={s.showCaptions} animate={s.playing} idPrefix={idPrefix} {...rest}>
        <Shot67MalfunctionLayer idPrefix={idPrefix} frame={f} layerHero={s.layerHero} layerSupport={s.layerSupport} layerFx={s.layerFx} layerBackdrop={s.layerBackdrop} />
      </SotrStageFrame>
    </ShaderWrap>
  );
});
HaymitchShot67Stage.displayName = "HaymitchShot67Stage";

export const HaymitchShot68Stage = forwardRef<Stage25DHandle, CommonStageProps<Shot68Settings>>(({ settings: s, idPrefix, ...rest }, ref) => {
  const live = useShotPlayback60(s.playbackTick, SHOT68_TOTAL_TICKS, SHOT68_DURATION_SEC, s.playing && s.phaseMode === "auto", true);
  const f = shot68Controller.computeFrame(s.playing && s.phaseMode === "auto" ? live : s.playbackTick, s.phaseMode, s.intensity);
  return (
    <ShaderWrap active={s.layerFx && f.controlMix < 0.8} frag={SHOT68_VOLCANO_LAVA_FRAG} uniforms={{ uMagma: f.magmaIntensity, uAsh: 0.72 }} animate={s.playing} testId="shot68-volcano-shader">
      <SotrStageFrame ref={ref} shotNum={68} startSec={SHOT68_START_SEC} durationSec={SHOT68_DURATION_SEC} totalTicks={SHOT68_TOTAL_TICKS} frameIndex={f.frameIndex} globalTimeSec={f.globalTimeSec} progress={f.progress} phaseLabel={f.phaseLabel} voText={f.voText} backdropLabel="Snowcapped arena peak exploding into magma volcano" foregroundLabel="Gamemakers slam switches then shockwave flattens flowers" skyPreset="golden-afternoon" backdropFill="#2E1614" cameraTransform={`translate(343,193) scale(${f.zoom.toFixed(4)}) translate(-343,-193)`} showCaptions={s.showCaptions} animate={s.playing} idPrefix={idPrefix} {...rest}>
        <Shot68VolcanoLayer idPrefix={idPrefix} frame={f} layerHero={s.layerHero} layerSupport={s.layerSupport} layerFx={s.layerFx} layerBackdrop={s.layerBackdrop} />
      </SotrStageFrame>
    </ShaderWrap>
  );
});
HaymitchShot68Stage.displayName = "HaymitchShot68Stage";

export const HaymitchShot69Stage = forwardRef<Stage25DHandle, CommonStageProps<Shot69Settings>>(({ settings: s, idPrefix, ...rest }, ref) => {
  const live = useShotPlayback60(s.playbackTick, SHOT69_TOTAL_TICKS, SHOT69_DURATION_SEC, s.playing && s.phaseMode === "auto", true);
  const f = shot69Controller.computeFrame(s.playing && s.phaseMode === "auto" ? live : s.playbackTick, s.phaseMode, s.intensity);
  return (
    <ShaderWrap active={s.layerFx} frag={SHOT68_VOLCANO_LAVA_FRAG} uniforms={{ uMagma: 0.95, uAsh: f.ashIntensity }} animate={s.playing} testId="shot69-lava-shader">
      <SotrStageFrame ref={ref} shotNum={69} startSec={SHOT69_START_SEC} durationSec={SHOT69_DURATION_SEC} totalTicks={SHOT69_TOTAL_TICKS} frameIndex={f.frameIndex} globalTimeSec={f.globalTimeSec} progress={f.progress} phaseLabel={f.phaseLabel} voText={f.voText} backdropLabel="Blazing volcano pouring chemical gel-lava" foregroundLabel="Four unique tributes fleeing crystal ash" skyPreset="golden-afternoon" backdropFill="#291210" cameraTransform={`translate(343,193) scale(${f.zoom.toFixed(4)}) translate(-343,-193)`} showCaptions={s.showCaptions} animate={s.playing} idPrefix={idPrefix} {...rest}>
        <Shot69LavaChaseLayer idPrefix={idPrefix} frame={f} layerHero={s.layerHero} layerSupport={s.layerSupport} layerFx={s.layerFx} layerBackdrop={s.layerBackdrop} />
      </SotrStageFrame>
    </ShaderWrap>
  );
});
HaymitchShot69Stage.displayName = "HaymitchShot69Stage";

export const HaymitchShot70Stage = forwardRef<Stage25DHandle, CommonStageProps<Shot70Settings>>(({ settings: s, idPrefix, ...rest }, ref) => {
  const live = useShotPlayback60(s.playbackTick, SHOT70_TOTAL_TICKS, SHOT70_DURATION_SEC, s.playing && s.phaseMode === "auto", true);
  const f = shot70Controller.computeFrame(s.playing && s.phaseMode === "auto" ? live : s.playbackTick, s.phaseMode, s.intensity);
  return (
    <SotrStageFrame ref={ref} shotNum={70} startSec={SHOT70_START_SEC} durationSec={SHOT70_DURATION_SEC} totalTicks={SHOT70_TOTAL_TICKS} frameIndex={f.frameIndex} globalTimeSec={f.globalTimeSec} progress={f.progress} phaseLabel={f.phaseLabel} voText={f.voText} backdropLabel="Steaming black lava plains beneath distant northern hedge wall" foregroundLabel="Ash-streaked Haymitch grips Ampert's axe in cooling rain" skyPreset="clear-night" backdropFill="#16202B" cameraTransform={`translate(343,193) scale(${f.zoom.toFixed(4)}) translate(-343,-193)`} showCaptions={s.showCaptions} animate={s.playing} idPrefix={idPrefix} {...rest}>
      <Shot70RainResolveLayer idPrefix={idPrefix} frame={f} layerHero={s.layerHero} layerSupport={s.layerSupport} layerFx={s.layerFx} layerBackdrop={s.layerBackdrop} />
    </SotrStageFrame>
  );
});
HaymitchShot70Stage.displayName = "HaymitchShot70Stage";

export const HaymitchShot71Stage = forwardRef<Stage25DHandle, CommonStageProps<Shot71Settings>>(({ settings: s, idPrefix, ...rest }, ref) => {
  const live = useShotPlayback60(s.playbackTick, SHOT71_TOTAL_TICKS, SHOT71_DURATION_SEC, s.playing && s.phaseMode === "auto", true);
  const f = shot71Controller.computeFrame(s.playing && s.phaseMode === "auto" ? live : s.playbackTick, s.phaseMode, s.intensity);
  return (
    <SotrStageFrame ref={ref} shotNum={71} startSec={SHOT71_START_SEC} durationSec={SHOT71_DURATION_SEC} totalTicks={SHOT71_TOTAL_TICKS} frameIndex={f.frameIndex} globalTimeSec={f.globalTimeSec} progress={f.progress} phaseLabel={f.phaseLabel} voText={f.voText} backdropLabel="Slick black lava bordering rain-washed woods and hedge gap" foregroundLabel="Haymitch sprints north gripping steel axe" skyPreset="clear-night" backdropFill="#1C2E2B" cameraTransform={`translate(343,193) scale(${f.zoom.toFixed(4)}) translate(-343,-193)`} showCaptions={s.showCaptions} animate={s.playing} idPrefix={idPrefix} {...rest}>
      <Shot71LavaRunLayer idPrefix={idPrefix} frame={f} layerHero={s.layerHero} layerSupport={s.layerSupport} layerFx={s.layerFx} layerBackdrop={s.layerBackdrop} />
    </SotrStageFrame>
  );
});
HaymitchShot71Stage.displayName = "HaymitchShot71Stage";

export const HaymitchShot72Stage = forwardRef<Stage25DHandle, CommonStageProps<Shot72Settings>>(({ settings: s, idPrefix, ...rest }, ref) => {
  const live = useShotPlayback60(s.playbackTick, SHOT72_TOTAL_TICKS, SHOT72_DURATION_SEC, s.playing && s.phaseMode === "auto", true);
  const f = shot72Controller.computeFrame(s.playing && s.phaseMode === "auto" ? live : s.playbackTick, s.phaseMode, s.intensity);
  return (
    <SotrStageFrame ref={ref} shotNum={72} startSec={SHOT72_START_SEC} durationSec={SHOT72_DURATION_SEC} totalTicks={SHOT72_TOTAL_TICKS} frameIndex={f.frameIndex} globalTimeSec={f.globalTimeSec} progress={f.progress} phaseLabel={f.phaseLabel} voText={f.voText} backdropLabel="2.5D receding green hedge maze exit" foregroundLabel="White rabbit guides Haymitch into Panache, Barba and Angler ambush" skyPreset="alpine-afternoon" backdropFill="#246131" cameraTransform={`translate(343,193) scale(${f.zoom.toFixed(4)}) translate(-343,-193)`} showCaptions={s.showCaptions} animate={s.playing} idPrefix={idPrefix} {...rest}>
      <Shot72MazeAmbushLayer idPrefix={idPrefix} frame={f} layerHero={s.layerHero} layerSupport={s.layerSupport} layerFx={s.layerFx} layerBackdrop={s.layerBackdrop} />
    </SotrStageFrame>
  );
});
HaymitchShot72Stage.displayName = "HaymitchShot72Stage";

export const HaymitchShot73Stage = forwardRef<Stage25DHandle, CommonStageProps<Shot73Settings>>(({ settings: s, idPrefix, ...rest }, ref) => {
  const live = useShotPlayback60(s.playbackTick, SHOT73_TOTAL_TICKS, SHOT73_DURATION_SEC, s.playing && s.phaseMode === "auto", true);
  const f = shot73Controller.computeFrame(s.playing && s.phaseMode === "auto" ? live : s.playbackTick, s.phaseMode, s.intensity);
  return (
    <SotrStageFrame ref={ref} shotNum={73} startSec={SHOT73_START_SEC} durationSec={SHOT73_DURATION_SEC} totalTicks={SHOT73_TOTAL_TICKS} frameIndex={f.frameIndex} globalTimeSec={f.globalTimeSec} progress={f.progress} phaseLabel={f.phaseLabel} voText={f.voText} backdropLabel="Sunlit clearing before towering green hedge wall" foregroundLabel="Haymitch blocks Barba's trident and counters Angler" skyPreset="alpine-afternoon" backdropFill="#1E522A" cameraTransform={`translate(343,193) scale(${f.zoom.toFixed(4)}) translate(-343,-193)`} showCaptions={s.showCaptions} animate={s.playing} idPrefix={idPrefix} {...rest}>
      <Shot73DuelLayer idPrefix={idPrefix} frame={f} layerHero={s.layerHero} layerSupport={s.layerSupport} layerFx={s.layerFx} layerBackdrop={s.layerBackdrop} />
    </SotrStageFrame>
  );
});
HaymitchShot73Stage.displayName = "HaymitchShot73Stage";

export const HaymitchShot74Stage = forwardRef<Stage25DHandle, CommonStageProps<Shot74Settings>>(({ settings: s, idPrefix, ...rest }, ref) => {
  const live = useShotPlayback60(s.playbackTick, SHOT74_TOTAL_TICKS, SHOT74_DURATION_SEC, s.playing && s.phaseMode === "auto", true);
  const f = shot74Controller.computeFrame(s.playing && s.phaseMode === "auto" ? live : s.playbackTick, s.phaseMode, s.intensity);
  return (
    <SotrStageFrame ref={ref} shotNum={74} startSec={SHOT74_START_SEC} durationSec={SHOT74_DURATION_SEC} totalTicks={SHOT74_TOTAL_TICKS} frameIndex={f.frameIndex} globalTimeSec={f.globalTimeSec} progress={f.progress} phaseLabel={f.phaseLabel} voText={f.voText} backdropLabel="Sunlit hedge clearing" foregroundLabel="Panache raises broadsword as poison dart hits his throat" skyPreset="alpine-afternoon" backdropFill="#1E522A" cameraTransform={`translate(343,193) scale(${f.zoom.toFixed(4)}) translate(-343,-193)`} showCaptions={s.showCaptions} animate={s.playing} idPrefix={idPrefix} {...rest}>
      <Shot74DartSaveLayer idPrefix={idPrefix} frame={f} layerHero={s.layerHero} layerSupport={s.layerSupport} layerFx={s.layerFx} layerBackdrop={s.layerBackdrop} />
    </SotrStageFrame>
  );
});
HaymitchShot74Stage.displayName = "HaymitchShot74Stage";
