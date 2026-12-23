import React from "react";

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
    className={`min-h-[38px] inline-flex items-center gap-1.5 rounded-lg px-2 sm:px-3 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B942] ${
      active
        ? "bg-white/[0.1] text-[#FFF6DC]"
        : "text-[#9AA6C4] hover:bg-white/[0.05] hover:text-white"
    }`}
  >
    <span className="hidden sm:inline-flex">{icon}</span>
    <span>{label}</span>
  </button>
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
    className={`min-h-[38px] rounded-lg px-3.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B942] ${
      active
        ? "bg-[#F5B942] text-[#141724]"
        : "bg-white/[0.05] text-[#CFD7EA] border border-white/[0.08] hover:bg-white/[0.1] hover:text-white"
    }`}
  >
    {label}
  </button>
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
  <label htmlFor={id} className="flex items-center gap-2.5 text-xs text-[#CBD3E6]">
    <span className="whitespace-nowrap font-medium">{label}</span>
    <input
      id={id}
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(parseFloat(e.target.value))}
      className="camp-slider w-24 sm:w-28"
    />
    <span className="w-9 text-right font-mono text-[11px] tabular-nums text-[#F5B942]">
      {display}
    </span>
  </label>
);
