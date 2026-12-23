import React from "react";
import { X } from "lucide-react";
import { CAMP_LANDMARKS, type CampLandmarkId } from "../logic/studioState";

interface LandmarkCardProps {
  landmarkId: CampLandmarkId;
  onClose: () => void;
}

export const LandmarkCard: React.FC<LandmarkCardProps> = ({ landmarkId, onClose }) => {
  const info = CAMP_LANDMARKS[landmarkId];

  return (
    <aside
      aria-label={`Details for ${info.title}`}
      data-testid="landmark-card"
      className="pointer-events-auto absolute bottom-3 left-1/2 z-30 w-[calc(100%-24px)] max-w-[440px] -translate-x-1/2 rounded-xl border border-white/[0.14] bg-[#141829]/95 p-4 shadow-[0_18px_46px_rgba(0,0,0,0.62)] backdrop-blur-md"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="text-xs font-medium text-[#A4B0C9]">{info.category}</div>
          <h2 className="mt-0.5 font-display text-base font-bold text-[#F7F3E9]">
            {info.title}
          </h2>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close landmark details"
          className="min-h-[38px] min-w-[38px] -mr-1 -mt-1 flex items-center justify-center rounded-lg text-[#A4B0C9] transition-colors hover:bg-white/[0.08] hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B942]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#D5DCEB]">
        {info.summary}
      </p>
    </aside>
  );
};
