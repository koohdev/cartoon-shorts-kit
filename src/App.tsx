import React, { useRef, useState } from "react";
import { Download, Eye, Pause, Play } from "lucide-react";
import { DrDoomScene, type DoomMaskMode } from "./characters/doom/DrDoomScene";
import { downloadSvgAsPng, downloadSvgElement } from "./lib/exportCharacter";

type StudioTab = "doom" | "compare";

export default function App() {
  const [studioTab, setStudioTab] = useState<StudioTab>("doom");

  // Dr. Doom flagship scene controls
  const [maskMode, setMaskMode] = useState<DoomMaskMode>("split");
  const [showBrokenOverlay, setShowBrokenOverlay] = useState(true);
  const [doomAnimate, setDoomAnimate] = useState(true);
  const [glowIntensity, setGlowIntensity] = useState(1);
  const [splitPercent, setSplitPercent] = useState(50);
  const doomStageRef = useRef<HTMLDivElement | null>(null);

  const handlePrimaryExportPng = () => {
    const svg = doomStageRef.current?.querySelector("svg");
    if (!svg) return;
    void downloadSvgAsPng(svg, `dr_doom_doomstadt_${maskMode}`, false);
  };

  const handleExportSvg = () => {
    const svg = doomStageRef.current?.querySelector("svg");
    if (!svg) return;
    downloadSvgElement(svg, `dr_doom_doomstadt_${maskMode}`);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#0D0E16] font-sans text-[#EDEFF5]">
      {/* Clean 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between gap-8 border-b border-white/[0.08] bg-[#0D0E16]/90 px-5 py-3.5 backdrop-blur-md lg:px-8">
        <button
          onClick={() => setStudioTab("doom")}
          className="font-display text-lg font-extrabold tracking-tight text-[#F6F4EC] whitespace-nowrap shrink-0 cursor-pointer"
        >
          Doomstadt Studio
        </button>

        <nav className="flex items-center gap-6 text-sm font-medium">
          {(
            [
              { id: "doom", label: "Dr. Doom" },
              { id: "compare", label: "Compare" },
            ] as { id: StudioTab; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setStudioTab(tab.id)}
              className={`border-b-2 py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                studioTab === tab.id
                  ? "border-[#F5B942] text-[#F6F4EC]"
                  : "border-transparent text-[#8F96AB] hover:text-[#EDEFF5]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        <button
          onClick={handlePrimaryExportPng}
          className="flex items-center gap-2 rounded-lg bg-[#F5B942] px-4 py-2 text-xs font-bold text-[#141016] transition hover:bg-[#FFD06A] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="h-3.5 w-3.5" />
          Export PNG
        </button>
      </header>

      {/* ==================== TAB 1: DR. DOOM HERO SCENE ==================== */}
      {studioTab === "doom" && (
        <main className="mx-auto flex w-full max-w-[1160px] flex-1 flex-col justify-center gap-3 px-4 py-4 lg:px-6">
          <div
            ref={doomStageRef}
            className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/[0.1] bg-[#120E36] shadow-[0_28px_72px_rgba(0,0,0,0.6)]"
          >
            <DrDoomScene
              maskMode={maskMode}
              showBrokenOverlay={showBrokenOverlay}
              animate={doomAnimate}
              glowIntensity={glowIntensity}
              idPrefix="hero-doom"
              className="h-full w-full"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-[#151722] px-5 py-3.5">
            {/* Mask Mode Selector */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1 rounded-lg bg-[#0D0E16] p-1">
                {(
                  [
                    { id: "split", label: "Split Mask" },
                    { id: "masked", label: "Full Mask" },
                    { id: "unmasked", label: "Unmasked" },
                  ] as { id: DoomMaskMode; label: string }[]
                ).map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setMaskMode(m.id)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition whitespace-nowrap shrink-0 cursor-pointer ${
                      maskMode === m.id
                        ? "bg-[#F5B942] text-[#141016]"
                        : "text-[#9AA1B5] hover:text-white"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setShowBrokenOverlay((v) => !v)}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition whitespace-nowrap shrink-0 cursor-pointer ${
                  showBrokenOverlay
                    ? "bg-white/[0.14] text-white"
                    : "bg-white/[0.04] text-[#9AA1B5] hover:bg-white/[0.08]"
                }`}
              >
                <Eye className="h-3.5 w-3.5" />
                Title Overlay
              </button>

              <button
                onClick={() => setDoomAnimate((v) => !v)}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition whitespace-nowrap shrink-0 cursor-pointer ${
                  doomAnimate
                    ? "bg-white/[0.14] text-white"
                    : "bg-white/[0.04] text-[#9AA1B5] hover:bg-white/[0.08]"
                }`}
              >
                {doomAnimate ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {doomAnimate ? "Live Motion" : "Still"}
              </button>
            </div>

            {/* Eye Glow Slider & Export SVG */}
            <div className="flex flex-wrap items-center gap-4">
              <label className="flex items-center gap-2.5 text-xs text-[#B5BAC9]">
                <span className="whitespace-nowrap">Eye Glow</span>
                <input
                  type="range"
                  min={0.6}
                  max={1.4}
                  step={0.05}
                  value={glowIntensity}
                  onChange={(e) => setGlowIntensity(parseFloat(e.target.value))}
                  className="w-24 accent-[#46FF6E]"
                />
              </label>

              <button
                onClick={handleExportSvg}
                className="flex items-center gap-1.5 rounded-lg bg-white/[0.08] px-3.5 py-2 text-xs font-bold text-[#F6F4EC] transition hover:bg-white/[0.14] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                Save SVG
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-[#8F96AB]">
            <span>Doctor Doom · Split Steel Mask &amp; Burning Doomstadt Gatehouse</span>
            <span>Interactive vector artwork · Scalable to any resolution</span>
          </div>
        </main>
      )}

      {/* ==================== TAB 2: SIDE-BY-SIDE COMPARE SLIDER ==================== */}
      {studioTab === "compare" && (
        <main className="mx-auto flex w-full max-w-[1160px] flex-1 flex-col justify-center gap-3 px-4 py-4 lg:px-6">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/[0.1] bg-[#120E36] shadow-[0_28px_72px_rgba(0,0,0,0.6)]">
            {/* Base layer: live vector Dr. Doom */}
            <div ref={doomStageRef} className="absolute inset-0">
              <DrDoomScene
                maskMode={maskMode}
                showBrokenOverlay={showBrokenOverlay}
                animate={false}
                glowIntensity={glowIntensity}
                idPrefix="cmp-doom"
                className="h-full w-full"
              />
            </div>

            {/* Clipped overlay: original reference PNG */}
            <div
              className="pointer-events-none absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
            >
              <img
                src="/assets/aistudio/image_054b53cf.png"
                alt="Original reference artwork"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Divider line */}
            <div
              className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-[#F5B942] shadow-[0_0_12px_rgba(245,185,66,0.9)]"
              style={{ left: `${splitPercent}%` }}
            />

            {/* Corner labels */}
            <div className="pointer-events-none absolute left-4 top-4 z-10 rounded bg-[#0D0E16]/80 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
              Reference Image
            </div>
            <div className="pointer-events-none absolute right-4 top-4 z-10 rounded bg-[#0D0E16]/80 px-2.5 py-1 text-xs font-semibold text-[#F5B942] backdrop-blur">
              Live Vector
            </div>

            {/* Invisible full-width interactive slider */}
            <input
              type="range"
              min={0}
              max={100}
              value={splitPercent}
              onChange={(e) => setSplitPercent(Number(e.target.value))}
              aria-label="Comparison divider position"
              className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-[#151722] px-5 py-3 text-xs text-[#B5BAC9]">
            <span>Drag horizontally across the canvas to compare the original reference with our live vector render.</span>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSplitPercent(50)}
                className="rounded-md bg-white/[0.08] px-3 py-1.5 font-semibold text-white hover:bg-white/[0.14] cursor-pointer"
              >
                Reset Split
              </button>
              <span className="font-mono tabular-nums text-[#F5B942]">{splitPercent}%</span>
            </div>
          </div>
        </main>
      )}
    </div>
  );
}
