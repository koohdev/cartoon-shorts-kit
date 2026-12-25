import React, { forwardRef, useEffect, useRef, useState } from "react";
import {
  SHOT90_DURATION_SEC,
  SHOT90_START_SEC,
  SHOT90_TOTAL_TICKS,
  shot90Controller,
  type Shot90Settings,
} from "../../logic/sotrShot90State";
import { SHOT90_FINALE_FRAG } from "../../shaders/sotrShot90Glsl";
import { type Stage25DHandle } from "../../stage";
import { SotrShaderCanvas, type SotrShaderCanvasHandle } from "./SotrShaderCanvas";
import { SotrStageFrame } from "./SotrStageFrame";
import { Shot90FinaleLayer } from "./Shot90FinaleLayer";

interface Props {
  settings: Shot90Settings;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix?: string;
  className?: string;
}

/**
 * Shot 90 — Finale: Twenty-Four Years Later (09:53 - 10:00 · 7.0s @ 60 fps).
 * Combines live HDRI golden-dawn sky outside the 2.5D window, custom dual-light GLSL shader
 * (flickering CRT cyan + breaking sunrise shafts + fade-to-black), and true 2.5D Victors' Village kitchen.
 */
export const HaymitchShot90Stage = forwardRef<Stage25DHandle, Props>((p, ref) => {
  const shaderRef = useRef<SotrShaderCanvasHandle | null>(null);
  const s = p.settings;
  const [liveTick, setLiveTick] = useState(s.playbackTick);

  useEffect(() => {
    setLiveTick(s.playbackTick);
  }, [s.playbackTick]);

  useEffect(() => {
    if (!s.playing || s.phaseMode !== "auto") return;
    let raf = 0;
    let prev = performance.now();
    let acc = s.playbackTick;
    const step = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - prev) / 1000));
      prev = now;
      acc = (acc + dt * 60) % SHOT90_TOTAL_TICKS;
      setLiveTick(acc);
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [s.playing, s.phaseMode, s.playbackTick]);

  const f = shot90Controller.computeFrame(liveTick, s.phaseMode, s.intensity);
  const sil = Boolean(p.silhouetteMode);
  const camTransform = `translate(343, 193) scale(${f.cameraScale.toFixed(3)}) translate(${(-343 + f.cameraX).toFixed(1)}, ${(-193 + f.cameraY).toFixed(1)})`;

  return (
    <SotrStageFrame
      ref={ref}
      shotNum={90}
      startSec={SHOT90_START_SEC}
      durationSec={SHOT90_DURATION_SEC}
      totalTicks={SHOT90_TOTAL_TICKS}
      frameIndex={f.frameIndex}
      globalTimeSec={f.globalTimeSec}
      progress={f.progress}
      phaseLabel={f.phaseLabel}
      voText={shot90Controller.voText}
      backdropLabel="Victors' Village Kitchen"
      foregroundLabel="Older Haymitch & Katniss TV Broadcast"
      skyPreset="golden-afternoon"
      showClouds
      backdropFill="rgba(18, 26, 38, 0.14)"
      cameraTransform={camTransform}
      showCaptions={s.showCaptions}
      animate={s.playing}
      silhouetteMode={sil}
      grainEnabled={p.grainEnabled}
      grainIntensity={p.grainIntensity}
      idPrefix={p.idPrefix ?? "haymitch-shot90"}
      className={p.className}
      captureShaderCanvas={() => shaderRef.current?.captureCanvas() ?? null}
      shaderLayer={
        <SotrShaderCanvas
          ref={shaderRef}
          fragmentShader={SHOT90_FINALE_FRAG}
          uniforms={{
            uTime: f.localTimeSec,
            uIntensity: s.intensity,
            uTvFlicker: f.tvFlicker,
            uSunrise: f.sunriseGlow,
            uFadeOut: f.fadeToBlack,
            uSilhouette: sil ? 1 : 0,
          }}
          animate={s.playing}
          testId="shot90-shader"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        />
      }
    >
      <Shot90FinaleLayer
        idPrefix={p.idPrefix ?? "haymitch-shot90"}
        frame={f}
        layerHero={s.layerHero}
        layerSupport={s.layerSupport}
        layerFx={s.layerFx}
        layerBackdrop={s.layerBackdrop}
      />
    </SotrStageFrame>
  );
});
HaymitchShot90Stage.displayName = "HaymitchShot90Stage";
