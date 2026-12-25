import React, { useMemo, useState } from "react";
import { Check, Copy, Download, Eye, Search } from "lucide-react";
import {
  sotrPropRegistry,
  type SotrItemCategory,
  type SotrPreviewBg,
  type SotrShotTag,
} from "../library/sotrPropRegistry";
import { SotrPropArtwork } from "./SotrPropArtwork";

const PREVIEW_BG_STYLE: Record<SotrPreviewBg, string> = {
  forest: "linear-gradient(160deg, #172B22 0%, #0E1814 100%)",
  sky: "linear-gradient(180deg, #2564A8 0%, #4895D4 58%, #1C2E3F 100%)",
  earth: "linear-gradient(180deg, #2A211B 0%, #161314 100%)",
  kitchen: "linear-gradient(160deg, #2B221D 0%, #141215 100%)",
  rain: "linear-gradient(180deg, #1D3145 0%, #0D1620 100%)",
  district: "linear-gradient(180deg, #4E5661 0%, #313740 58%, #1C2026 100%)",
  capitol: "linear-gradient(160deg, #472518 0%, #24100C 58%, #0E0606 100%)",
};

interface SotrPropLibraryViewProps {
  onJumpToShot: (shot: SotrShotTag) => void;
  silhouetteMode: boolean;
}

export const SotrPropLibraryView: React.FC<SotrPropLibraryViewProps> = ({
  onJumpToShot,
  silhouetteMode,
}) => {
  const [shotFilter, setShotFilter] = useState<SotrShotTag | "all">("all");
  const [categoryFilter, setCategoryFilter] = useState<SotrItemCategory | "all">("all");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string>("sotr_golden_squirrel_mutt");
  const [copiedJson, setCopiedJson] = useState(false);

  const items = useMemo(
    () =>
      sotrPropRegistry.filter({
        shot: shotFilter,
        category: categoryFilter,
        query,
      }),
    [shotFilter, categoryFilter, query]
  );

  const selected = useMemo(
    () => sotrPropRegistry.getById(selectedId) ?? items[0] ?? sotrPropRegistry.getAll()[0],
    [selectedId, items]
  );

  const handleCopyLibrary = async () => {
    try {
      await navigator.clipboard.writeText(sotrPropRegistry.toJson(true));
      setCopiedJson(true);
      window.setTimeout(() => setCopiedJson(false), 1600);
    } catch {
      // clipboard unavailable
    }
  };

  const handleDownloadLibrary = () => {
    const blob = new Blob([sotrPropRegistry.toJson(true)], {
      type: "application/json;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sotrLibrary.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="flex h-full w-full flex-col lg:flex-row gap-4 p-4 overflow-hidden bg-[#0D101B]"
      data-testid="sotr-library-view"
    >
      {/* Left: Searchable Prop Grid */}
      <div className="flex flex-1 min-h-0 flex-col rounded-2xl border border-white/[0.08] bg-[#121626] overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] p-3">
          <div className="relative flex-1 min-w-[160px] max-w-[260px]">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#7B88A6]" aria-hidden="true" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search props, mutts, tags..."
              aria-label="Search prop library"
              data-testid="sotr-lib-search"
              className="h-8 w-full rounded-lg border border-white/[0.1] bg-[#0B0E18] pl-8 pr-3 text-xs text-[#EEF1F8] placeholder:text-[#6B7794] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B942]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1">
            {(["all", "shot1", "shot2", "shot3", "shot4", "shot5", "shot6", "shot7", "shot8", "shot9", "shot10", "shot11", "shot12", "shot13", "shot14", "shot15", "shot16", "shot17", "shot18", "shot19", "shot20", "shot21", "shot22", "shot23", "shot24", "shot25", "shot26", "shot27", "shot28", "shot29", "shot30", "shot31", "shot32", "shot33", "shot34", "shot35", "shot36", "shot37", "shot38", "shot39", "shot40", "shot55", "shot56", "shot57", "shot58", "shot59", "shot60", "shot61", "shot62", "shot63", "shot64", "shot65", "shot66", "shot67", "shot68", "shot69", "shot70", "shot71", "shot72", "shot73", "shot74", "shot75", "shot76", "shot77", "shot78", "shot79", "shot80", "shot81", "shot82", "shot90"] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setShotFilter(s)}
                aria-pressed={shotFilter === s}
                data-testid={`sotr-lib-shot-${s}`}
                className={`h-7 rounded-md px-2.5 text-[11px] font-semibold cursor-pointer transition-colors ${
                  shotFilter === s
                    ? "bg-[#F5B942] text-[#141724]"
                    : "bg-white/[0.05] text-[#9BA8C4] hover:bg-white/[0.1] hover:text-white"
                }`}
              >
                {s === "all" ? "All" : s.toUpperCase()}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value as SotrItemCategory | "all")}
              aria-label="Filter by category"
              className="h-7 rounded-md border border-white/[0.1] bg-[#0B0E18] px-2 text-[11px] text-[#DCE3F2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B942]"
            >
              <option value="all">All Types</option>
              <option value="character">Characters</option>
              <option value="creature">Mutts & Creatures</option>
              <option value="npc">NPCs</option>
              <option value="weapon">Weapons</option>
              <option value="prop">Props</option>
              <option value="object">Objects</option>
              <option value="fx">VFX</option>
            </select>

            <button
              type="button"
              onClick={handleCopyLibrary}
              className="inline-flex h-7 items-center gap-1 rounded-md border border-white/[0.1] bg-white/[0.05] px-2 text-[11px] text-[#C8D2E8] hover:bg-white/[0.1] cursor-pointer"
            >
              {copiedJson ? <Check className="h-3 w-3 text-[#7CEB9D]" /> : <Copy className="h-3 w-3" />}
              <span>{copiedJson ? "Copied" : "JSON"}</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadLibrary}
              aria-label="Download sotrLibrary.json"
              className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/[0.1] bg-white/[0.05] text-[#C8D2E8] hover:bg-white/[0.1] cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-3 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 content-start">
          {items.map((item) => {
            const active = selected?.id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                data-testid={`sotr-lib-item-${item.id}`}
                aria-pressed={active}
                className={`group flex flex-col overflow-hidden rounded-xl border text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B942] ${
                  active
                    ? "border-[#F5B942] bg-[#1C2238] shadow-[0_0_0_1px_rgba(245,185,66,0.35)]"
                    : "border-white/[0.08] bg-[#0E1220] hover:border-white/[0.22]"
                }`}
              >
                <div
                  className="relative aspect-[4/3] w-full overflow-hidden"
                  style={{ background: PREVIEW_BG_STYLE[item.previewBg] }}
                >
                  <svg viewBox="0 0 240 180" className="h-full w-full">
                    <SotrPropArtwork itemId={item.id} idPrefix={`card-${item.id}`} />
                  </svg>
                </div>
                <div className="p-2">
                  <div className="truncate text-[11px] font-semibold text-[#F2EEE4]">
                    {item.label}
                  </div>
                  <div className="mt-0.5 flex items-center justify-between text-[10px] text-[#7F8DAA]">
                    <span className="capitalize">{item.category}</span>
                    <span>{item.shots.map((s) => s.replace("shot", "S")).join(" · ")}</span>
                  </div>
                </div>
              </button>
            );
          })}
          {items.length === 0 && (
            <div className="col-span-full py-10 text-center text-xs text-[#7E8BA8]">
              No matching assets in sotrLibrary.json.
            </div>
          )}
        </div>
      </div>

      {/* Right: Dedicated Isolated Preview Inspector */}
      {selected && (
        <aside
          className="flex w-full lg:w-[360px] shrink-0 flex-col rounded-2xl border border-white/[0.09] bg-[#121626] overflow-hidden"
          data-testid="sotr-lib-inspector"
        >
          <div
            className="relative aspect-[4/3] w-full border-b border-white/[0.08] flex items-center justify-center"
            style={{ background: PREVIEW_BG_STYLE[selected.previewBg] }}
          >
            <svg viewBox="0 0 240 180" className="h-full w-full" role="img" aria-label={`Preview of ${selected.label}`}>
              {silhouetteMode ? (
                <g style={{ filter: "brightness(0.15) drop-shadow(0 0 4px #FFE08A)" }}>
                  <SotrPropArtwork itemId={selected.id} idPrefix={`insp-${selected.id}`} tick={2} />
                </g>
              ) : (
                <SotrPropArtwork itemId={selected.id} idPrefix={`insp-${selected.id}`} tick={2} />
              )}
            </svg>
            <span className="absolute left-3 top-3 rounded-md bg-black/50 px-2 py-0.5 font-mono text-[10px] text-[#F5D37A]">
              {selected.id}
            </span>
          </div>

          <div className="flex flex-1 flex-col gap-3 p-4 overflow-y-auto">
            <div>
              <h2 className="font-display text-base font-bold text-[#FAF5E8]">{selected.label}</h2>
              <p className="mt-1 text-xs leading-relaxed text-[#AEB9D1]">{selected.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div className="rounded-lg border border-white/[0.07] bg-white/[0.03] px-2.5 py-2">
                <div className="text-[#7885A3]">Category</div>
                <div className="font-semibold capitalize text-[#EEF1F8]">{selected.category}</div>
              </div>
              <div className="rounded-lg border border-white/[0.07] bg-white/[0.03] px-2.5 py-2">
                <div className="text-[#7885A3]">Layer</div>
                <div className="font-semibold capitalize text-[#EEF1F8]">{selected.layer}</div>
              </div>
            </div>

            {selected.reusedFrom && (
              <div className="rounded-lg border border-[#F5B942]/30 bg-[#F5B942]/10 px-3 py-2 text-[11px] text-[#FFE8A6]">
                <span className="font-semibold">Reused / Linked:</span> {selected.reusedFrom}
              </div>
            )}

            <div className="flex flex-wrap gap-1">
              {selected.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-md bg-white/[0.06] px-2 py-0.5 text-[10px] font-medium text-[#B8C4DC]"
                >
                  #{t}
                </span>
              ))}
            </div>

            <div className="mt-auto flex flex-wrap gap-2 pt-2 border-t border-white/[0.07]">
              {selected.shots.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => onJumpToShot(s)}
                  className="inline-flex h-8 flex-1 min-w-[90px] items-center justify-center gap-1.5 rounded-lg bg-[#F5B942] px-3 text-xs font-bold text-[#141724] hover:bg-[#FFC95E] cursor-pointer"
                >
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open {s.replace("shot", "Shot ")}</span>
                </button>
              ))}
            </div>
          </div>
        </aside>
      )}
    </div>
  );
};
