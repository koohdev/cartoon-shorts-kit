import { forwardRef, useRef } from "react";
import {
  SHOT61_DURATION_SEC, SHOT61_START_SEC, SHOT61_TOTAL_TICKS, shot61Controller, type Shot61Settings,
  SHOT62_DURATION_SEC, SHOT62_START_SEC, SHOT62_TOTAL_TICKS, shot62Controller, type Shot62Settings,
  SHOT63_DURATION_SEC, SHOT63_START_SEC, SHOT63_TOTAL_TICKS, shot63Controller, type Shot63Settings,
  SHOT64_DURATION_SEC, SHOT64_START_SEC, SHOT64_TOTAL_TICKS, shot64Controller, type Shot64Settings,
  SHOT65_DURATION_SEC, SHOT65_START_SEC, SHOT65_TOTAL_TICKS, shot65Controller, type Shot65Settings,
  SHOT66_DURATION_SEC, SHOT66_START_SEC, SHOT66_TOTAL_TICKS, shot66Controller, type Shot66Settings,
} from "../../logic/sotrShot61To66State";
import { useShotPlayback60 } from "../../logic/useShotPlayback60";
import {
  SHOT61_HATCH_FRAG,
  SHOT62_VAULT_FRAG,
  SHOT63_SHAFT_FRAG,
  SHOT64_FLOOD_FRAG,
  SHOT65_SWARM_FRAG,
  SHOT66_STORM_FRAG,
} from "../../shaders/sotrShot61To66Glsl";
import { type Stage25DHandle } from "../../stage";
import { SotrShaderCanvas, type SotrShaderCanvasHandle } from "./SotrShaderCanvas";
import { SotrStageFrame } from "./SotrStageFrame";
import { Shot61HatchLayer } from "./Shot61HatchLayer";
import { Shot62VaultLayer } from "./Shot62VaultLayer";
import { Shot63ShaftLayer } from "./Shot63ShaftLayer";
import { Shot64BlastLayer } from "./Shot64BlastLayer";
import { Shot65OutbreakLayer } from "./Shot65OutbreakLayer";
import { Shot66SwarmLayer } from "./Shot66SwarmLayer";

interface CommonStageProps<T> {
  settings: T;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  className?: string;
}

export const HaymitchShot61Stage = forwardRef<Stage25DHandle, CommonStageProps<Shot61Settings>>(
  ({ settings: s, idPrefix, ...rest }, ref) => {
    const shaderRef = useRef<SotrShaderCanvasHandle | null>(null);
    const live = useShotPlayback60(s.playbackTick, SHOT61_TOTAL_TICKS, SHOT61_DURATION_SEC, s.playing && s.phaseMode === "auto", true);
    const f = shot61Controller.computeFrame(s.playing && s.phaseMode === "auto" ? live : s.playbackTick, s.phaseMode, s.intensity);
    return (
      <SotrStageFrame
        ref={ref} shotNum={61} startSec={SHOT61_START_SEC} durationSec={SHOT61_DURATION_SEC}
        totalTicks={SHOT61_TOTAL_TICKS} frameIndex={f.frameIndex} globalTimeSec={f.globalTimeSec}
        progress={f.progress} phaseLabel={f.phaseLabel} voText={f.voText}
        backdropLabel="Midnight moonlit berm and concrete Sub-A bunker hatch"
        foregroundLabel="Haymitch and Ampert pry the jammed hatch and descend"
        skyPreset="clear-night" showClouds backdropFill="#081221"
        cameraTransform={`translate(${f.camX}, ${f.camY}) scale(${f.zoom.toFixed(4)}) translate(${-f.camX}, ${-f.camY})`}
        showCaptions={s.showCaptions} animate={s.playing} idPrefix={idPrefix}
        captureShaderCanvas={() => shaderRef.current?.captureCanvas() ?? null}
        shaderLayer={s.layerFx ? (
          <SotrShaderCanvas
            ref={shaderRef}
            fragmentShader={SHOT61_HATCH_FRAG}
            uniforms={{ uIntensity: s.intensity, uAux: f.torchFlicker }}
            animate={s.playing}
            testId="shot61-glsl-canvas"
            className="absolute inset-0 h-full w-full"
          />
        ) : undefined}
        {...rest}
      >
        <Shot61HatchLayer idPrefix={idPrefix} frame={f} layerHero={s.layerHero} layerSupport={s.layerSupport} layerFx={s.layerFx} layerBackdrop={s.layerBackdrop} />
      </SotrStageFrame>
    );
  }
);
HaymitchShot61Stage.displayName = "HaymitchShot61Stage";

export const HaymitchShot62Stage = forwardRef<Stage25DHandle, CommonStageProps<Shot62Settings>>(
  ({ settings: s, idPrefix, ...rest }, ref) => {
    const shaderRef = useRef<SotrShaderCanvasHandle | null>(null);
    const live = useShotPlayback60(s.playbackTick, SHOT62_TOTAL_TICKS, SHOT62_DURATION_SEC, s.playing && s.phaseMode === "auto", true);
    const f = shot62Controller.computeFrame(s.playing && s.phaseMode === "auto" ? live : s.playbackTick, s.phaseMode, s.intensity);
    return (
      <SotrStageFrame
        ref={ref} shotNum={62} startSec={SHOT62_START_SEC} durationSec={SHOT62_DURATION_SEC}
        totalTicks={SHOT62_TOTAL_TICKS} frameIndex={f.frameIndex} globalTimeSec={f.globalTimeSec}
        progress={f.progress} phaseLabel={f.phaseLabel} voText={f.voText}
        backdropLabel="Cavernous 5-plane concrete Sub-A water tank vault"
        foregroundLabel="Haymitch straps the sunflower charge and lights the 60s fuse"
        skyPreset="clear-night" backdropFill="#070B12"
        cameraTransform={`translate(${f.camX}, 193) scale(${f.zoom.toFixed(4)}) translate(${-f.camX}, -193)`}
        showCaptions={s.showCaptions} animate={s.playing} idPrefix={idPrefix}
        captureShaderCanvas={() => shaderRef.current?.captureCanvas() ?? null}
        shaderLayer={s.layerFx ? (
          <SotrShaderCanvas
            ref={shaderRef}
            fragmentShader={SHOT62_VAULT_FRAG}
            uniforms={{ uIntensity: s.intensity, uAux: Math.max(f.fuseLit, f.flintStrike) }}
            animate={s.playing}
            testId="shot62-glsl-canvas"
            className="absolute inset-0 h-full w-full"
          />
        ) : undefined}
        {...rest}
      >
        <Shot62VaultLayer idPrefix={idPrefix} frame={f} layerHero={s.layerHero} layerSupport={s.layerSupport} layerFx={s.layerFx} layerBackdrop={s.layerBackdrop} />
      </SotrStageFrame>
    );
  }
);
HaymitchShot62Stage.displayName = "HaymitchShot62Stage";

export const HaymitchShot63Stage = forwardRef<Stage25DHandle, CommonStageProps<Shot63Settings>>(
  ({ settings: s, idPrefix, ...rest }, ref) => {
    const shaderRef = useRef<SotrShaderCanvasHandle | null>(null);
    const live = useShotPlayback60(s.playbackTick, SHOT63_TOTAL_TICKS, SHOT63_DURATION_SEC, s.playing && s.phaseMode === "auto", true);
    const f = shot63Controller.computeFrame(s.playing && s.phaseMode === "auto" ? live : s.playbackTick, s.phaseMode, s.intensity);
    return (
      <SotrStageFrame
        ref={ref} shotNum={63} startSec={SHOT63_START_SEC} durationSec={SHOT63_DURATION_SEC}
        totalTicks={SHOT63_TOTAL_TICKS} frameIndex={f.frameIndex} globalTimeSec={f.globalTimeSec}
        progress={f.progress} phaseLabel={f.phaseLabel} voText={f.voText}
        backdropLabel="Vertigo vertical 2.5D Sub-A ladder shaft looking down"
        foregroundLabel="Bat Mutts swarm Haymitch swinging a burning torch"
        skyPreset="clear-night" backdropFill="#05080F"
        cameraTransform={`translate(${343 + f.shakeX}, ${193 + f.shakeY}) scale(${f.zoom.toFixed(4)}) translate(-343, -193)`}
        showCaptions={s.showCaptions} animate={s.playing} idPrefix={idPrefix}
        captureShaderCanvas={() => shaderRef.current?.captureCanvas() ?? null}
        shaderLayer={s.layerFx ? (
          <SotrShaderCanvas
            ref={shaderRef}
            fragmentShader={SHOT63_SHAFT_FRAG}
            uniforms={{ uIntensity: s.intensity, uAux: f.fusePulse }}
            animate={s.playing}
            testId="shot63-glsl-canvas"
            className="absolute inset-0 h-full w-full"
          />
        ) : undefined}
        {...rest}
      >
        <Shot63ShaftLayer idPrefix={idPrefix} frame={f} layerHero={s.layerHero} layerSupport={s.layerSupport} layerFx={s.layerFx} layerBackdrop={s.layerBackdrop} />
      </SotrStageFrame>
    );
  }
);
HaymitchShot63Stage.displayName = "HaymitchShot63Stage";

export const HaymitchShot64Stage = forwardRef<Stage25DHandle, CommonStageProps<Shot64Settings>>(
  ({ settings: s, idPrefix, ...rest }, ref) => {
    const shaderRef = useRef<SotrShaderCanvasHandle | null>(null);
    const live = useShotPlayback60(s.playbackTick, SHOT64_TOTAL_TICKS, SHOT64_DURATION_SEC, s.playing && s.phaseMode === "auto", true);
    const f = shot64Controller.computeFrame(s.playing && s.phaseMode === "auto" ? live : s.playbackTick, s.phaseMode, s.intensity);
    return (
      <SotrStageFrame
        ref={ref} shotNum={64} startSec={SHOT64_START_SEC} durationSec={SHOT64_DURATION_SEC}
        totalTicks={SHOT64_TOTAL_TICKS} frameIndex={f.frameIndex} globalTimeSec={f.globalTimeSec}
        progress={f.progress} phaseLabel={f.phaseLabel} voText={f.voText}
        backdropLabel="Cracked Sub-A concrete shaft blasted open by tank detonation"
        foregroundLabel="Tidal wall of floodwater sweeps Bat Mutts past Haymitch"
        skyPreset="clear-night" backdropFill="#050B14"
        cameraTransform={`translate(${343 + f.shakeX}, ${193 + f.shakeY}) scale(${f.zoom.toFixed(4)}) translate(-343, -193)`}
        showCaptions={s.showCaptions} animate={s.playing} idPrefix={idPrefix}
        captureShaderCanvas={() => shaderRef.current?.captureCanvas() ?? null}
        shaderLayer={s.layerFx ? (
          <SotrShaderCanvas
            ref={shaderRef}
            fragmentShader={SHOT64_FLOOD_FRAG}
            uniforms={{ uIntensity: s.intensity, uAux: f.waterRise }}
            animate={s.playing}
            testId="shot64-glsl-canvas"
            className="absolute inset-0 h-full w-full"
          />
        ) : undefined}
        {...rest}
      >
        <Shot64BlastLayer idPrefix={idPrefix} frame={f} layerHero={s.layerHero} layerSupport={s.layerSupport} layerFx={s.layerFx} layerBackdrop={s.layerBackdrop} />
      </SotrStageFrame>
    );
  }
);
HaymitchShot64Stage.displayName = "HaymitchShot64Stage";

export const HaymitchShot65Stage = forwardRef<Stage25DHandle, CommonStageProps<Shot65Settings>>(
  ({ settings: s, idPrefix, ...rest }, ref) => {
    const shaderRef = useRef<SotrShaderCanvasHandle | null>(null);
    const live = useShotPlayback60(s.playbackTick, SHOT65_TOTAL_TICKS, SHOT65_DURATION_SEC, s.playing && s.phaseMode === "auto", true);
    const f = shot65Controller.computeFrame(s.playing && s.phaseMode === "auto" ? live : s.playbackTick, s.phaseMode, s.intensity);
    return (
      <SotrStageFrame
        ref={ref} shotNum={65} startSec={SHOT65_START_SEC} durationSec={SHOT65_DURATION_SEC}
        totalTicks={SHOT65_TOTAL_TICKS} frameIndex={f.frameIndex} globalTimeSec={f.globalTimeSec}
        progress={f.progress} phaseLabel={f.phaseLabel} voText={f.voText}
        backdropLabel="Foaming floodwater gushing from moonlit Sub-A hillside hatch"
        foregroundLabel="Drenched Haymitch grabs axe as golden squirrels swarm Ampert"
        skyPreset="clear-night" showClouds backdropFill="#081221"
        cameraTransform={`translate(${f.camX}, 193) scale(${f.zoom.toFixed(4)}) translate(${-f.camX}, -193)`}
        showCaptions={s.showCaptions} animate={s.playing} idPrefix={idPrefix}
        captureShaderCanvas={() => shaderRef.current?.captureCanvas() ?? null}
        shaderLayer={s.layerFx ? (
          <SotrShaderCanvas
            ref={shaderRef}
            fragmentShader={SHOT65_SWARM_FRAG}
            uniforms={{ uIntensity: s.intensity, uAux: f.swarmT }}
            animate={s.playing}
            testId="shot65-glsl-canvas"
            className="absolute inset-0 h-full w-full"
          />
        ) : undefined}
        {...rest}
      >
        <Shot65OutbreakLayer idPrefix={idPrefix} frame={f} layerHero={s.layerHero} layerSupport={s.layerSupport} layerFx={s.layerFx} layerBackdrop={s.layerBackdrop} />
      </SotrStageFrame>
    );
  }
);
HaymitchShot65Stage.displayName = "HaymitchShot65Stage";

export const HaymitchShot66Stage = forwardRef<Stage25DHandle, CommonStageProps<Shot66Settings>>(
  ({ settings: s, idPrefix, ...rest }, ref) => {
    const shaderRef = useRef<SotrShaderCanvasHandle | null>(null);
    const live = useShotPlayback60(s.playbackTick, SHOT66_TOTAL_TICKS, SHOT66_DURATION_SEC, s.playing && s.phaseMode === "auto", true);
    const f = shot66Controller.computeFrame(s.playing && s.phaseMode === "auto" ? live : s.playbackTick, s.phaseMode, s.intensity);
    return (
      <SotrStageFrame
        ref={ref} shotNum={66} startSec={SHOT66_START_SEC} durationSec={SHOT66_DURATION_SEC}
        totalTicks={SHOT66_TOTAL_TICKS} frameIndex={f.frameIndex} globalTimeSec={f.globalTimeSec}
        progress={f.progress} phaseLabel={f.phaseLabel} voText={f.voText}
        backdropLabel="Moonlit oak clearing with twisted 2.5D earthen root burrow"
        foregroundLabel="Golden squirrel vortex bypasses Haymitch and engulfs Ampert"
        skyPreset="clear-night" showClouds backdropFill="#081221"
        cameraTransform={`translate(${343 + f.shakeX}, 193) scale(${f.zoom.toFixed(4)}) translate(-343, -193)`}
        showCaptions={s.showCaptions} animate={s.playing} idPrefix={idPrefix}
        captureShaderCanvas={() => shaderRef.current?.captureCanvas() ?? null}
        shaderLayer={s.layerFx ? (
          <SotrShaderCanvas
            ref={shaderRef}
            fragmentShader={SHOT66_STORM_FRAG}
            uniforms={{ uIntensity: s.intensity, uAux: f.swarmDensity }}
            animate={s.playing}
            testId="shot66-glsl-canvas"
            className="absolute inset-0 h-full w-full"
          />
        ) : undefined}
        {...rest}
      >
        <Shot66SwarmLayer idPrefix={idPrefix} frame={f} layerHero={s.layerHero} layerSupport={s.layerSupport} layerFx={s.layerFx} layerBackdrop={s.layerBackdrop} />
      </SotrStageFrame>
    );
  }
);
HaymitchShot66Stage.displayName = "HaymitchShot66Stage";
