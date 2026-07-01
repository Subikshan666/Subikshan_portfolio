import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { to: "/", label: "Hero" },
  { to: "/about", label: "About" },
  { to: "/skills", label: "Skills" },
  { to: "/projects", label: "Projects" },
  { to: "/journey", label: "Journey" },
  { to: "/education", label: "Education" },
  { to: "/contact", label: "Contact" },
] as const;

export function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-40 border-b border-blueprint/30 bg-background/90 backdrop-blur-sm"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-3 group">
          <svg viewBox="0 0 40 40" className="h-9 w-9 text-blueprint">
            <rect 
              x="3" 
              y="3" 
              width="34" 
              height="34" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="1" 
              className="transition-transform duration-700 ease-in-out group-hover:rotate-90 origin-center"
            />
            <path 
              d="M3 20 H37 M20 3 V37" 
              stroke="currentColor" 
              strokeWidth="0.5" 
              className="transition-transform duration-700 ease-in-out group-hover:-rotate-90 origin-center"
            />
            <text 
              x="20" 
              y="25" 
              textAnchor="middle" 
              fontFamily="Playfair Display" 
              fontSize="14" 
              fill="currentColor"
              className="transition-transform duration-500 ease-in-out group-hover:scale-110 origin-center"
            >
              S
            </text>
          </svg>
          <div className="leading-none">
            <div className="font-display text-xl tracking-[0.2em] text-ink">SUBIKSHAN D</div>
            <div className="font-mono-tech text-[9px] uppercase tracking-[0.3em] text-blueprint/70">
              Est. MMXXIII · Portfolio Vol. I
            </div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="group relative py-1 font-mono-tech text-[11px] uppercase tracking-[0.25em] text-ink/80 transition-colors hover:text-ink"
              activeProps={{ className: "text-ink font-semibold is-active" }}
              activeOptions={{ exact: true }}
            >
              {l.label}
              {/* Technical drafting dimension line */}
              <span className="absolute bottom-0 left-[-6px] right-[-6px] h-[1px] bg-blueprint/30 origin-center scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100 group-[.is-active]:scale-x-100 group-[.is-active]:bg-blueprint" />
              {/* Left dimension tick */}
              <span className="absolute bottom-[-3.5px] left-[-6px] h-2 w-[1px] bg-blueprint/30 rotate-[30deg] origin-center opacity-0 transition-all duration-300 group-hover:opacity-100 group-[.is-active]:opacity-100 group-[.is-active]:bg-blueprint" />
              {/* Right dimension tick */}
              <span className="absolute bottom-[-3.5px] right-[-6px] h-2 w-[1px] bg-blueprint/30 rotate-[30deg] origin-center opacity-0 transition-all duration-300 group-hover:opacity-100 group-[.is-active]:opacity-100 group-[.is-active]:bg-blueprint" />
            </Link>
          ))}
        </nav>

        <button
          className="md:hidden text-ink"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden border-t border-blueprint/20 px-6 py-4 flex flex-col gap-3 bg-paper overflow-hidden"
          >
            {links.map((l, i) => (
              <motion.div
                key={l.to}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05, duration: 0.35 }}
              >
                <Link
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="group flex items-center justify-between font-mono-tech text-xs uppercase tracking-[0.3em] text-ink/80 py-1"
                  activeProps={{ className: "text-ink font-semibold is-active" }}
                  activeOptions={{ exact: true }}
                >
                  <span>{l.label}</span>
                  <span className="h-[1px] w-4 bg-blueprint opacity-0 group-[.is-active]:opacity-100 transition-opacity duration-300" />
                </Link>
              </motion.div>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

export function Footer() {
  return (
    <footer className="mt-12 border-t border-blueprint/30 bg-paper/60">
      <div className="mx-auto max-w-7xl px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-3 text-blueprint/80">
        <div className="font-mono-tech text-[10px] uppercase tracking-[0.35em]">
          © MMXXVI · Subikshan D
        </div>
        <div className="font-body italic text-base">
          “Building the future, one line of code at a time.”
        </div>
        <div className="font-mono-tech text-[10px] uppercase tracking-[0.35em]">
          Namakkal · Erode · India
        </div>
      </div>
    </footer>
  );
}
