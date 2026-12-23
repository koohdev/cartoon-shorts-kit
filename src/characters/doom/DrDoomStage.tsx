import React, { forwardRef, useImperativeHandle, useRef } from "react";
import { DrDoomScene, type DoomMaskMode } from "./DrDoomScene";
import { DoomFireCanvas, type DoomFireCanvasHandle, type DoomFireMode } from "./DoomFireCanvas";
import {
  downloadCompositeStageAsPng,
  downloadSvgAsPng,
  downloadSvgElement,
} from "../../lib/exportCharacter";
import { FilmGrainOverlay } from "../../stage";

export interface DrDoomStageProps {
  maskMode: DoomMaskMode;
  showBrokenOverlay: boolean;
  animate: boolean;
  glowIntensity: number;
  fireMode: DoomFireMode;
  fireIntensity: number;
  silhouetteMode?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  idPrefix: string;
  className?: string;
}

export interface DrDoomStageHandle {
  exportPng: (fileName: string) => Promise<void>;
  exportSvg: (fileName: string) => void;
}

/**
 * 3-Layer Composite Stage:
 * 1. Doomstadt SVG Backdrop (sky, towers, wall, props)
 * 2. Live Three.js GLSL Fire & Ember Shader Canvas (in Painterly / Realistic modes)
 * 3. Dr. Doom Hero SVG Foreground + Title Overlay (pixel-sharp occlusion over back flames)
 */
export const DrDoomStage = forwardRef<DrDoomStageHandle, DrDoomStageProps>(
  (
    {
      maskMode,
      showBrokenOverlay,
      animate,
      glowIntensity,
      fireMode,
      fireIntensity,
      silhouetteMode = false,
      grainEnabled = true,
      grainIntensity = 0.42,
      idPrefix,
      className = "",
    },
    ref
  ) => {
    const backdropWrapRef = useRef<HTMLDivElement | null>(null);
    const foregroundWrapRef = useRef<HTMLDivElement | null>(null);
    const fullWrapRef = useRef<HTMLDivElement | null>(null);
    const fireCanvasRef = useRef<DoomFireCanvasHandle | null>(null);

    const useShaderFire = fireMode !== "vector";

    useImperativeHandle(ref, () => ({
      exportPng: async (fileName: string) => {
        if (!useShaderFire) {
          const svg = fullWrapRef.current?.querySelector("svg");
          if (svg) await downloadSvgAsPng(svg, fileName, false);
          return;
        }
        const backdropSvg = backdropWrapRef.current?.querySelector("svg");
        const foregroundSvg = foregroundWrapRef.current?.querySelector("svg");
        const fireCanvas = fireCanvasRef.current?.captureCanvas() ?? null;
        if (!backdropSvg || !foregroundSvg) return;
        await downloadCompositeStageAsPng(backdropSvg, fireCanvas, foregroundSvg, fileName);
      },
      exportSvg: (fileName: string) => {
        if (!useShaderFire) {
          const svg = fullWrapRef.current?.querySelector("svg");
          if (svg) downloadSvgElement(svg, fileName);
          return;
        }
        const backdropSvg = backdropWrapRef.current?.querySelector("svg");
        const foregroundSvg = foregroundWrapRef.current?.querySelector("svg");
        if (!backdropSvg || !foregroundSvg) return;
        const merged = backdropSvg.cloneNode(true) as SVGSVGElement;
        const fgClone = foregroundSvg.cloneNode(true) as SVGSVGElement;
        while (fgClone.firstChild) {
          merged.appendChild(fgClone.firstChild);
        }
        downloadSvgElement(merged, fileName);
      },
    }));

    if (!useShaderFire) {
      return (
        <div ref={fullWrapRef} className={`relative h-full w-full ${className}`} data-testid="doomstadt-stage">
          <DrDoomScene
            maskMode={maskMode}
            showBrokenOverlay={showBrokenOverlay}
            animate={animate}
            glowIntensity={glowIntensity}
            silhouetteMode={silhouetteMode}
            idPrefix={idPrefix}
            layer="full"
            hideVectorFire={false}
            className="h-full w-full"
          />
          <FilmGrainOverlay
            enabled={grainEnabled}
            intensity={grainIntensity}
            animate={animate}
            idPrefix={`${idPrefix}-grain`}
          />
        </div>
      );
    }

    return (
      <div className={`relative h-full w-full ${className}`} data-testid="doomstadt-stage">
        {/* Layer 1: Doomstadt Architecture & Twilight Sky */}
        <div
          ref={backdropWrapRef}
          className={`absolute inset-0 ${
            silhouetteMode ? "brightness-[0.55] contrast-[1.4]" : ""
          }`}
        >
          <DrDoomScene
            maskMode={maskMode}
            showBrokenOverlay={false}
            animate={animate}
            glowIntensity={glowIntensity}
            silhouetteMode={silhouetteMode}
            idPrefix={`${idPrefix}-back`}
            layer="backdrop"
            hideVectorFire={true}
            className="h-full w-full"
          />
        </div>

        {/* Layer 2: Live GPU GLSL Fire & Ember Shader (stays blazing bright!) */}
        <DoomFireCanvas
          ref={fireCanvasRef}
          animate={animate}
          intensity={fireIntensity}
          styleMode={fireMode}
          className="absolute inset-0 z-10 h-full w-full"
        />

        {/* Layer 3: Doctor Doom Hero & Optional Title Overlay */}
        <div ref={foregroundWrapRef} className="pointer-events-none absolute inset-0 z-20">
          <DrDoomScene
            maskMode={maskMode}
            showBrokenOverlay={showBrokenOverlay}
            animate={animate}
            glowIntensity={glowIntensity}
            silhouetteMode={silhouetteMode}
            idPrefix={`${idPrefix}-front`}
            layer="foreground"
            hideVectorFire={true}
            className="h-full w-full"
          />
        </div>

        {/* Layer 4: Analog Cinema Film Grain */}
        <FilmGrainOverlay
          enabled={grainEnabled}
          intensity={grainIntensity}
          animate={animate}
          idPrefix={`${idPrefix}-grain`}
        />
      </div>
    );
  }
);

DrDoomStage.displayName = "DrDoomStage";
