import React, { useState } from "react";
import { Check, Copy, Download, Shuffle } from "lucide-react";
import {
  STUDIO_LIBRARY,
  applyRemixRecipe,
  exportSceneConfigJson,
  importSceneConfigJson,
  listRemixRecipes,
  randomizeRemix,
} from "../library";
import { type StudioState } from "../logic/studioState";
import { ChoiceButton, ControlRow, SegmentedGroup } from "./DockPrimitives";

interface RemixLibraryPanelProps {
  studioState: StudioState;
  onApplyState: (next: StudioState) => void;
}

function downloadJsonFile(fileName: string, content: string): void {
  const blob = new Blob([content], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Compact cross-scene JSON Asset & Remix Library panel.
 * Lets users apply curated recipes, generate a random remix, copy/download
 * the active scene config JSON or full studioLibrary.json, or paste JSON back in.
 */
export const RemixLibraryPanel: React.FC<RemixLibraryPanelProps> = ({
  studioState,
  onApplyState,
}) => {
  const recipes = listRemixRecipes();
  const [activeRecipeId, setActiveRecipeId] = useState<string | null>(null);
  const [copied, setCopied] = useState<"scene" | "library" | null>(null);
  const [jsonOpen, setJsonOpen] = useState(false);
  const [jsonDraft, setJsonDraft] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleCopy = async (kind: "scene" | "library") => {
    const text =
      kind === "scene"
        ? exportSceneConfigJson(studioState)
        : JSON.stringify(STUDIO_LIBRARY, null, 2);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(kind);
      window.setTimeout(() => setCopied(null), 1600);
    } catch {
      setJsonOpen(true);
      setJsonDraft(text);
    }
  };

  const handleOpenImport = () => {
    if (!jsonOpen) {
      setJsonDraft(exportSceneConfigJson(studioState));
      setError(null);
    }
    setJsonOpen((prev) => !prev);
  };

  const handleApplyJson = () => {
    const res = importSceneConfigJson(studioState, jsonDraft);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setError(null);
    setActiveRecipeId(null);
    onApplyState(res.state);
  };

  return (
    <div className="flex flex-col gap-2" data-testid="remix-library-panel">
      <ControlRow label="Recipes">
        <SegmentedGroup>
          {recipes.map((recipe) => (
            <ChoiceButton
              key={recipe.id}
              active={activeRecipeId === recipe.id}
              onClick={() => {
                setActiveRecipeId(recipe.id);
                setError(null);
                onApplyState(applyRemixRecipe(studioState, recipe.id));
              }}
              label={recipe.label}
              testId={`recipe-${recipe.id}`}
            />
          ))}
        </SegmentedGroup>

        <button
          type="button"
          onClick={() => {
            setActiveRecipeId(null);
            setError(null);
            onApplyState(randomizeRemix(studioState));
          }}
          data-testid="btn-surprise-remix"
          className="h-8 inline-flex items-center gap-1.5 rounded-md border border-[#F5B942]/35 bg-[#F5B942]/14 px-3 text-xs font-semibold text-[#FFE7A3] transition-colors hover:bg-[#F5B942]/24 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B942]"
        >
          <Shuffle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Surprise Remix</span>
        </button>
      </ControlRow>

      <ControlRow label="JSON" bordered>
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => handleCopy("scene")}
            data-testid="btn-copy-scene-json"
            className="h-8 inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-white/[0.04] px-2.5 text-xs font-medium text-[#D5DDF0] transition-colors hover:bg-white/[0.09] hover:text-white whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B942]"
          >
            {copied === "scene" ? (
              <Check className="h-3.5 w-3.5 text-[#7CEB9D]" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{copied === "scene" ? "Copied" : "Copy Scene"}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              downloadJsonFile(
                `remix-${studioState.activeView}.json`,
                exportSceneConfigJson(studioState)
              )
            }
            data-testid="btn-download-scene-json"
            className="h-8 inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-white/[0.04] px-2.5 text-xs font-medium text-[#D5DDF0] transition-colors hover:bg-white/[0.09] hover:text-white whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B942]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Scene JSON</span>
          </button>

          <button
            type="button"
            onClick={() =>
              downloadJsonFile(
                "studioLibrary.json",
                JSON.stringify(STUDIO_LIBRARY, null, 2)
              )
            }
            data-testid="btn-download-library-json"
            className="h-8 inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-white/[0.04] px-2.5 text-xs font-medium text-[#D5DDF0] transition-colors hover:bg-white/[0.09] hover:text-white whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B942]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Full Library</span>
          </button>

          <button
            type="button"
            onClick={handleOpenImport}
            aria-expanded={jsonOpen}
            data-testid="btn-toggle-json-editor"
            className={`h-8 inline-flex items-center rounded-md border px-2.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B942] ${
              jsonOpen
                ? "border-[#F5B942]/40 bg-[#222A40] text-[#FFF8E6]"
                : "border-white/[0.08] bg-white/[0.04] text-[#D5DDF0] hover:bg-white/[0.09] hover:text-white"
            }`}
          >
            {jsonOpen ? "Hide JSON" : "Paste / Edit JSON"}
          </button>
        </div>

        <span className="hidden lg:inline text-xs text-[#7F8CA8] tabular-nums">
          {STUDIO_LIBRARY.characters.length} chars · {STUDIO_LIBRARY.motions.length} motions ·{" "}
          {STUDIO_LIBRARY.combat.length} combat · {STUDIO_LIBRARY.weapons.length} weapons ·{" "}
          {STUDIO_LIBRARY.objects.length} props
        </span>
      </ControlRow>

      {jsonOpen && (
        <div className="flex flex-col gap-2 border-t border-white/[0.06] pt-2">
          <textarea
            value={jsonDraft}
            onChange={(e) => {
              setJsonDraft(e.target.value);
              if (error) setError(null);
            }}
            rows={4}
            spellCheck={false}
            aria-label="Scene remix JSON"
            data-testid="remix-json-textarea"
            className="w-full rounded-md border border-white/[0.1] bg-[#0A0D16] p-2.5 font-mono text-[11px] leading-relaxed text-[#E3E9F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B942]"
          />
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs text-[#FF8C7A]" role="alert">
              {error ?? ""}
            </span>
            <button
              type="button"
              onClick={handleApplyJson}
              data-testid="btn-apply-json"
              className="h-8 rounded-md bg-[#F5B942] px-3 text-xs font-bold text-[#141724] transition-colors hover:bg-[#FFC95E] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Apply JSON
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
