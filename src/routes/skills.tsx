import { createFileRoute } from "@tanstack/react-router";
import {
  FileCode, Palette, Braces, Atom, Server, Database, Coffee,
  GitBranch, Box, Container, Cloud, Figma, Terminal, Code2,
} from "lucide-react";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/vintage";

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

function Skills(){
 const groups=[...new Set(skills.map(s=>s.group))];
 return <section className="sd-page"><div className="sd-kicker">03 / TOOLKIT</div><h1 className="sd-page-title">Tools of the <em>trade.</em></h1><p className="sd-lead">Technologies I use to design, build and ship software.</p>{groups.map(group=><Reveal key={group}><div className="sd-skill-group"><h2>{group}</h2><StaggerGrid className="sd-skill-grid">{skills.filter(s=>s.group===group).map(({name,Icon})=><StaggerItem key={name}><div className="sd-skill"><Icon size={32} strokeWidth={1.4}/><strong>{name}</strong></div></StaggerItem>)}</StaggerGrid></div></Reveal>)}</section>
}
