"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import type { Palette } from "@/lib/mock-types";

export const EASE = [0.4, 0, 0.2, 1] as const;

/* Per-product gradient palettes (SPEC §2): panel = media background, tile = smaller how-it-works tiles. */
export const PALETTES: Record<
  Palette,
  { panel: string; tile: string; bars: "vertical" | "horizontal"; barColor: string; accent: string; soft: string; ink: string }
> = {
  // sky → cobalt with cyan light stripes (like the scheduling panels)
  companion: {
    panel:
      "radial-gradient(120% 60% at 15% 0%,#cfe6ff 0%,transparent 60%),linear-gradient(180deg,#6aaef7 0%,#9fd0ff 30%,#c9eef6 50%,#7fd6e6 64%,#3f86d9 82%,#0e396a 100%)",
    tile: "linear-gradient(180deg,#b7d8ff 0%,#8fc3ff 35%,#a9e4ee 62%,#5f9fe6 85%,#1e5ea7 100%)",
    bars: "horizontal",
    barColor: "rgba(165,240,240,.55)",
    accent: "#6BB1FF",
    soft: "#edf5ff",
    ink: "#1e5ea7",
  },
  // periwinkle → lavender → pink (Sentrivax reference panel)
  sentrivax: {
    panel:
      "radial-gradient(90% 55% at 15% 0%,#9eb4ee 0%,transparent 58%),linear-gradient(180deg,#507CCC 0%,#8AA3E6 26%,#B5B4F0 52%,#D6B4E8 76%,#E2ADD9 100%)",
    tile: "linear-gradient(180deg,#7f97e4 0%,#b5b4f0 42%,#d6b4e8 74%,#e2add9 100%)",
    bars: "vertical",
    barColor: "rgba(255,255,255,.55)",
    accent: "#B89FFA",
    soft: "#eae3fa",
    ink: "#4d3589",
  },
  // mint → seafoam → blue (like the payments panels)
  shoreline: {
    panel:
      "radial-gradient(90% 55% at 10% 10%,#f2fbe6 0%,transparent 60%),linear-gradient(180deg,#e6f7ef 0%,#baf0ec 34%,#7fc6f2 66%,#3a7fd0 86%,#1e5ea7 100%)",
    tile: "linear-gradient(180deg,#d9f6ee 0%,#a9ece6 40%,#79bff0 75%,#2f6fc4 100%)",
    bars: "vertical",
    barColor: "rgba(255,255,255,.6)",
    accent: "#5DDFD7",
    soft: "#baf0ec",
    ink: "#0f5f5a",
  },
};

const PaletteCtx = createContext<Palette>("companion");
export const usePalette = () => PALETTES[useContext(PaletteCtx)];

/* Card scales 0.96→1 and fades; inner rows stagger 80ms (SPEC §3). */
export const CARD: Variants = {
  hidden: { opacity: 0, scale: 0.96, y: 12 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE, staggerChildren: 0.08, delayChildren: 0.1 },
  },
  exit: { opacity: 0, scale: 0.98, transition: { duration: 0.25, ease: EASE } },
};

export const ITEM: Variants = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } },
};

/* Pulsing "equalizer" light bars either side of the card. */
function LightBars({ kind, color }: { kind: "vertical" | "horizontal"; color: string }) {
  const side = (flip: boolean) =>
    kind === "vertical" ? (
      <div className={`flex h-[38%] items-center gap-[7%] ${flip ? "flex-row-reverse" : ""}`} style={{ width: "22%" }}>
        {Array.from({ length: 9 }, (_, i) => (
          <span
            key={i}
            className="w-[3px] flex-none rounded-full"
            style={{
              background: color,
              height: `${55 + ((i * 29) % 45)}%`,
              animation: `shimmer ${2.4 + (i % 4) * 0.5}s ease-in-out ${(i % 5) * 0.2}s infinite`,
            }}
          />
        ))}
      </div>
    ) : (
      <div className={`flex w-[24%] flex-col gap-[5px] ${flip ? "items-end" : "items-start"}`}>
        {Array.from({ length: 12 }, (_, i) => (
          <span
            key={i}
            className="h-[3px] rounded-full"
            style={{
              background: color,
              width: `${60 + ((i * 23) % 40)}%`,
              animation: `shimmer-x ${2.6 + (i % 4) * 0.45}s ease-in-out ${(i % 6) * 0.18}s infinite`,
            }}
          />
        ))}
      </div>
    );
  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-between" aria-hidden="true">
      {side(false)}
      {side(true)}
    </div>
  );
}

function useWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [w, setW] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return { ref, w };
}

/**
 * Gradient media panel with a floating mock UI.
 * - `mockKey` changes → the card crossfades (AnimatePresence).
 * - `play="view"` → the card animates in when scrolled into view instead of on mount.
 * - `base` → the width the mock is designed for; smaller stages scale it down.
 */
export function Stage({
  palette,
  mockKey,
  children,
  play = "mount",
  variant = "panel",
  base = 440,
  className = "",
}: {
  palette: Palette;
  mockKey: string;
  children: ReactNode;
  play?: "mount" | "view";
  variant?: "panel" | "tile";
  base?: number;
  className?: string;
}) {
  const p = PALETTES[palette];
  const { ref, w } = useWidth<HTMLDivElement>();
  const scale = w ? Math.min(1, w / base) : 1;

  return (
    <PaletteCtx.Provider value={palette}>
      <div
        ref={ref}
        className={`relative isolate flex items-center justify-center overflow-hidden ${className}`}
        style={{ background: variant === "panel" ? p.panel : p.tile }}
      >
        <div className="pointer-events-none absolute -left-[15%] -top-[20%] h-[55%] w-[60%] rounded-full bg-white/35 blur-3xl" />
        <LightBars kind={p.bars} color={p.barColor} />
        <div className="relative z-10" style={{ transform: `scale(${scale})` }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={mockKey}
              variants={CARD}
              initial="hidden"
              exit="exit"
              {...(play === "view"
                ? { whileInView: "show", viewport: { once: true, amount: 0.4 } }
                : { animate: "show" })}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </PaletteCtx.Provider>
  );
}
