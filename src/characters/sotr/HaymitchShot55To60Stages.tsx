import React, { forwardRef, useEffect, useRef, useState } from "react";
import {
  SHOT55_DURATION_SEC, SHOT55_START_SEC, SHOT55_TOTAL_TICKS, shot55Controller, type Shot55Settings,
  SHOT56_DURATION_SEC, SHOT56_START_SEC, SHOT56_TOTAL_TICKS, shot56Controller, type Shot56Settings,
  SHOT57_DURATION_SEC, SHOT57_START_SEC, SHOT57_TOTAL_TICKS, shot57Controller, type Shot57Settings,
  SHOT58_DURATION_SEC, SHOT58_START_SEC, SHOT58_TOTAL_TICKS, shot58Controller, type Shot58Settings,
  SHOT59_DURATION_SEC, SHOT59_START_SEC, SHOT59_TOTAL_TICKS, shot59Controller, type Shot59Settings,
  SHOT60_DURATION_SEC, SHOT60_START_SEC, SHOT60_TOTAL_TICKS, shot60Controller, type Shot60Settings,
} from "../../logic/sotrShot55To60State";
import {
  SHOT55_TOXIC_POLLEN_FRAG,
  SHOT56_HOVERCRAFT_SWARM_FRAG,
  SHOT57_ELECTRIC_GAS_FRAG,
  SHOT58_GAS_INFERNO_FRAG,
  SHOT59_SUBA_SUNBEAM_FRAG,
  SHOT60_CLEARING_GOLD_FRAG,
} from "../../shaders/sotrShot55To60Glsl";
import { type Stage25DHandle } from "../../stage";
import { SotrShaderCanvas, type SotrShaderCanvasHandle } from "./SotrShaderCanvas";
import { SotrStageFrame } from "./SotrStageFrame";
import { Shot55BeeBalmLayer } from "./Shot55BeeBalmLayer";
import { Shot56HovercraftSwarmLayer } from "./Shot56HovercraftSwarmLayer";
import { Shot57ElectricPitLayer } from "./Shot57ElectricPitLayer";
import { Shot58GasInfernoLayer } from "./Shot58GasInfernoLayer";
import { Shot59SubAHatchLayer } from "./Shot59SubAHatchLayer";
import { Shot60AmpertPlanLayer } from "./Shot60AmpertPlanLayer";

interface CommonStageProps<T> {
  settings: T;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix?: string;
  className?: string;
}

/**
 * Shared 60 fps delta-time playback hook keeping all six Act 3 stages buttery smooth
 * with zero per-frame object rebuilds or runaway loops when paused.
 */
function useDeltaTick(
  playing: boolean,
  phaseMode: string,
  baseTick: number,
  totalTicks: number
): number {
  const [liveTick, setLiveTick] = useState(baseTick);
  useEffect(() => {
    setLiveTick(baseTick);
  }, [baseTick]);
  useEffect(() => {
    if (!playing || phaseMode !== "auto") return;
    let raf = 0;
    let prev = performance.now();
    let acc = baseTick;
    const step = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - prev) / 1000));
      prev = now;
      acc = (acc + dt * 60) % totalTicks;
      setLiveTick(acc);
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [playing, phaseMode, baseTick, totalTicks]);
  return liveTick;
}

function camTransform(scale: number, x: number, y: number): string {
  return `translate(343, 193) scale(${scale.toFixed(3)}) translate(${(-343 + x).toFixed(1)}, ${(-193 + y).toFixed(1)})`;
}

export const HaymitchShot55Stage = forwardRef<Stage25DHandle, CommonStageProps<Shot55Settings>>((p, ref) => {
  const shaderRef = useRef<SotrShaderCanvasHandle | null>(null);
  const s = p.settings;
  const tick = useDeltaTick(s.playing, s.phaseMode, s.playbackTick, SHOT55_TOTAL_TICKS);
  const f = shot55Controller.computeFrame(tick, s.phaseMode, s.intensity);
  const sil = Boolean(p.silhouetteMode);
  return (
    <SotrStageFrame
      ref={ref}
      shotNum={55} startSec={SHOT55_START_SEC} durationSec={SHOT55_DURATION_SEC} totalTicks={SHOT55_TOTAL_TICKS}
      frameIndex={f.frameIndex} globalTimeSec={f.globalTimeSec} progress={f.progress} phaseLabel={f.phaseLabel}
      voText={shot55Controller.voText} backdropLabel="Poison Meadow" foregroundLabel="Bee-Balm & Lou Lou"
      skyPreset="golden-afternoon" showClouds backdropFill="rgba(34, 72, 32, 0.08)"
      cameraTransform={camTransform(f.cameraScale, f.cameraX, f.cameraY)}
      showCaptions={s.showCaptions} animate={s.playing} silhouetteMode={sil}
      grainEnabled={p.grainEnabled} grainIntensity={p.grainIntensity} idPrefix={p.idPrefix ?? "haymitch-shot55"}
      className={p.className}
      captureShaderCanvas={() => shaderRef.current?.captureCanvas() ?? null}
      shaderLayer={
        <SotrShaderCanvas
          ref={shaderRef}
          fragmentShader={SHOT55_TOXIC_POLLEN_FRAG}
          uniforms={{ uTime: f.localTimeSec, uIntensity: s.intensity, uToxic: f.pollenLevel, uSilhouette: sil ? 1 : 0 }}
          animate={s.playing}
          testId="shot55-shader"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        />
      }
    >
      <Shot55BeeBalmLayer idPrefix={p.idPrefix ?? "haymitch-shot55"} frame={f} layerHero={s.layerHero} layerSupport={s.layerSupport} layerFx={s.layerFx} layerBackdrop={s.layerBackdrop} />
    </SotrStageFrame>
  );
});
HaymitchShot55Stage.displayName = "HaymitchShot55Stage";

export const HaymitchShot56Stage = forwardRef<Stage25DHandle, CommonStageProps<Shot56Settings>>((p, ref) => {
  const shaderRef = useRef<SotrShaderCanvasHandle | null>(null);
  const s = p.settings;
  const tick = useDeltaTick(s.playing, s.phaseMode, s.playbackTick, SHOT56_TOTAL_TICKS);
  const f = shot56Controller.computeFrame(tick, s.phaseMode, s.intensity);
  const sil = Boolean(p.silhouetteMode);
  return (
    <SotrStageFrame
      ref={ref}
      shotNum={56} startSec={SHOT56_START_SEC} durationSec={SHOT56_DURATION_SEC} totalTicks={SHOT56_TOTAL_TICKS}
      frameIndex={f.frameIndex} globalTimeSec={f.globalTimeSec} progress={f.progress} phaseLabel={f.phaseLabel}
      voText={shot56Controller.voText} backdropLabel="Hovercraft Chase" foregroundLabel="Butterfly Swarm"
      skyPreset="alpine-afternoon" showClouds backdropFill="rgba(30, 68, 42, 0.08)"
      cameraTransform={camTransform(f.cameraScale, f.cameraX, f.cameraY)}
      showCaptions={s.showCaptions} animate={s.playing} silhouetteMode={sil}
      grainEnabled={p.grainEnabled} grainIntensity={p.grainIntensity} idPrefix={p.idPrefix ?? "haymitch-shot56"}
      className={p.className}
      captureShaderCanvas={() => shaderRef.current?.captureCanvas() ?? null}
      shaderLayer={
        <SotrShaderCanvas
          ref={shaderRef}
          fragmentShader={SHOT56_HOVERCRAFT_SWARM_FRAG}
          uniforms={{ uTime: f.localTimeSec, uIntensity: s.intensity, uThruster: 0.65 + f.clawDrop * 0.55, uSilhouette: sil ? 1 : 0 }}
          animate={s.playing}
          testId="shot56-shader"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        />
      }
    >
      <Shot56HovercraftSwarmLayer idPrefix={p.idPrefix ?? "haymitch-shot56"} frame={f} layerHero={s.layerHero} layerSupport={s.layerSupport} layerFx={s.layerFx} layerBackdrop={s.layerBackdrop} />
    </SotrStageFrame>
  );
});
HaymitchShot56Stage.displayName = "HaymitchShot56Stage";

export const HaymitchShot57Stage = forwardRef<Stage25DHandle, CommonStageProps<Shot57Settings>>((p, ref) => {
  const shaderRef = useRef<SotrShaderCanvasHandle | null>(null);
  const s = p.settings;
  const tick = useDeltaTick(s.playing, s.phaseMode, s.playbackTick, SHOT57_TOTAL_TICKS);
  const f = shot57Controller.computeFrame(tick, s.phaseMode, s.intensity);
  const sil = Boolean(p.silhouetteMode);
  return (
    <SotrStageFrame
      ref={ref}
      shotNum={57} startSec={SHOT57_START_SEC} durationSec={SHOT57_DURATION_SEC} totalTicks={SHOT57_TOTAL_TICKS}
      frameIndex={f.frameIndex} globalTimeSec={f.globalTimeSec} progress={f.progress} phaseLabel={f.phaseLabel}
      voText={shot57Controller.voText} backdropLabel="Gas Plant Pit" foregroundLabel="Electric Swarm"
      skyPreset="alpine-afternoon" showClouds backdropFill="rgba(18, 42, 32, 0.14)"
      cameraTransform={camTransform(f.cameraScale, f.cameraX, f.cameraY)}
      showCaptions={s.showCaptions} animate={s.playing} silhouetteMode={sil}
      grainEnabled={p.grainEnabled} grainIntensity={p.grainIntensity} idPrefix={p.idPrefix ?? "haymitch-shot57"}
      className={p.className}
      captureShaderCanvas={() => shaderRef.current?.captureCanvas() ?? null}
      shaderLayer={
        <SotrShaderCanvas
          ref={shaderRef}
          fragmentShader={SHOT57_ELECTRIC_GAS_FRAG}
          uniforms={{ uTime: f.localTimeSec, uIntensity: s.intensity, uShock: f.shockPulse, uGas: f.gasDensity, uSilhouette: sil ? 1 : 0 }}
          animate={s.playing}
          testId="shot57-shader"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        />
      }
    >
      <Shot57ElectricPitLayer idPrefix={p.idPrefix ?? "haymitch-shot57"} frame={f} layerHero={s.layerHero} layerSupport={s.layerSupport} layerFx={s.layerFx} layerBackdrop={s.layerBackdrop} />
    </SotrStageFrame>
  );
});
HaymitchShot57Stage.displayName = "HaymitchShot57Stage";

export const HaymitchShot58Stage = forwardRef<Stage25DHandle, CommonStageProps<Shot58Settings>>((p, ref) => {
  const shaderRef = useRef<SotrShaderCanvasHandle | null>(null);
  const s = p.settings;
  const tick = useDeltaTick(s.playing, s.phaseMode, s.playbackTick, SHOT58_TOTAL_TICKS);
  const f = shot58Controller.computeFrame(tick, s.phaseMode, s.intensity);
  const sil = Boolean(p.silhouetteMode);
  return (
    <SotrStageFrame
      ref={ref}
      shotNum={58} startSec={SHOT58_START_SEC} durationSec={SHOT58_DURATION_SEC} totalTicks={SHOT58_TOTAL_TICKS}
      frameIndex={f.frameIndex} globalTimeSec={f.globalTimeSec} progress={f.progress} phaseLabel={f.phaseLabel}
      voText={shot58Controller.voText} backdropLabel="Gas Pit Inferno" foregroundLabel="Flint & Cloak"
      skyPreset="alpine-afternoon" showClouds backdropFill="rgba(26, 18, 12, 0.14)"
      cameraTransform={camTransform(f.cameraScale, f.cameraX, f.cameraY)}
      showCaptions={s.showCaptions} animate={s.playing} silhouetteMode={sil}
      grainEnabled={p.grainEnabled} grainIntensity={p.grainIntensity} idPrefix={p.idPrefix ?? "haymitch-shot58"}
      className={p.className}
      captureShaderCanvas={() => shaderRef.current?.captureCanvas() ?? null}
      shaderLayer={
        <SotrShaderCanvas
          ref={shaderRef}
          fragmentShader={SHOT58_GAS_INFERNO_FRAG}
          uniforms={{ uTime: f.localTimeSec, uIntensity: s.intensity, uFire: f.flameHeight, uSilhouette: sil ? 1 : 0 }}
          animate={s.playing}
          testId="shot58-shader"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        />
      }
    >
      <Shot58GasInfernoLayer idPrefix={p.idPrefix ?? "haymitch-shot58"} frame={f} layerHero={s.layerHero} layerSupport={s.layerSupport} layerFx={s.layerFx} layerBackdrop={s.layerBackdrop} />
    </SotrStageFrame>
  );
});
HaymitchShot58Stage.displayName = "HaymitchShot58Stage";

export const HaymitchShot59Stage = forwardRef<Stage25DHandle, CommonStageProps<Shot59Settings>>((p, ref) => {
  const shaderRef = useRef<SotrShaderCanvasHandle | null>(null);
  const s = p.settings;
  const tick = useDeltaTick(s.playing, s.phaseMode, s.playbackTick, SHOT59_TOTAL_TICKS);
  const f = shot59Controller.computeFrame(tick, s.phaseMode, s.intensity);
  const sil = Boolean(p.silhouetteMode);
  return (
    <SotrStageFrame
      ref={ref}
      shotNum={59} startSec={SHOT59_START_SEC} durationSec={SHOT59_DURATION_SEC} totalTicks={SHOT59_TOTAL_TICKS}
      frameIndex={f.frameIndex} globalTimeSec={f.globalTimeSec} progress={f.progress} phaseLabel={f.phaseLabel}
      voText={shot59Controller.voText} backdropLabel="Sub-A Hillside" foregroundLabel="Hatch Jam"
      skyPreset="golden-afternoon" showClouds backdropFill="rgba(26, 48, 22, 0.08)"
      cameraTransform={camTransform(f.cameraScale, f.cameraX, f.cameraY)}
      showCaptions={s.showCaptions} animate={s.playing} silhouetteMode={sil}
      grainEnabled={p.grainEnabled} grainIntensity={p.grainIntensity} idPrefix={p.idPrefix ?? "haymitch-shot59"}
      className={p.className}
      captureShaderCanvas={() => shaderRef.current?.captureCanvas() ?? null}
      shaderLayer={
        <SotrShaderCanvas
          ref={shaderRef}
          fragmentShader={SHOT59_SUBA_SUNBEAM_FRAG}
          uniforms={{ uTime: f.localTimeSec, uIntensity: s.intensity, uSpark: f.sparkLevel, uSilhouette: sil ? 1 : 0 }}
          animate={s.playing}
          testId="shot59-shader"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        />
      }
    >
      <Shot59SubAHatchLayer idPrefix={p.idPrefix ?? "haymitch-shot59"} frame={f} layerHero={s.layerHero} layerSupport={s.layerSupport} layerFx={s.layerFx} layerBackdrop={s.layerBackdrop} />
    </SotrStageFrame>
  );
});
HaymitchShot59Stage.displayName = "HaymitchShot59Stage";

export const HaymitchShot60Stage = forwardRef<Stage25DHandle, CommonStageProps<Shot60Settings>>((p, ref) => {
  const shaderRef = useRef<SotrShaderCanvasHandle | null>(null);
  const s = p.settings;
  const tick = useDeltaTick(s.playing, s.phaseMode, s.playbackTick, SHOT60_TOTAL_TICKS);
  const f = shot60Controller.computeFrame(tick, s.phaseMode, s.intensity);
  const sil = Boolean(p.silhouetteMode);
  return (
    <SotrStageFrame
      ref={ref}
      shotNum={60} startSec={SHOT60_START_SEC} durationSec={SHOT60_DURATION_SEC} totalTicks={SHOT60_TOTAL_TICKS}
      frameIndex={f.frameIndex} globalTimeSec={f.globalTimeSec} progress={f.progress} phaseLabel={f.phaseLabel}
      voText={shot60Controller.voText} backdropLabel="Sunlit Clearing" foregroundLabel="Sunflower Plan"
      skyPreset="golden-afternoon" showClouds backdropFill="rgba(26, 52, 24, 0.06)"
      cameraTransform={camTransform(f.cameraScale, f.cameraX, f.cameraY)}
      showCaptions={s.showCaptions} animate={s.playing} silhouetteMode={sil}
      grainEnabled={p.grainEnabled} grainIntensity={p.grainIntensity} idPrefix={p.idPrefix ?? "haymitch-shot60"}
      className={p.className}
      captureShaderCanvas={() => shaderRef.current?.captureCanvas() ?? null}
      shaderLayer={
        <SotrShaderCanvas
          ref={shaderRef}
          fragmentShader={SHOT60_CLEARING_GOLD_FRAG}
          uniforms={{ uTime: f.localTimeSec, uIntensity: s.intensity, uGold: f.goldPulse, uSilhouette: sil ? 1 : 0 }}
          animate={s.playing}
          testId="shot60-shader"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        />
      }
    >
      <Shot60AmpertPlanLayer idPrefix={p.idPrefix ?? "haymitch-shot60"} frame={f} layerHero={s.layerHero} layerSupport={s.layerSupport} layerFx={s.layerFx} layerBackdrop={s.layerBackdrop} />
    </SotrStageFrame>
  );
});
HaymitchShot60Stage.displayName = "HaymitchShot60Stage";
