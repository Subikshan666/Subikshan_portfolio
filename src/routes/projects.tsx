import { createFileRoute } from "@tanstack/react-router";
import {
  Wallet,
  Bike,
  CloudSun,
  FileText,
  Factory,
  Home,
  Plane,
  Github,
  ExternalLink,
  Globe,
} from "lucide-react";
import { Reveal, SectionHeading } from "@/components/vintage";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Subikshan D" },
      {
        name: "description",
        content:
          "Sri Manju Industries Pvt Ltd (live), WanderWallet, Future Weather, ResumeFlexx, Rentify, and more — selected full-stack projects.",
      },
      { property: "og:title", content: "Projects — Subikshan D" },
      { property: "og:description", content: "Selected full-stack, Java, and product design projects." },
    ],
  }),
  component: Projects,
});

const projects = [
  {
    name: "SRI MANJU INDUSTRIES PVT LTD",
    desc: "Live production site for a trusted agricultural equipment manufacturer (since 1995) — product catalog, custom orders, enquiries, and gallery. Built with React, TypeScript, Supabase, and Firebase Hosting.",
    stack: ["React", "TypeScript", "Supabase", "Firebase"],
    href: "https://github.com/Subikshan666/SriManjuIndustries",
    liveUrl: "https://srimanjuindustriess.web.app/",
    Icon: Factory,
    featured: true,
    chromeLabel: "srimanjuindustriess.web.app",
  },
  {
    name: "WanderWallet",
    desc: "A travel expense tracker with modern UI to log trips, categorize spending, and stay on budget.",
    stack: ["React", "Node.js", "MongoDB"],
    href: "https://github.com/Subikshan666/WanderWallet",
    Icon: Wallet,
  },
  {
    name: "Future Weather",
    desc: "A weather forecasting app with API integration and a clean, responsive interface for planning ahead.",
    stack: ["React", "API", "JavaScript"],
    href: "https://github.com/Subikshan666/Future_Weather",
    Icon: CloudSun,
  },
  {
    name: "ResumeFlexx",
    desc: "A flexible resume builder that helps craft and export professional resumes with customizable sections.",
    stack: ["React", "Node.js", "PDF"],
    href: "https://github.com/Subikshan666/ResumeFlexx",
    Icon: FileText,
  },
  {
    name: "Bike Booking System",
    desc: "A database-driven bike rental and booking platform with inventory, reservations, and user management.",
    stack: ["SQL", "DBMS", "Full Stack"],
    href: "https://github.com/Subikshan666/Database-Management-system",
    Icon: Bike,
  },
  {
    name: "Rentify",
    desc: "Property rental management software for listings, tenants, leases, and rental operations in one place.",
    stack: ["React", "Node.js", "MongoDB"],
    href: "https://github.com/Subikshan666/Rentify",
    Icon: Home,
  },
  {
    name: "Travel Management System",
    desc: "A Java-based travel management system for routes, bookings, schedules, and passenger records.",
    stack: ["Java", "MySQL", "Swing"],
    href: "https://github.com/Subikshan666/JAVA_PROJECT",
    Icon: Plane,
  },
];

function Projects() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-10 md:py-12">
      <Reveal>
        <SectionHeading title="PROJECTS" />
        <p className="mx-auto mt-4 max-w-2xl text-center font-body text-lg italic text-ink/70">
          Selected works across full stack, databases, Java, and product design.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.map((project, i) => {
          const { name, desc, stack, href, Icon, liveUrl, featured, chromeLabel } = project;
          return (
            <Reveal
              key={name}
              delay={i * 0.08}
              className={featured ? "md:col-span-2 lg:col-span-3" : undefined}
            >
              <article
                className={`group relative paper-card hover-lift rounded-sm overflow-hidden h-full flex flex-col ${
                  featured ? "ring-1 ring-blueprint/40" : ""
                }`}
              >
              <div className="flex items-center gap-2 border-b border-blueprint/30 bg-background/60 px-4 py-2">
                <span className="h-2.5 w-2.5 rounded-full border border-blueprint/60" />
                <span className="h-2.5 w-2.5 rounded-full border border-blueprint/60" />
                <span className="h-2.5 w-2.5 rounded-full border border-blueprint/60" />
                <span className="ml-2 font-mono-tech text-[10px] uppercase tracking-[0.25em] text-blueprint/70 truncate">
                  {chromeLabel ?? "github.com/Subikshan666"}
                </span>
                {featured && (
                  <span className="ml-auto shrink-0 border border-blueprint bg-blueprint px-2 py-0.5 font-mono-tech text-[9px] uppercase tracking-[0.2em] text-background">
                    Live
                  </span>
                )}
              </div>

              <div
                className={`relative blueprint-grid-fine border-b border-blueprint/30 flex items-center justify-center overflow-hidden ${
                  featured ? "p-10 h-52 md:h-56" : "p-8 h-44"
                }`}
              >
                <Icon
                  className={`text-blueprint/70 transition-transform duration-300 group-hover:scale-105 ${
                    featured ? "h-24 w-24" : "h-20 w-20"
                  }`}
                  strokeWidth={1.1}
                />
                <svg viewBox="0 0 200 100" className="absolute inset-0 h-full w-full text-blueprint/30 p-3" aria-hidden>
                  <rect x="6" y="6" width="60" height="40" fill="none" stroke="currentColor" strokeWidth="0.6" />
                  <rect x="6" y="52" width="60" height="40" fill="none" stroke="currentColor" strokeWidth="0.6" />
                  <rect x="134" y="6" width="60" height="86" fill="none" stroke="currentColor" strokeWidth="0.6" />
                  <path d="M6 94 L194 94" stroke="currentColor" strokeWidth="0.4" strokeDasharray="2 2" />
                </svg>
              </div>

              <div className={`flex-1 flex flex-col ${featured ? "p-6 md:p-8 md:flex-row md:gap-8" : "p-6"}`}>
                <div className={featured ? "md:flex-1" : ""}>
                  <div className="flex items-baseline justify-between gap-2 flex-wrap">
                    <h3
                      className={`font-display tracking-[0.08em] text-ink leading-tight ${
                        featured ? "text-xl md:text-3xl" : "text-xl md:text-2xl"
                      }`}
                    >
                      {name}
                    </h3>
                    <span className="shrink-0 font-mono-tech text-[9px] uppercase tracking-[0.25em] text-blueprint/60">
                      №{String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-3 font-body text-base text-ink/80 italic flex-1">
                    {desc}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {stack.map((s) => (
                      <span
                        key={s}
                        className="border border-blueprint/40 px-2 py-0.5 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-blueprint"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className={`mt-5 flex flex-wrap gap-3 ${featured ? "md:mt-0 md:flex-col md:justify-end md:shrink-0" : ""}`}>
                  {liveUrl && (
                    <a
                      href={liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-ink bg-ink px-4 py-2.5 font-mono-tech text-[10px] uppercase tracking-[0.25em] text-background hover:gap-3 transition-all"
                    >
                      <Globe size={14} strokeWidth={1.4} />
                      Visit live site
                      <ExternalLink size={12} />
                    </a>
                  )}
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-blueprint px-4 py-2.5 font-mono-tech text-[10px] uppercase tracking-[0.25em] text-ink hover:bg-blueprint hover:text-background transition-colors"
                  >
                    <Github size={14} strokeWidth={1.4} />
                    View on GitHub
                    <ExternalLink size={12} className="opacity-60" />
                  </a>
                </div>
              </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}