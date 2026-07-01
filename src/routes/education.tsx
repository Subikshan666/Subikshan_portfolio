import { createFileRoute } from "@tanstack/react-router";
import { GraduationCap, MapPin, Calendar, School, BookOpen, Award } from "lucide-react";
import edu from "@/assets/education-sketch.jpg";
import { BlueprintFrame, Reveal, SectionHeading } from "@/components/vintage";

export const Route = createFileRoute("/education")({
  head: () => ({
    meta: [
      { title: "Education — Subikshan D" },
      {
        name: "description",
        content:
          "Academic background of Subikshan D, including college at Kongu Engineering College and schoolings at Vivekananda and R.N. Oxford.",
      },
      { property: "og:title", content: "Education — Subikshan D" },
      { property: "og:description", content: "Academic record and schoolings." },
    ],
  }),
  component: Education,
});

function Education() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-10 md:py-12">
      <Reveal>
        <SectionHeading title="EDUCATION" />
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <Reveal>
          <BlueprintFrame className="p-3">
            <img
              src={edu}
              alt="Vintage sketch of graduation cap on books with a diploma and laptop"
              width={1024}
              height={768}
              loading="lazy"
              className="w-full h-auto"
            />
          </BlueprintFrame>
        </Reveal>

        <Reveal delay={0.15}>
          <BlueprintFrame className="p-8 md:p-10">
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.4em] text-blueprint/70">
              Academic Record
            </div>
            <h3 className="mt-3 font-serif text-3xl md:text-4xl text-ink leading-tight">
              Chronicle of <em className="text-blueprint">Learning</em>
            </h3>

            <div className="my-8 h-px bg-blueprint/20" />

            <div className="space-y-8 relative pl-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-px before:bg-blueprint/20 before:border-l before:border-dashed before:border-blueprint/40">
              {/* Kongu Engineering College */}
              <div className="relative group/item">
                {/* Timeline node */}
                <div className="absolute -left-[29px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border border-blueprint bg-paper transition-colors group-hover/item:border-accent">
                  <span className="h-1.5 w-1.5 rounded-full bg-blueprint transition-colors group-hover/item:bg-accent" />
                </div>

                <div className="flex flex-col gap-1">
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <span className="font-display text-xl tracking-[0.1em] text-ink">
                      KONGU ENGINEERING COLLEGE
                    </span>
                    <span className="flex items-center gap-1 font-mono-tech text-xs tracking-wider text-blueprint font-semibold">
                      <Calendar className="h-3 w-3" />
                      2023 — 2027
                    </span>
                  </div>
                  <div className="font-body text-base text-ink/80 italic">
                    Bachelor of Technology in Information Technology
                  </div>
                  <div className="mt-1 flex items-center gap-4 text-xs font-mono-tech text-blueprint/70">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      Erode, Tamil Nadu
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1 text-accent font-semibold">

                    </span>
                  </div>
                </div>
              </div>

              {/* Vivekananda Hr.Sec School */}
              <div className="relative group/item">
                {/* Timeline node */}
                <div className="absolute -left-[29px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border border-blueprint bg-paper transition-colors group-hover/item:border-accent">
                  <span className="h-1.5 w-1.5 rounded-full bg-blueprint transition-colors group-hover/item:bg-accent" />
                </div>

                <div className="flex flex-col gap-1">
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <span className="font-display text-xl tracking-[0.1em] text-ink">
                      VIVEKANANDA HR.SEC SCHOOL
                    </span>
                    <span className="flex items-center gap-1 font-mono-tech text-xs tracking-wider text-blueprint font-semibold">
                      <Calendar className="h-3 w-3" />
                      2021 — 2023
                    </span>
                  </div>
                  <div className="font-body text-base text-ink/80 italic">
                    Higher Secondary Course (HSC)
                  </div>
                  <div className="mt-1 flex items-center gap-4 text-xs font-mono-tech text-blueprint/70">
                    <span className="flex items-center gap-1 text-accent font-semibold">


                    </span>
                  </div>
                </div>
              </div>

              {/* R.N.Oxford Matriculation School */}
              <div className="relative group/item">
                {/* Timeline node */}
                <div className="absolute -left-[29px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border border-blueprint bg-paper transition-colors group-hover/item:border-accent">
                  <span className="h-1.5 w-1.5 rounded-full bg-blueprint transition-colors group-hover/item:bg-accent" />
                </div>

                <div className="flex flex-col gap-1">
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <span className="font-display text-xl tracking-[0.1em] text-ink">
                      R.N.OXFORD MATRICULATION SCHOOL
                    </span>
                    <span className="flex items-center gap-1 font-mono-tech text-xs tracking-wider text-blueprint font-semibold">
                      <Calendar className="h-3 w-3" />
                      2020 — 2021
                    </span>
                  </div>
                  <div className="font-body text-base text-ink/80 italic">
                    Secondary School Leaving Certificate (SSLC)
                  </div>
                </div>
              </div>
            </div>
          </BlueprintFrame>
        </Reveal>
      </div>
    </section>
  );
}
