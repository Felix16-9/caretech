import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectIcon, { ACCENT } from "@/components/ProjectIcon";
import Showcase from "@/components/home/Showcase";
import GetStarted from "@/components/home/GetStarted";
import FAQ from "@/components/sections/FAQ";
import Steps from "@/components/project/Steps";
import { SerifH2 } from "@/components/product/shared";
import { GradientBackdrop, Reveal, SentrivaxBackdrop } from "@/components/ui";
import { getProduct } from "@/lib/content";
import { PROJECTS, getProject, type Feature, type Project } from "@/lib/projects";
import { SHOWCASES } from "@/lib/home";

/* Priorities read as build order, not as badges on every card. */
const SENTRIVAX_PANEL =
  "linear-gradient(180deg,#507CCC 0%,#8AA3E6 26%,#B5B4F0 52%,#D6B4E8 76%,#E2ADD9 100%)";

const PRIORITY_GROUP: Record<Feature["priority"], string> = {
  MUST: "Phase 1",
  High: "First",
  Good: "Next",
  Lower: "Later",
};

/** Keep first-seen order: features by priority, roadmap items by status. */
function groupBy<T>(items: T[], key: (t: T) => string) {
  const groups: { label: string; items: T[] }[] = [];
  for (const it of items) {
    const label = key(it);
    const g = groups.find((x) => x.label === label);
    if (g) g.items.push(it);
    else groups.push({ label, items: [it] });
  }
  return groups;
}

export default function LegacyProjectPage({ slug }: { slug: string }) {
  const project: Project | undefined = getProject(slug);
  if (!project) return null;
  const accent = getProduct(project.slug)?.color ?? "#4890e3";
  const featureGroups = groupBy(project.features, (f) => PRIORITY_GROUP[f.priority]);
  const roadmapStages = groupBy(project.roadmap, (r) => r.status).map((g) => ({ status: g.label, items: g.items }));
  const showcase = SHOWCASES.find((s) => s.id === project.slug);
  const others = PROJECTS.filter((p) => p.slug !== project.slug);
  const triplet = [
    { label: "Why", body: project.why },
    { label: "What", body: project.what },
    { label: "How", body: project.how },
  ];

  return (
    <>
      <Navbar />
      <main>
        {/* hero */}
        <section className="px-3 pt-1 sm:px-6">
          <div className="relative overflow-hidden rounded-panel px-6 pb-12 pt-20 sm:pt-24">
            {project.slug === "sentrivax" ? <SentrivaxBackdrop /> : <GradientBackdrop />}
            <div className="relative mx-auto max-w-4xl text-center text-white" style={{ animation: "fade-up 0.9s cubic-bezier(0.2,0.7,0.2,1) both" }}>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold ring-1 ring-inset ring-white/30 backdrop-blur">
                <ProjectIcon slug={project.slug} className="h-4 w-4" />
                {project.name} · {project.category}
              </span>
              <h1 className="display mt-6 text-[42px] leading-[1.03] sm:text-[60px] lg:text-[72px]">{project.headline}</h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/90 sm:text-xl">{project.oneLiner}</p>
              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                <a href="#how-it-works" className="btn-white">See how it works</a>
                <a href="#faq" className="btn-white">Read the FAQ</a>
              </div>
              <div className="mt-8 flex flex-wrap justify-center gap-2">
                {project.audiences.map((x) => (
                  <span key={x} className="rounded-full bg-white/15 px-3.5 py-1 text-sm text-white ring-1 ring-inset ring-white/25">
                    {x}
                  </span>
                ))}
              </div>
            </div>

            <div
              className="relative mx-auto mt-14 max-w-[1100px] rounded-[28px] bg-magnolia p-6 shadow-float sm:p-10"
              style={{ animation: "fade-up 1s 250ms cubic-bezier(0.2,0.7,0.2,1) both" }}
            >
              <div className="grid gap-8 md:grid-cols-3">
                {triplet.map((t, i) => (
                  <div key={t.label}>
                    <span className="font-mono text-sm font-bold text-ink-faint">0{i + 1}</span>
                    <p className="display mt-2 text-3xl text-ink">{t.label}</p>
                    <p className="mt-3 leading-relaxed text-ink-muted">{t.body}</p>
                  </div>
                ))}
              </div>
              {project.quote && (
                <p className="mt-8 border-t border-ink/10 pt-6 font-serif text-xl font-semibold text-ink sm:text-2xl">
                  “{project.quote}”
                </p>
              )}
            </div>
          </div>
        </section>

        {showcase && <Showcase s={{ ...showcase, variant: "scroll", reverse: false }} />}

        <Steps
          steps={project.steps}
          title={`${project.short}, step by step`}
          {...(project.slug === "sentrivax"
            ? {
                panel: SENTRIVAX_PANEL,
                accent: "#d4c2ff",
                accentSoft: "#eae3fa",
                activeFill: "#4d3589",
              }
            : {})}
        />

        {/* capabilities: grouped by priority, as a plain list rather than a card grid */}
        <section id="capabilities" className="scroll-mt-20 px-6 py-24 desk:py-32">
          <div className="mx-auto grid max-w-[1040px] gap-12 desk:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] desk:gap-16">
            <Reveal className="desk:sticky desk:top-28 desk:self-start">
              <p className="eyebrow mb-3">Capabilities</p>
              <SerifH2>{project.featureHeading}</SerifH2>
            </Reveal>
            <div className="flex flex-col gap-12">
              {featureGroups.map((g) => (
                <Reveal key={g.label}>
                  {featureGroups.length > 1 && (
                    <p className="mb-2 text-sm font-medium text-steel">{g.label}</p>
                  )}
                  <ul className="border-t border-divider">
                    {g.items.map((f) => (
                      <li key={f.title} className="border-b border-divider py-5">
                        <h3 className="text-lg font-medium text-ink">{f.title}</h3>
                        <p className="mt-1.5 max-w-[540px] text-[15px] leading-relaxed text-steel">{f.why}</p>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* why it holds up */}
        <section className="mx-2.5 desk:mx-5">
          <div
            className={`rounded-[32px] px-6 py-20 desk:rounded-[48px] desk:px-12 desk:py-28 ${
              project.slug === "sentrivax" ? "text-ink" : "bg-midnight text-magnolia"
            }`}
            style={project.slug === "sentrivax" ? { background: SENTRIVAX_PANEL } : undefined}
          >
            <div className="mx-auto grid max-w-[1040px] gap-12 desk:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] desk:gap-16">
              <Reveal>
                <SerifH2 className={project.slug === "sentrivax" ? undefined : "text-magnolia!"}>{project.moatHeading}</SerifH2>
              </Reveal>
              <ol>
                {project.moat.map((m, i) => (
                  <li key={m.title} className={`border-t ${project.slug === "sentrivax" ? "border-ink/15" : "border-white/15"}`}>
                    <Reveal delay={i * 60} className="grid grid-cols-[40px_1fr] gap-x-4 py-7">
                      <span className={`pt-1 text-sm tabular-nums ${project.slug === "sentrivax" ? "text-ink/45" : "text-white/45"}`}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className="text-xl font-medium">{m.title}</h3>
                        <p className={`mt-2 text-[15px] leading-relaxed ${project.slug === "sentrivax" ? "text-ink/70" : "text-white/70"}`}>
                          {m.body}
                        </p>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* roadmap: one column per stage */}
        <section id="roadmap" className="scroll-mt-20 px-6 py-24 desk:py-32">
          <div className="mx-auto max-w-[1040px]">
            <Reveal className="mb-12">
              <p className="eyebrow mb-3">Roadmap</p>
              <SerifH2 className="max-w-[640px]">{project.roadmapHeading}</SerifH2>
            </Reveal>
            <div className="grid gap-10 desk:grid-cols-3 desk:gap-8">
              {roadmapStages.map((stage, i) => (
                <Reveal key={stage.status} delay={i * 80}>
                  <div className="mb-4 flex items-center gap-2.5">
                    <span
                      className="h-2.5 w-2.5 rounded-full border-2"
                      style={{
                        borderColor: accent,
                        background: i === 0 ? accent : i === 1 ? `${accent}55` : "transparent",
                      }}
                    />
                    <span className="text-sm font-medium text-ink">{stage.status}</span>
                  </div>
                  <ul className="border-t border-divider">
                    {stage.items.map((r) => (
                      <li key={r.title} className="border-b border-divider py-4">
                        <p className="text-base font-medium text-ink">{r.title}</p>
                        {r.body && <p className="mt-1 text-sm leading-relaxed text-steel">{r.body}</p>}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <div className="bg-magnolia">
          <FAQ only={project.slug} />
        </div>

        {/* other platforms */}
        <section className="pb-8">
          <div className="mx-auto max-w-[1240px] px-6 lg:px-12">
            <p className="eyebrow text-center text-ink-faint">Explore the other platforms</p>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {others.map((o) => (
                <Link
                  key={o.slug}
                  href={`/projects/${o.slug}`}
                  className="group flex gap-5 rounded-3xl bg-linen p-7 transition hover:bg-linen-dark"
                >
                  <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${ACCENT[o.slug].soft}`}>
                    <ProjectIcon slug={o.slug} className={`h-6 w-6 ${ACCENT[o.slug].text}`} />
                  </span>
                  <span className="flex-1">
                    <span className="block text-lg font-semibold text-ink">{o.name}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-ink-muted">{o.oneLiner}</span>
                  </span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white transition group-hover:bg-ink group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <GetStarted
          heading={project.positioning}
          body={`Interested in ${project.short}? Let's talk pilots, partnerships, or investment.`}
        />
      </main>
      <Footer />
    </>
  );
}
