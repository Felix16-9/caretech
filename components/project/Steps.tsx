"use client";

import { useState } from "react";
import type { Step } from "@/lib/projects";
import { Reveal, useInView } from "../ui";

const DWELL_MS = 4500;

export default function Steps({
  steps,
  title,
  panel,
  accent = "#3D8BFF",
  accentSoft = "#8FB8FF",
  activeFill,
}: {
  steps: Step[];
  title: string;
  /** Background wash. Omit to keep the default linen panel. */
  panel?: string;
  /** Progress bar on the active step. */
  accent?: string;
  /** Step number color while that step is active. */
  accentSoft?: string;
  /** Fill of the selected step. Omit to keep midnight. */
  activeFill?: string;
}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.3 }, false);

  return (
    <section id="how-it-works" className="scroll-mt-20 px-3 sm:px-6">
      <div className={`rounded-panel px-6 py-24 lg:px-12 ${panel ? "" : "bg-linen"}`} style={panel ? { background: panel } : undefined}>
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">How it works</p>
          <h2 className="display mt-4 text-4xl leading-[1.05] text-ink sm:text-[56px]">{title}</h2>
        </Reveal>

        <div
          ref={ref}
          className={`mx-auto mt-14 grid max-w-[1240px] gap-3 ${
            steps.length === 6 ? "md:grid-cols-3 xl:grid-cols-6" : "md:grid-cols-5"
          }`}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {steps.map((s, i) => {
            const on = i === active;
            const done = i < active;
            return (
              <button
                key={s.title}
                onClick={() => setActive(i)}
                className={`relative flex min-h-[230px] flex-col overflow-hidden rounded-3xl p-6 text-left transition-all duration-500 ${
                  on ? `-translate-y-1 text-white shadow-float ${activeFill ? "" : "bg-midnight"}` : "bg-white text-ink hover:shadow-card"
                }`}
                style={on && activeFill ? { background: activeFill } : undefined}
              >
                <span className="absolute inset-x-0 top-0 h-1 bg-black/5">
                  {on && (
                    <span
                      key={active}
                      className="block h-full"
                      style={{
                        background: accent,
                        animation: `grow-x ${DWELL_MS}ms linear forwards`,
                        animationPlayState: paused || !inView ? "paused" : "running",
                      }}
                      onAnimationEnd={() => setActive((a) => (a + 1) % steps.length)}
                    />
                  )}
                  {done && <span className="block h-full w-full" style={{ background: accent, opacity: 0.4 }} />}
                </span>
                <span className={`font-mono text-sm font-bold ${on ? "" : "text-ink-faint"}`} style={on ? { color: accentSoft } : undefined}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="display mt-6 text-2xl">{s.title}</span>
                <span className={`mt-3 text-sm leading-relaxed ${on ? "text-white" : "text-ink-muted"}`}>{s.body}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
