import { createFileRoute } from "@tanstack/react-router";
import { Code2, Globe, Database, Layers, Cloud, Sparkles, Target } from "lucide-react";
import { Reveal } from "@/components/vintage";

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

function Journey(){return <section className="sd-page"><div className="sd-kicker">04 / JOURNEY</div><h1 className="sd-page-title">One step <em>further.</em></h1><p className="sd-lead">From first lines of code to full stack and cloud work.</p><div className="sd-timeline">{milestones.map(({year,title,Icon},i)=><Reveal key={i} delay={Math.min(i*.05,.2)}><div className="sd-timeline-row"><span>{year}</span><Icon size={28}/><h2>{title}</h2></div></Reveal>)}</div></section>}
