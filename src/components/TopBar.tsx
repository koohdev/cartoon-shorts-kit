import React from "react";
import { Download, Film } from "lucide-react";
import { type StudioViewId } from "../logic/studioState";

interface TopBarProps {
  activeView: StudioViewId;
  exporting: boolean;
  onSelectView: (view: StudioViewId) => void;
  onExportPng: () => void;
}

const VIEW_LINKS: Array<{ id: StudioViewId; label: string }> = [
  { id: "sea", label: "Earth Ocean" },
  { id: "citadel", label: "End of Time" },
  { id: "camp", label: "Winter Camp" },
  { id: "clock", label: "The Clock" },
  { id: "katniss", label: "Katniss POV" },
  { id: "doomstadt", label: "Doomstadt" },
];

export const TopBar: React.FC<TopBarProps> = ({
  activeView,
  exporting,
  onSelectView,
  onExportPng,
}) => {
  return (
    <header className="relative z-30 w-full shrink-0 border-b border-white/[0.08] bg-[#101421]/95 backdrop-blur-md">
      <div className="mx-auto flex h-13 max-w-[1440px] items-center justify-between gap-3 sm:gap-6 px-3 sm:px-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <span className="font-display text-sm sm:text-base font-bold tracking-tight text-[#F6F2E9] whitespace-nowrap shrink-0">
          Doomstyle Studio
        </span>

        {/* Zone 2: Clean Single-Line Scene Navigation */}
        <nav
          aria-label="Scene selection"
          className="flex min-w-0 items-center gap-1 sm:gap-5 overflow-x-auto no-scrollbar"
        >
          {VIEW_LINKS.map((item) => {
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectView(item.id)}
                aria-current={active ? "page" : undefined}
                data-testid={`nav-view-${item.id}`}
                className={`relative h-13 inline-flex items-center px-2 sm:px-1 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F5B942] ${
                  active
                    ? "text-[#FAF5E8] font-semibold"
                    : "text-[#94A1BE] hover:text-white"
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#F5B942]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: One-tap 50th Studio button + Export PNG */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onSelectView("haymitch")}
            data-testid="open-sotr-studio"
            className="min-h-[34px] inline-flex items-center gap-1.5 rounded-lg border border-[#F5B942]/45 bg-[#F5B942]/12 px-2.5 sm:px-3 text-xs font-semibold text-[#F8DF9B] transition-colors hover:bg-[#F5B942]/24 hover:text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B942]"
          >
            <Film className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">50th Studio</span>
            <span className="sm:hidden">50th</span>
          </button>

          <button
            type="button"
            onClick={onExportPng}
            disabled={exporting}
            data-testid="btn-export-png"
            className="min-h-[36px] inline-flex items-center gap-1.5 rounded-lg bg-[#F5B942] px-3 sm:px-4 text-xs font-bold text-[#141724] transition-colors hover:bg-[#FFC95E] disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">
              {exporting ? "Exporting..." : "Export PNG"}
            </span>
            <span className="sm:hidden">{exporting ? "..." : "PNG"}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
