"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Accent, Mock, Tone } from "@/lib/home";

export const EASE_OUT = [0, 0, 0.2, 1] as const;

/* ---------- product accent families (DESIGN_SPEC §1) ---------- */

export const ACCENTS: Record<
  Accent,
  { tile: string; chip: string; bar: string; hex: string; panel: string; glow: string }
> = {
  // Blue: cloud · rain · sky · lake · cobalt
  blue: {
    tile: "bg-sky",
    chip: "bg-lake text-white",
    bar: "bg-lake",
    hex: "#4890e3",
    panel: "linear-gradient(180deg,#4f97ee 0%,#8fc3ff 26%,#d6ebff 50%,#7db2ee 74%,#1e5ea7 100%)",
    glow: "#c1defe",
  },
  // Purple: periwinkle → lavender → pink, matching the Sentrivax reference panel
  violet: {
    tile: "bg-iris",
    chip: "bg-lilac text-plum",
    bar: "bg-lilac",
    hex: "#b89ffa",
    panel: "linear-gradient(180deg,#507CCC 0%,#8AA3E6 26%,#B5B4F0 52%,#D6B4E8 76%,#E2ADD9 100%)",
    glow: "#eae3fa",
  },
  // Teal: seafoam · jade
  teal: {
    tile: "bg-seafoam",
    chip: "bg-jade text-midnight",
    bar: "bg-jade",
    hex: "#5ddfd7",
    panel: "linear-gradient(180deg,#3477cf 0%,#93c9f6 30%,#c8f1ee 62%,#e3f7d2 100%)",
    glow: "#baf0ec",
  },
  // Green: new-leaf · honeydew · lime · olive · avocado
  lime: {
    tile: "bg-lime",
    chip: "bg-lime text-avocado",
    bar: "bg-[#b9d65a]",
    hex: "#dbee9f",
    panel: "linear-gradient(180deg,#bcdcff 0%,#eaf6ff 22%,#86dacf 50%,#d9ee9b 64%,#1f6878 84%,#0e396a 100%)",
    glow: "#dbee9f",
  },
};

/* badge tones (DESIGN_SPEC semantic badges) */
const TONES: Record<Tone, string> = {
  blue: "bg-[#d5e8fe] text-cobalt",
  violet: "bg-lavender text-plum",
  teal: "bg-seafoam text-[#0f5f5a]",
  amber: "bg-[#ffe67c] text-[#473700]",
  rose: "bg-[#fedfda] text-[#841f0e]",
  green: "bg-lime text-[#3f491b]",
  gray: "bg-[#071a310d] text-[#3d464e]",
};

const DOTS: Record<Tone, string> = {
  blue: "bg-lake",
  violet: "bg-lilac",
  teal: "bg-jade",
  amber: "bg-tangerine",
  rose: "bg-error",
  green: "bg-olive",
  gray: "bg-silver",
};

/* ---------- in-view hook ---------- */

export function useInView<T extends Element>(options?: IntersectionObserverInit, once = true) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        if (once) io.disconnect();
      } else if (!once) {
        setInView(false);
      }
    }, options ?? { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { ref, inView };
}

/* ---------- scroll reveal (fade + translate) ---------- */

export function Reveal({
  children,
  delay = 0,
  className = "",
  y = 24,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.7, ease: EASE_OUT, delay: delay / 1000 }}
    >
      {children}
    </motion.div>
  );
}

/* ---------- soft mesh gradient (hero / stories) ---------- */

/** Sentrivax wash: periwinkle at the top, lavender through the middle, pink at the bottom. */
export function SentrivaxBackdrop({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#507CCC_0%,#8AA3E6_26%,#B5B4F0_52%,#D6B4E8_76%,#E2ADD9_100%)]" />
      <div
        className="absolute -left-[12%] -top-[22%] h-[58%] w-[52%] rounded-full bg-[#8eaaea] opacity-70 blur-[100px]"
        style={{ animation: "drift-a 18s ease-in-out infinite" }}
      />
      <div
        className="absolute -right-[8%] top-[18%] h-[52%] w-[40%] rounded-full bg-[#c9b6f6] opacity-75 blur-[110px]"
        style={{ animation: "drift-b 22s ease-in-out infinite" }}
      />
      <div
        className="absolute -bottom-[22%] left-[8%] h-[48%] w-[62%] rounded-full bg-[#e7b4de] opacity-80 blur-[110px]"
        style={{ animation: "drift-c 20s ease-in-out infinite" }}
      />
    </div>
  );
}

export function GradientBackdrop({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <div className="absolute inset-0 bg-[linear-gradient(165deg,#2e5aa0_0%,#4a84d6_30%,#8b9cf0_55%,#d9a0e8_76%,#f8c49c_100%)]" />
      <div
        className="absolute -left-[15%] -top-[25%] h-[75%] w-[60%] rounded-full bg-[#22488a] opacity-70 blur-[100px]"
        style={{ animation: "drift-a 18s ease-in-out infinite" }}
      />
      <div
        className="absolute -right-[10%] top-[22%] h-[70%] w-[45%] rounded-full bg-[#e78ce6] opacity-55 blur-[110px]"
        style={{ animation: "drift-b 22s ease-in-out infinite" }}
      />
      <div
        className="absolute -bottom-[25%] left-[5%] h-[60%] w-[60%] rounded-full bg-[#ffb88a] opacity-70 blur-[110px]"
        style={{ animation: "drift-c 20s ease-in-out infinite" }}
      />
      <div
        className="absolute bottom-[5%] right-[20%] h-[35%] w-[30%] rounded-full bg-peach opacity-50 blur-[90px]"
        style={{ animation: "drift-a 26s ease-in-out infinite reverse" }}
      />
    </div>
  );
}

/* ---------- vertical "light-bar" stripes that shimmer ---------- */

export function LightBars({ count = 26, className = "" }: { count?: number; className?: string }) {
  return (
    <div
      className={`pointer-events-none absolute inset-x-0 top-1/2 flex h-[46%] -translate-y-1/2 items-center justify-between px-3 ${className}`}
      aria-hidden="true"
    >
      {Array.from({ length: count }, (_, i) => {
        const h = 45 + ((i * 37) % 55);
        return (
          <span
            key={i}
            className="w-[3px] rounded-full bg-white/60"
            style={{
              height: `${h}%`,
              animation: `shimmer ${2.6 + (i % 5) * 0.45}s ease-in-out ${(i % 7) * 0.18}s infinite`,
            }}
          />
        );
      })}
    </div>
  );
}

/* ---------- notch connector between cards / tiles ---------- */

export function Notch({ className = "" }: { className?: string }) {
  return <span aria-hidden="true" className={`pointer-events-none absolute z-20 rounded-full ${className}`} />;
}

/* ---------- gradient panel + floating mock UI card ---------- */

const cardVariants = {
  hidden: { opacity: 0, scale: 0.96, y: 14 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_OUT, staggerChildren: 0.08, delayChildren: 0.12 },
  },
  exit: { opacity: 0, scale: 0.98, y: -10, transition: { duration: 0.25, ease: EASE_OUT } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE_OUT } },
};

export function MockPanel({
  mock,
  accent,
  className = "",
  compact = false,
}: {
  mock: Mock;
  accent: Accent;
  className?: string;
  compact?: boolean;
}) {
  const a = ACCENTS[accent];
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${
        compact ? "rounded-3xl p-6" : "rounded-panel p-8 sm:p-14"
      } ${className}`}
      style={{ background: a.panel }}
    >
      <div className="pointer-events-none absolute -left-10 -top-16 h-56 w-56 rounded-full bg-white/40 blur-3xl" />
      <LightBars count={compact ? 18 : 26} />

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={mock.title + (mock.subtitle ?? "")}
          variants={cardVariants}
          initial="hidden"
          animate="show"
          exit="exit"
          className="relative z-10 w-full max-w-sm rounded-[28px] bg-white p-6 text-left shadow-float ring-[6px] ring-white/45"
        >
          <motion.div variants={itemVariants} className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              {mock.subtitle && (
                <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-medium ${TONES.gray}`}>
                  {mock.subtitle}
                </span>
              )}
              <p className="display mt-2 text-[24px] leading-tight text-ink">{mock.title}</p>
            </div>
            <span className={`mt-1 flex h-6 w-11 shrink-0 items-center justify-end rounded-full p-0.5 ${a.chip}`} aria-hidden="true">
              <span className="h-5 w-5 rounded-full bg-white shadow-xs" />
            </span>
          </motion.div>

          {mock.rows.length > 0 && (
            <ul className="mt-5 space-y-2.5">
              {mock.rows.map((r) => (
                <motion.li
                  key={r.label}
                  variants={itemVariants}
                  className="flex items-center gap-3 rounded-xl border border-ash px-3.5 py-3"
                >
                  <span className={`h-2 w-2 shrink-0 rounded-full ${DOTS[r.tone ?? "gray"]}`} />
                  <span className="flex-1 text-[13px] font-medium text-ink">{r.label}</span>
                  {r.value && (
                    <span className={`rounded-md px-2 py-0.5 text-xs font-medium ${TONES[r.tone ?? "gray"]}`}>
                      {r.value}
                    </span>
                  )}
                </motion.li>
              ))}
            </ul>
          )}

          {mock.chips && (
            <div className="mt-5 grid grid-cols-3 gap-2">
              {mock.chips.map((c) => (
                <motion.span
                  key={c.label}
                  variants={itemVariants}
                  className={`rounded-lg px-2 py-2.5 text-center font-mono text-[10px] font-semibold ${
                    c.on ? a.chip : "bg-[#071a310d] text-ink-muted"
                  }`}
                >
                  {c.label}
                </motion.span>
              ))}
            </div>
          )}

          {mock.footer && (
            <motion.p
              variants={itemVariants}
              className={`mt-5 rounded-lg px-3 py-2.5 text-xs font-medium ${TONES[mock.footerTone ?? "gray"]}`}
            >
              {mock.footer}
            </motion.p>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ---------- product badge (icon + name + New/Beta chip) ---------- */

export function ProductChip({
  label,
  accent,
  badge,
  children,
}: {
  label: string;
  accent: Accent;
  badge?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-center gap-2">
      <span className={`flex h-6 w-6 items-center justify-center rounded-md ${ACCENTS[accent].chip}`}>{children}</span>
      <span className="text-sm font-medium text-ink">{label}</span>
      {badge && <span className="rounded-md bg-[#071a310d] px-2 py-0.5 text-xs font-medium text-[#3d464e]">{badge}</span>}
    </div>
  );
}
