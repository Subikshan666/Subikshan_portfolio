import { Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

const links = [
  { to: "/", label: "Home" }, { to: "/about", label: "About" },
  { to: "/projects", label: "Work" }, { to: "/skills", label: "Skills" },
  { to: "/journey", label: "Journey" }, { to: "/education", label: "Education" },
  { to: "/contact", label: "Contact" },
] as const;

export function Nav() {
  const [open,setOpen]=useState(false);
  const reduced=useReducedMotion();
  useEffect(()=>{const close=(e:KeyboardEvent)=>{if(e.key==="Escape")setOpen(false)};window.addEventListener("keydown",close);return()=>window.removeEventListener("keydown",close)},[]);
  return <header className="sticky top-0 z-40 bg-background border-b border-blueprint/20">
    <div className="mx-auto max-w-7xl flex items-center justify-between px-6 py-5">
      <Link to="/" onClick={()=>setOpen(false)} className="text-ink font-bold tracking-tight text-xl">SD<span className="text-blueprint">.</span></Link>
      <span className="hidden sm:block font-mono-tech text-[10px] tracking-widest text-ink/70">SUBIKSHAN D / PORTFOLIO</span>
      <button className="flex items-center gap-3 text-ink border border-blueprint/40 rounded-full px-4 py-2 text-sm" onClick={()=>setOpen(v=>!v)} aria-expanded={open} aria-controls="sd-menu">{open?"Close":"Menu"}{open?<X size={18}/>:<Menu size={18}/>}</button>
    </div>
    <AnimatePresence>{open&&<motion.nav id="sd-menu" aria-label="Main navigation" initial={reduced?false:{opacity:0,y:-15}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-15}} transition={{duration:reduced?0:.25}} className="absolute top-full left-0 right-0 bg-background border-b border-blueprint/30 overflow-y-auto max-h-[85svh] shadow-2xl">
      <div className="mx-auto max-w-7xl px-6 py-8 grid gap-1">{links.map((l,i)=><Link key={l.to} to={l.to} onClick={()=>setOpen(false)} activeOptions={{exact:true}} activeProps={{className:"text-blueprint"}} className="flex items-center justify-between border-b border-blueprint/20 py-3 text-ink hover:text-blueprint text-3xl md:text-5xl font-semibold tracking-tight"><span><small className="inline-block w-10 text-xs font-mono-tech text-blueprint">{String(i+1).padStart(2,"0")}</small>{l.label}</span><ArrowUpRight size={24}/></Link>)}</div>
    </motion.nav>}</AnimatePresence>
  </header>;
}
export function Footer(){return <footer className="border-t border-blueprint/20"><div className="mx-auto max-w-7xl px-6 py-8 flex flex-wrap justify-between items-center gap-4 text-ink/70 text-sm"><span>© 2026 Subikshan D</span><a href="https://github.com/Subikshan666" target="_blank" rel="noopener noreferrer" className="hover:text-blueprint">GitHub ↗</a><span>Namakkal · Erode · India</span></div></footer>}
