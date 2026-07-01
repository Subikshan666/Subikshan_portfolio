import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Code2, Rocket, Cloud, Palette, ArrowRight } from "lucide-react";
import portrait from "@/assets/profile.jpeg";
import {


  BlueprintFrame,
  Reveal,
  AnimatedDisplayTitle,
  FloatingFrame,
  StaggerGrid,
  StaggerItem,
  ScrollCue,
} from "@/components/vintage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Subikshan D — Cinematic Blueprint Portfolio" },
      { name: "description", content: "Welcome to the portfolio of Subikshan D. Full Stack Developer, DevOps Engineer, UI/UX Designer building modern digital experiences." },
      { property: "og:title", content: "Subikshan D — Portfolio" },
      { property: "og:description", content: "A cinematic vintage blueprint portfolio." },
    ],
  }),
  component: Hero,
});

const pillars = [
  { icon: Code2, label: "CODE" },
  { icon: Rocket, label: "BUILD" },
  { icon: Cloud, label: "DEPLOY" },
  { icon: Palette, label: "DESIGN" },
];

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 pt-6 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 relative">
            <Reveal variant="fade">
              <div className="font-mono-tech text-xs uppercase tracking-[0.4em] text-blueprint/80">
                — Welcome to my portfolio —
              </div>
            </Reveal>

            <Reveal delay={0.08} variant="up">
              <AnimatedDisplayTitle
                text="SUBIKSHAN D"
                className="mt-4 font-display text-[clamp(2.2rem,5.5vw,4.5rem)] leading-[0.95] text-ink whitespace-nowrap vintage-text"
              />
            </Reveal>

            <Reveal delay={0.15} variant="left">
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono-tech text-xs uppercase tracking-[0.3em] text-blueprint">
                <span>Full Stack Developer</span>
                <span className="text-blueprint/40">✦</span>
                <span>DevOps Engineer</span>
                <span className="text-blueprint/40">✦</span>
                <span>UI/UX Designer</span>
              </div>
            </Reveal>

            <Reveal delay={0.22} variant="up">
              <p className="mt-6 max-w-xl font-body text-xl md:text-2xl leading-relaxed text-ink/85 italic">
                “I build digital experiences through code, creativity, and
                continuous learning. Passionate about full stack development,
                DevOps, AI technologies, and innovative software solutions.”
              </p>
            </Reveal>

            <Reveal delay={0.3} variant="up">
              <StaggerGrid className="mt-8 grid grid-cols-4 max-w-md gap-3">
                {pillars.map(({ icon: Icon, label }) => (
                  <StaggerItem key={label}>
                    <div className="paper-card hover-lift rounded-sm p-3 text-center">
                      <Icon className="mx-auto h-6 w-6 text-blueprint" strokeWidth={1.4} />
                      <div className="mt-2 font-mono-tech text-[9px] uppercase tracking-[0.25em] text-ink/80">
                        {label}
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </Reveal>

            <Reveal delay={0.38} variant="up">
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/projects"
                  className="group inline-flex items-center gap-2 border border-ink bg-ink px-7 py-3 font-mono-tech text-xs uppercase tracking-[0.3em] text-background transition-all hover:gap-3"
                >
                  View the Works
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 border border-blueprint px-7 py-3 font-mono-tech text-xs uppercase tracking-[0.3em] text-ink hover:bg-blueprint hover:text-background transition-colors"
                >
                  Get in Touch
                </Link>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15} variant="right" className="lg:col-span-5 w-full max-w-[440px] sm:max-w-[480px] mx-auto lg:max-w-none lg:mx-0">
            <FloatingFrame>
              <BlueprintFrame className="p-2">
                <div className="relative overflow-hidden">
                  <img
                    src={portrait}
                    alt="Engraved sketch portrait of Subikshan D coding"
                    width={1280}
                    height={1280}
                    className="w-full aspect-square object-cover"
                    loading="eager"
                    decoding="async"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-blueprint/10 via-transparent to-transparent" />
                </div>
              </BlueprintFrame>
            </FloatingFrame>
            <p className="mt-3 text-center font-body italic text-base text-ink/70">
              “Building ideas into real products.”
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.5} variant="fade">
          <div className="mt-10">
            <ScrollCue />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
