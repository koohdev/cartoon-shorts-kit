import React, { forwardRef, useImperativeHandle, useRef } from "react";
import {
  downloadCompositeStageAsPng,
  downloadSvgAsPng,
  downloadSvgElement,
} from "../lib/exportCharacter";
import { FilmGrainOverlay } from "./FilmGrainOverlay";
import { STAGE_VIEWBOX } from "./stageDefs";

export interface Stage25DHandle {
  exportPng: (fileName: string) => Promise<void>;
  exportSvg: (fileName: string) => void;
}

export interface CompositeStage25DProps {
  testId?: string;
  className?: string;
  backdropLabel: string;
  foregroundLabel: string;
  /** Optional WebGL HDRI sky backdrop rendered behind backdropContent (z-0) */
  skyLayer?: React.ReactNode;
  captureSkyCanvas?: () => HTMLCanvasElement | null;
  backdropContent?: React.ReactNode;
  shaderLayer?: React.ReactNode;
  /** When true, the WebGL shader canvas renders behind backdropContent (e.g., HDRI sky/ocean backdrop) */
  shaderBehindBackdrop?: boolean;
  foregroundContent: React.ReactNode;
  captureShaderCanvas?: () => HTMLCanvasElement | null;
  useShaderInPngExport?: boolean;
  grainEnabled?: boolean;
  grainIntensity?: number;
  animateGrain?: boolean;
  grainIdPrefix?: string;
}

/**
 * Reusable Multi-Layer 2.5D Doomstyle Composite Stage (686x386 16:9 canvas):
 * - Layer 0 (Optional): Live Three.js WebGL HDRI Sky Dome
 * - Layer 1: Backdrop SVG (Sky, Horizon, Mountains, Forests, Architecture, Midground Props)
 * - Layer 2: Optional Live Three.js GLSL / HDRI Shader Canvas (fire/snow/ocean)
 * - Layer 3: Foreground SVG (Characters, Held Props, Foreground Props, Silhouette Framing)
 * - Layer 4: Optional Analog Film Grain Overlay
 * Provides unified PNG & merged-SVG export via Stage25DHandle.
 */
export const CompositeStage25D = forwardRef<Stage25DHandle, CompositeStage25DProps>(
  (
    {
      testId,
      className = "",
      backdropLabel,
      foregroundLabel,
      skyLayer,
      captureSkyCanvas,
      backdropContent,
      shaderLayer,
      shaderBehindBackdrop = false,
      foregroundContent,
      captureShaderCanvas,
      useShaderInPngExport = true,
      grainEnabled = false,
      grainIntensity = 0.34,
      animateGrain = true,
      grainIdPrefix = "stage",
    },
    ref
  ) => {
    const backdropWrapRef = useRef<HTMLDivElement | null>(null);
    const foregroundWrapRef = useRef<HTMLDivElement | null>(null);

    useImperativeHandle(ref, () => ({
      exportPng: async (fileName: string) => {
        const backdropSvg = backdropWrapRef.current?.querySelector("svg") ?? null;
        const foregroundSvg = foregroundWrapRef.current?.querySelector("svg");
        if (!foregroundSvg) return;

        const skyCanvas = captureSkyCanvas?.() ?? null;
        const fxCanvas = useShaderInPngExport ? (captureShaderCanvas?.() ?? null) : null;

        if (!skyCanvas && !fxCanvas && backdropSvg) {
          const merged = backdropSvg.cloneNode(true) as SVGSVGElement;
          const fgClone = foregroundSvg.cloneNode(true) as SVGSVGElement;
          while (fgClone.firstChild) merged.appendChild(fgClone.firstChild);
          await downloadSvgAsPng(merged, fileName, false);
          return;
        }
        if (backdropSvg) {
          await downloadCompositeStageAsPng(
            backdropSvg,
            fxCanvas,
            foregroundSvg,
            fileName,
            shaderBehindBackdrop,
            skyCanvas
          );
        }
      },
      exportSvg: (fileName: string) => {
        const backdropSvg = backdropWrapRef.current?.querySelector("svg");
        const foregroundSvg = foregroundWrapRef.current?.querySelector("svg");
        if (!foregroundSvg) return;
        const merged = (backdropSvg ?? foregroundSvg).cloneNode(true) as SVGSVGElement;
        if (backdropSvg) {
          const fgClone = foregroundSvg.cloneNode(true) as SVGSVGElement;
          while (fgClone.firstChild) {
            merged.appendChild(fgClone.firstChild);
          }
        }
        downloadSvgElement(merged, fileName);
      },
    }));

    return (
      <div className={`relative h-full w-full overflow-hidden ${className}`} data-testid={testId}>
        {skyLayer}

        {shaderBehindBackdrop && shaderLayer}

        {backdropContent && (
          <div
            ref={backdropWrapRef}
            className={`absolute inset-0 overflow-hidden ${shaderBehindBackdrop || skyLayer ? "z-[5]" : "z-0"}`}
          >
            <svg
              viewBox={STAGE_VIEWBOX}
              preserveAspectRatio="xMidYMid slice"
              className="block h-full w-full"
              role="img"
              aria-label={backdropLabel}
            >
              {backdropContent}
            </svg>
          </div>
        )}

        {!shaderBehindBackdrop && shaderLayer}

        <div
          ref={foregroundWrapRef}
          className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
        >
          <svg
            viewBox={STAGE_VIEWBOX}
            preserveAspectRatio="xMidYMid slice"
            className="block h-full w-full"
            aria-label={foregroundLabel}
          >
            {foregroundContent}
          </svg>
        </div>

        <FilmGrainOverlay
          enabled={grainEnabled}
          intensity={grainIntensity}
          animate={animateGrain}
          idPrefix={grainIdPrefix}
        />
      </div>
    );
  }
);

CompositeStage25D.displayName = "CompositeStage25D";
