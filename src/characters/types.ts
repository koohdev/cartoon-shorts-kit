import type React from "react";

export type CharacterExpression =
  | "default"
  | "alt"
  | "happy"
  | "stern"
  | "talk"
  | "blink";

export type CharacterAction = "idle" | "talk" | "action" | "walk" | "still";

export interface CharacterSvgProps {
  expression?: CharacterExpression;
  action?: CharacterAction;
  propVariant?: 0 | 1;
  animate?: boolean;
  isBlinking?: boolean;
  talkOpen?: number; // 0..1 lip-sync phase
  showShadow?: boolean;
  className?: string;
  idPrefix?: string;
  viewBox?: string;
}

export const INK = "#241918";

/** Helper to produce explicit SVG-space pivot styles so CSS transforms never drift */
export function pivot(x: number, y: number): React.CSSProperties {
  return {
    transformOrigin: `${x}px ${y}px`,
    transformBox: "view-box" as const,
  };
}
