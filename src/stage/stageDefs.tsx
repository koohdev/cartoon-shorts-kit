import React from "react";

export const STAGE_W = 686;
export const STAGE_H = 386;
export const STAGE_VIEWBOX = `0 0 ${STAGE_W} ${STAGE_H}`;

export type SilhouettePreset = "character" | "props" | "architecture";

export interface SilhouetteFilterDefProps {
  id: string;
  preset?: SilhouettePreset;
  rimColor?: string;
  rimOpacity?: number;
  rimRadius?: number;
}

const PRESET_MATRICES: Record<SilhouettePreset, string> = {
  character: "0.04 0 0 0 0.03  0 0.04 0 0 0.03  0 0 0.08 0 0.07  0 0 0 1 0",
  props: "0.14 0 0 0 0.01  0 0.15 0 0 0.02  0 0 0.22 0 0.06  0 0 0 1 0",
  architecture: "0.16 0 0 0 0.02  0 0.17 0 0 0.03  0 0 0.24 0 0.07  0 0 0 1 0",
};

/**
 * Reusable 2.5D Backlit Silhouette SVG Filter.
 * - "character": Deep obsidian silhouette body + soft colored backlight rim halo.
 * - "props" / "architecture": Atmospheric shadow crushing while preserving depth contrast.
 */
export const SilhouetteFilterDef: React.FC<SilhouetteFilterDefProps> = ({
  id,
  preset = "character",
  rimColor = "#FFE08A",
  rimOpacity = 0.76,
  rimRadius = 1.25,
}) => {
  if (preset !== "character") {
    return (
      <filter id={id} x="0%" y="0%" width="100%" height="100%">
        <feColorMatrix type="matrix" values={PRESET_MATRICES[preset]} />
      </filter>
    );
  }

  return (
    <filter id={id} x="-25%" y="-25%" width="150%" height="150%">
      <feColorMatrix type="matrix" values={PRESET_MATRICES.character} result="darkBody" />
      <feMorphology in="SourceAlpha" operator="dilate" radius={rimRadius} result="expanded" />
      <feFlood floodColor={rimColor} floodOpacity={rimOpacity} result="rimColor" />
      <feComposite in="rimColor" in2="expanded" operator="in" result="rimHalo" />
      <feGaussianBlur in="rimHalo" stdDeviation="0.95" result="softRim" />
      <feMerge>
        <feMergeNode in="softRim" />
        <feMergeNode in="darkBody" />
      </feMerge>
    </filter>
  );
};

export interface StageLandmarkGroupProps<T extends string = string> {
  landmarkId: T;
  label: string;
  onSelect?: (id: T) => void;
  className?: string;
  children: React.ReactNode;
}

/**
 * Reusable clickable 2.5D landmark wrapper with pointer-events & accessibility hooks.
 */
export function StageLandmarkGroup<T extends string = string>({
  landmarkId,
  label,
  onSelect,
  className = "",
  children,
}: StageLandmarkGroupProps<T>) {
  return (
    <g
      onClick={onSelect ? () => onSelect(landmarkId) : undefined}
      className={
        onSelect
          ? `cursor-pointer pointer-events-auto ${className}`.trim()
          : className || undefined
      }
      role={onSelect ? "button" : undefined}
      aria-label={onSelect ? `Inspect ${label}` : undefined}
    >
      {children}
    </g>
  );
}
