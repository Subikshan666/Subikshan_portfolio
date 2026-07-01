import { createFileRoute } from "@tanstack/react-router";
import { Code2, Globe, Database, Layers, Cloud, Sparkles, Target } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/vintage";

export const Route = createFileRoute("/journey")({
  head: () => ({
    meta: [
      { title: "My Journey — Subikshan D" },
      { name: "description", content: "A timeline from learning programming in 2023 to building AI-powered solutions in 2025 and beyond." },
      { property: "og:title", content: "My Journey — Subikshan D" },
      { property: "og:description", content: "Engineering timeline of milestones." },
    ],
  }),
  component: Journey,
});

const milestones = [
  { year: "2023", title: "Started learning programming", Icon: Code2 },
  { year: "2023", title: "Built first web projects", Icon: Globe },
  { year: "2024", title: "Learned databases & backend development", Icon: Database },
  { year: "2024", title: "Developed full-stack applications", Icon: Layers },
  { year: "2025", title: "Explored DevOps & Cloud technologies", Icon: Cloud },
  { year: "2025", title: "Working on AI-powered solutions", Icon: Sparkles },
  { year: "Goal", title: "Become a professional software engineer", Icon: Target },
];

function Journey() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-10 md:py-12">
      <Reveal>
        <SectionHeading title="MY JOURNEY" />
        <p className="mx-auto mt-4 max-w-2xl text-center font-body text-lg italic text-ink/70">
          Milestones from first code to full stack and cloud work.
        </p>
      </Reveal>

      {/* Desktop: horizontal timeline */}
      <div className="hidden lg:block relative">
        <div className="absolute top-12 left-0 right-0 h-px border-t border-dashed border-blueprint/50" />
        <div className="relative grid grid-cols-7 gap-4">
          {milestones.map(({ year, title, Icon }, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="flex flex-col items-center text-center">
                <div className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full border border-blueprint bg-paper paper-card">
                  <Icon className="h-9 w-9 text-blueprint" strokeWidth={1.3} />
                </div>
                <div className="mt-4 font-display text-3xl text-ink">{year}</div>
                <div className="mt-2 font-body text-sm text-ink/80 italic max-w-[140px]">
                  {title}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Mobile: vertical timeline */}
      <div className="lg:hidden relative pl-10">
        <div className="absolute left-4 top-0 bottom-0 w-px border-l border-dashed border-blueprint/50" />
        {milestones.map(({ year, title, Icon }, i) => (
          <Reveal key={i} delay={i * 0.08}>
            <div className="relative mb-10">
              <div className="absolute -left-10 flex h-14 w-14 items-center justify-center rounded-full border border-blueprint bg-paper paper-card">
                <Icon className="h-6 w-6 text-blueprint" strokeWidth={1.3} />
              </div>
              <div className="ml-8">
                <div className="font-display text-2xl text-ink">{year}</div>
                <div className="font-body text-base text-ink/80 italic">{title}</div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
