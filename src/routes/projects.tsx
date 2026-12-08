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
import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";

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
  const [filter,setFilter]=useState("All");
  const reduced=useReducedMotion();
  const categories=["All","React","Java","SQL"];
  const visible=projects.filter(p=>filter==="All"||p.stack.includes(filter));
  return <section className="sd-page">
    <div className="sd-kicker">01 / SELECTED WORK</div>
    <h1 className="sd-page-title">Ideas into <em>reality.</em></h1>
    <p className="sd-lead">Seven projects exploring software, business, and digital experiences.</p>
    <div className="sd-filters" aria-label="Filter projects">{categories.map(c=><button key={c} aria-pressed={c===filter} onClick={()=>setFilter(c)}>{c}</button>)}</div>
    <div className="sd-project-grid">{visible.map(p=>{
      const i=projects.indexOf(p), Icon=p.Icon;
      return <motion.article key={p.name} layout={!reduced} initial={reduced?false:{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:reduced?0:.35}} className={p.featured?"sd-project sd-featured":"sd-project"}>
      <div className="sd-project-art" style={{"--project-hue":String(95+i*37)} as React.CSSProperties}><span>PROJECT / {String(i+1).padStart(2,"0")}</span><Icon size={86} strokeWidth={1}/><span>{p.featured?"LIVE PRODUCTION":"SELECTED WORK"}</span></div>
      <div className="sd-project-info"><h2>{p.name}</h2><p>{p.desc}</p><div className="sd-tags">{p.stack.map(t=><span key={t}>{t}</span>)}</div><div className="sd-actions">{p.liveUrl&&<a className="sd-primary" href={p.liveUrl} target="_blank" rel="noopener noreferrer"><Globe size={16}/> Live site <ExternalLink size={14}/></a>}<a className="sd-secondary" href={p.href} target="_blank" rel="noopener noreferrer"><Github size={16}/> Source <ExternalLink size={14}/></a></div></div>
      </motion.article>})}</div></section>
}
