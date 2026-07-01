import { createFileRoute } from "@tanstack/react-router";
import {
  FileCode, Palette, Braces, Atom, Server, Database, Coffee,
  GitBranch, Box, Container, Cloud, Figma, Terminal, Code2,
} from "lucide-react";
import { BlueprintFrame, Reveal, SectionHeading, StaggerGrid, StaggerItem } from "@/components/vintage";

export const Route = createFileRoute("/skills")({
  head: () => ({
    meta: [
      { title: "Skills & Technologies — Subikshan D" },
      { name: "description", content: "Skills across frontend, backend, DevOps, databases, and design — React, Node.js, Python, Docker, Kubernetes, and more." },
      { property: "og:title", content: "Skills & Technologies — Subikshan D" },
      { property: "og:description", content: "Engineering handbook of technologies." },
    ],
  }),
  component: Skills,
});

const skills = [
  { name: "HTML", Icon: FileCode, group: "Frontend" },
  { name: "CSS", Icon: Palette, group: "Frontend" },
  { name: "JavaScript", Icon: Braces, group: "Frontend" },
  { name: "React", Icon: Atom, group: "Frontend" },
  { name: "Node.js", Icon: Server, group: "Backend" },
  { name: "Python", Icon: Code2, group: "Backend" },
  { name: "Java", Icon: Coffee, group: "Backend" },
  { name: "SQL", Icon: Database, group: "Database" },
  { name: "MongoDB", Icon: Database, group: "Database" },
  { name: "Git & GitHub", Icon: GitBranch, group: "DevOps" },
  { name: "Docker", Icon: Container, group: "DevOps" },
  { name: "Kubernetes", Icon: Box, group: "DevOps" },
  { name: "Figma", Icon: Figma, group: "Design" },
  { name: "VS Code", Icon: Terminal, group: "Tools" },
];

function Skills() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-14 md:py-16">
      <Reveal>
        <SectionHeading title="SKILLS & TECHNOLOGIES" />
        <p className="mx-auto mt-4 max-w-2xl text-center font-body text-lg italic text-ink/70">
          Technologies and tools I use to design and ship software.
        </p>
      </Reveal>

      <StaggerGrid className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {skills.map(({ name, Icon, group }, i) => (
          <StaggerItem key={name}>
            <div className="group relative paper-card hover-lift rounded-sm p-5 text-center">
              <div className="absolute top-1.5 left-1.5 font-mono-tech text-[8px] uppercase tracking-[0.2em] text-blueprint/50">
                №{String(i + 1).padStart(2, "0")}
              </div>
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-sm border border-blueprint/40 bg-background/50 blueprint-grid-fine transition-transform duration-300 group-hover:scale-105">
                <Icon className="h-8 w-8 text-ink" strokeWidth={1.3} />
              </div>
              <div className="mt-4 font-display text-lg tracking-[0.15em] text-ink">
                {name.toUpperCase()}
              </div>
              <div className="font-mono-tech text-[9px] uppercase tracking-[0.25em] text-blueprint/70">
                {group}
              </div>
            </div>
          </StaggerItem>
        ))}
      </StaggerGrid>
    </section>
  );
}
