import { createFileRoute } from "@tanstack/react-router";
import { MapPin, GraduationCap } from "lucide-react";
import desk from "@/assets/desk-sketch.jpg";
import { BlueprintFrame, Reveal, SectionHeading } from "@/components/vintage";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Subikshan D" },
      { name: "description", content: "Information Technology student passionate about full stack, DevOps, UI/UX, and AI-powered solutions." },
      { property: "og:title", content: "About — Subikshan D" },
      { property: "og:description", content: "An IT student building impactful digital products." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-14 md:py-16">
      <Reveal>
        <SectionHeading title="ABOUT ME" />
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <Reveal className="lg:col-span-7">
          <BlueprintFrame className="p-8 md:p-12">
            <p className="font-body text-xl md:text-2xl leading-relaxed text-ink/90">
              I am an Information Technology student passionate about creating
              impactful digital products and solving real-world problems through
              technology. I enjoy working on full stack applications, DevOps
              workflows, UI/UX systems, and AI-powered solutions.
            </p>
            <div className="my-8 h-px bg-blueprint/20" />
            <p className="font-body text-lg md:text-xl leading-relaxed text-ink/80 italic">
              I continuously explore modern technologies and improve my
              development, deployment, and design skills through projects and
              hands-on learning.
            </p>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="border-l-2 border-blueprint/50 pl-4">
                <div className="flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.3em] text-blueprint/70">
                  <MapPin size={12} /> Home Location
                </div>
                <div className="mt-2 font-display text-2xl text-ink">NAMAKKAL</div>
                <div className="font-mono-tech text-xs text-ink/70">Tamil Nadu · India</div>
              </div>
              <div className="border-l-2 border-blueprint/50 pl-4">
                <div className="flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.3em] text-blueprint/70">
                  <GraduationCap size={12} /> Education Location
                </div>
                <div className="mt-2 font-display text-2xl text-ink">ERODE</div>
                <div className="font-mono-tech text-xs text-ink/70">Tamil Nadu · India</div>
              </div>
            </div>
          </BlueprintFrame>
        </Reveal>

        <Reveal delay={0.2} className="lg:col-span-5">
          <BlueprintFrame className="p-3">
            <img
              src={desk}
              alt="Vintage engraved sketch of a developer's desk with lamp, monitor, and blueprint papers"
              width={1024}
              height={768}
              loading="lazy"
              className="w-full h-auto"
            />
          </BlueprintFrame>
        </Reveal>
      </div>
    </section>
  );
}
