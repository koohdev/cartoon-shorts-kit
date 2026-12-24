import React from "react";
import { Eye, EyeOff } from "lucide-react";

export interface TabButtonProps {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  testId?: string;
}

export const TabButton: React.FC<TabButtonProps> = ({
  active,
  onClick,
  icon,
  label,
  testId,
}) => (
  <button
    type="button"
    onClick={onClick}
    data-testid={testId}
    aria-selected={active}
    className={`relative h-11 inline-flex items-center gap-1.5 px-2.5 sm:px-3 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F5B942] ${
      active
        ? "text-[#FAF5E8]"
        : "text-[#8B97B4] hover:text-[#E2E8F5]"
    }`}
  >
    <span className={`hidden sm:inline-flex ${active ? "text-[#F5B942]" : "text-[#7A87A6]"}`}>
      {icon}
    </span>
    <span>{label}</span>
    {active && (
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-2 bottom-0 h-[2px] rounded-full bg-[#F5B942]"
      />
    )}
  </button>
);

export const SegmentedGroup: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = "" }) => (
  <div
    className={`inline-flex max-w-full items-center gap-0.5 overflow-x-auto no-scrollbar rounded-lg border border-white/[0.07] bg-[#0A0D16]/85 p-0.5 ${className}`}
  >
    {children}
  </div>
);

export interface ChoiceButtonProps {
  active: boolean;
  onClick: () => void;
  label: string;
  testId?: string;
}

export const ChoiceButton: React.FC<ChoiceButtonProps> = ({
  active,
  onClick,
  label,
  testId,
}) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={active}
    data-testid={testId}
    className={`min-h-[30px] sm:min-h-[32px] rounded-md px-2.5 sm:px-3 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B942] ${
      active
        ? "bg-[#222A40] text-[#FFF8E6] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] ring-1 ring-[#F5B942]/45"
        : "text-[#94A1BE] hover:bg-white/[0.05] hover:text-[#E8EDF8]"
    }`}
  >
    {label}
  </button>
);

export interface ToggleChipProps {
  active: boolean;
  onClick: () => void;
  label: string;
  testId?: string;
  showVisibilityIcon?: boolean;
}

export const ToggleChip: React.FC<ToggleChipProps> = ({
  active,
  onClick,
  label,
  testId,
  showVisibilityIcon = true,
}) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={active}
    data-testid={testId}
    className={`min-h-[30px] sm:min-h-[32px] inline-flex items-center gap-1.5 rounded-md border px-2.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B942] ${
      active
        ? "border-[#F5B942]/35 bg-white/[0.09] text-[#F7F3E9]"
        : "border-white/[0.07] bg-transparent text-[#8592AE] hover:bg-white/[0.04] hover:text-[#D7DFEF]"
    }`}
  >
    {showVisibilityIcon &&
      (active ? (
        <Eye className="h-3.5 w-3.5 text-[#F5B942] shrink-0" aria-hidden="true" />
      ) : (
        <EyeOff className="h-3.5 w-3.5 text-[#667391] shrink-0" aria-hidden="true" />
      ))}
    <span>{label}</span>
  </button>
);

export const ControlRow: React.FC<{
  label: string;
  children: React.ReactNode;
  bordered?: boolean;
}> = ({ label, children, bordered = false }) => (
  <div
    className={`flex items-center gap-2.5 min-w-0 ${
      bordered ? "border-t border-white/[0.06] pt-2" : ""
    }`}
  >
    <span className="w-16 sm:w-20 shrink-0 text-[11px] font-medium text-[#7F8CA8] whitespace-nowrap">
      {label}
    </span>
    <div className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-2">
      {children}
    </div>
  </div>
);

export interface SliderControlProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  onChange: (value: number) => void;
}

export const SliderControl: React.FC<SliderControlProps> = ({
  id,
  label,
  value,
  min,
  max,
  step,
  display,
  onChange,
}) => (
  <label
    htmlFor={id}
    className="inline-flex items-center gap-2 text-xs text-[#AEB9D1] shrink-0"
  >
    <span className="whitespace-nowrap font-medium">{label}</span>
    <input
      id={id}
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(parseFloat(e.target.value))}
      className="camp-slider w-20 sm:w-24"
    />
    <span className="w-9 text-right font-mono text-[11px] tabular-nums text-[#F5B942]">
      {display}
    </span>
  </label>
);
