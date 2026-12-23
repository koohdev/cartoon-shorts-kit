import React from "react";
import { Download, Flame } from "lucide-react";
import { type StudioViewId } from "../logic/studioState";

interface TopBarProps {
  activeView: StudioViewId;
  exporting: boolean;
  onSelectView: (view: StudioViewId) => void;
  onExportPng: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeView,
  exporting,
  onSelectView,
  onExportPng,
}) => {
  return (
    <header className="relative z-30 shrink-0 border-b border-white/[0.08] bg-[#101423]/92 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-2 sm:gap-8 px-3 sm:px-6">
        {/* Zone 1: Brand Wordmark */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F5B942]/15 text-[#F5B942] border border-[#F5B942]/30">
            <Flame className="h-4 w-4" aria-hidden="true" />
          </div>
          <span className="hidden sm:inline font-display text-base font-bold tracking-tight text-[#F6F2E9] whitespace-nowrap">
            Doomstyle Studio
          </span>
        </div>

        {/* Zone 2: Clean View Navigation (Cosmic Sea | End of Time | Winter Camp | Doomstadt) */}
        <nav
          aria-label="Scene selection"
          className="flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar"
        >
          <button
            type="button"
            onClick={() => onSelectView("sea")}
            aria-current={activeView === "sea" ? "page" : undefined}
            data-testid="nav-view-sea"
            className={`min-h-[40px] px-2.5 sm:px-3.5 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B942] ${
              activeView === "sea"
                ? "bg-white/[0.11] text-[#FFF6DC] border border-[#F5B942]/45"
                : "text-[#A7B2CC] hover:text-white hover:bg-white/[0.05] border border-transparent"
            }`}
          >
            Earth Ocean
          </button>

          <button
            type="button"
            onClick={() => onSelectView("citadel")}
            aria-current={activeView === "citadel" ? "page" : undefined}
            data-testid="nav-view-citadel"
            className={`min-h-[40px] px-2.5 sm:px-3.5 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B942] ${
              activeView === "citadel"
                ? "bg-white/[0.11] text-[#FFF6DC] border border-[#F5B942]/45"
                : "text-[#A7B2CC] hover:text-white hover:bg-white/[0.05] border border-transparent"
            }`}
          >
            End of Time
          </button>

          <button
            type="button"
            onClick={() => onSelectView("camp")}
            aria-current={activeView === "camp" ? "page" : undefined}
            data-testid="nav-view-camp"
            className={`min-h-[40px] px-2.5 sm:px-3.5 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B942] ${
              activeView === "camp"
                ? "bg-white/[0.11] text-[#FFF6DC] border border-[#F5B942]/45"
                : "text-[#A7B2CC] hover:text-white hover:bg-white/[0.05] border border-transparent"
            }`}
          >
            Winter Camp
          </button>

          <button
            type="button"
            onClick={() => onSelectView("doomstadt")}
            aria-current={activeView === "doomstadt" ? "page" : undefined}
            data-testid="nav-view-doomstadt"
            className={`min-h-[40px] px-2.5 sm:px-3.5 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B942] ${
              activeView === "doomstadt"
                ? "bg-white/[0.11] text-[#FFF6DC] border border-[#F5B942]/45"
                : "text-[#A7B2CC] hover:text-white hover:bg-white/[0.05] border border-transparent"
            }`}
          >
            Doomstadt
          </button>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onExportPng}
            disabled={exporting}
            data-testid="btn-export-png"
            className="min-h-[40px] inline-flex items-center gap-1.5 sm:gap-2 rounded-lg bg-[#F5B942] px-2.5 sm:px-4 py-2 text-xs sm:text-sm font-bold text-[#141724] transition-colors hover:bg-[#FFC95E] disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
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
