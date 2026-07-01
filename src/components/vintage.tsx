import { useRouterState } from "@tanstack/react-router";
import { motion, type HTMLMotionProps } from "framer-motion";
import { useMemo, type ReactNode } from "react";

const GRAIN_SVG =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.55'/></svg>\")";

const easeOut = [0.22, 1, 0.36, 1] as const;

const DUST_COUNT = 18;

type DustParticle = {
  id: number;
  left: string;
  top: string;
  size: number;
  opacity: number;
  duration: number;
  delay: number;
  driftX: number;
  driftY: number;
  blur: number;
};

function createDustParticles(): DustParticle[] {
  return Array.from({ length: DUST_COUNT }, (_, id) => ({
    id,
    left: `${(id * 17 + 7) % 100}%`,
    top: `${(id * 23 + 11) % 100}%`,
    size: 1 + ((id * 3) % 4),
    opacity: 0.12 + ((id * 5) % 30) / 100,
    duration: 14 + ((id * 7) % 18),
    delay: -((id * 11) % 24),
    driftX: ((id % 9) - 4) * 12,
    driftY: -20 - ((id % 7) * 14),
    blur: 0,
  }));
}

export function FilmGrain() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[3] opacity-[0.07] mix-blend-multiply vintage-layer"
      style={{ backgroundImage: GRAIN_SVG, backgroundSize: "200px 200px" }}
    />
  );
}

export function DustParticles() {
  const particles = useMemo(() => createDustParticles(), []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[4] overflow-hidden vintage-layer hidden sm:block">
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute rounded-full animate-dust-float bg-[oklch(0.45_0.08_55)] will-change-transform"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            filter: p.blur ? `blur(${p.blur}px)` : undefined,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            ["--dust-x" as string]: `${p.driftX}px`,
            ["--dust-y" as string]: `${p.driftY}px`,
            ["--dust-o" as string]: String(p.opacity),
          }}
        />
      ))}
      {Array.from({ length: 4 }, (_, i) => (
        <span
          key={`mote-${i}`}
          className="absolute rounded-full animate-dust-mote bg-sepia/30"
          style={{
            left: `${(i * 31 + 5) % 95}%`,
            top: `${(i * 19 + 10) % 90}%`,
            width: 3 + (i % 2),
            height: 3 + (i % 2),
            animationDuration: `${22 + i * 2}s`,
            animationDelay: `${-i * 3}s`,
          }}
        />
      ))}
    </div>
  );
}

export function VintageWash() {
  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[2] bg-[radial-gradient(ellipse_120%_80%_at_50%_0%,oklch(0.72_0.06_65/0.12),transparent_55%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[2] opacity-[0.35] mix-blend-multiply bg-[linear-gradient(180deg,oklch(0.55_0.08_55/0.06)_0%,transparent_40%,oklch(0.4_0.06_250/0.04)_100%)]"
      />
    </>
  );
}

export function PaperStains() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[2] vintage-layer">
      <div className="absolute -left-8 top-24 h-48 w-48 rounded-full bg-sepia/10" />
      <div className="absolute -right-12 bottom-32 h-56 w-56 rounded-full bg-accent/12" />
      {/* Corner foxing */}
      <div
        className="absolute left-0 top-0 h-40 w-40 opacity-[0.14]"
        style={{
          background:
            "radial-gradient(ellipse at 0% 0%, oklch(0.5 0.1 55) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute right-0 bottom-0 h-48 w-48 opacity-[0.12]"
        style={{
          background:
            "radial-gradient(ellipse at 100% 100%, oklch(0.45 0.08 50) 0%, transparent 65%)",
        }}
      />
    </div>
  );
}

/** Global vintage atmosphere — lightweight static + minimal motion */
export function VintageAtmosphere() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[2] vintage-atmosphere">
      <VintageWash />
      <PaperStains />
      <DustParticles />
      <FilmGrain />
    </div>
  );
}

export function CornerTicks() {
  const C = ({ className }: { className: string }) => (
    <svg viewBox="0 0 40 40" className={`absolute h-8 w-8 text-blueprint/60 ${className}`}>
      <path d="M2 14 V2 H14" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="2" cy="2" r="1.5" fill="currentColor" />
    </svg>
  );
  return (
    <>
      <C className="top-0 left-0" />
      <C className="top-0 right-0 rotate-90" />
      <C className="bottom-0 right-0 rotate-180" />
      <C className="bottom-0 left-0 -rotate-90" />
    </>
  );
}

export function BlueprintFrame({
  children,
  className = "",
  grid = true,
  hover = true,
}: {
  children: ReactNode;
  className?: string;
  grid?: boolean;
  hover?: boolean;
}) {
  return (
    <div
      className={`relative paper-card rounded-sm overflow-hidden ${grid ? "blueprint-grid-fine" : ""} ${hover ? "hover-lift" : ""} ${className}`}
    >
      <CornerTicks />
      {children}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  className = "",
}: {
  eyebrow?: string;
  title: string;
  className?: string;
}) {
  return (
    <div className={`text-center mb-6 md:mb-8 ${className}`}>
      {eyebrow && (
        <div className="font-mono-tech text-xs uppercase tracking-[0.4em] text-blueprint/70 mb-3">
          — {eyebrow} —
        </div>
      )}
      <motion.h2
        className="font-display text-4xl md:text-6xl text-ink leading-none"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: easeOut }}
      >
        {title}
      </motion.h2>
      <svg viewBox="0 0 300 12" className="mx-auto mt-2 h-2 w-48 text-blueprint/70">
        <path
          d="M0 6 Q75 0 150 6 T300 6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <circle cx="0" cy="6" r="2" fill="currentColor" />
        <circle cx="300" cy="6" r="2" fill="currentColor" />
      </svg>
    </div>
  );
}

export function Reveal({
  children,
  delay = 0,
  className = "",
  variant = "up",
  ...rest
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  variant?: "up" | "fade" | "scale" | "left" | "right";
} & HTMLMotionProps<"div">) {
  const variants = {
    up: { opacity: 0, y: 20 },
    fade: { opacity: 0 },
    scale: { opacity: 0, scale: 0.97 },
    left: { opacity: 0, x: -20 },
    right: { opacity: 0, x: 20 },
  };
  const visible = { opacity: 1, y: 0, x: 0, scale: 1 };

  return (
    <motion.div
      initial={variants[variant]}
      whileInView={visible}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay, ease: easeOut }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05, delayChildren: 0.05 },
  },
};

export const staggerItem = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: easeOut },
  },
};

export function StaggerGrid({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-40px" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div variants={staggerItem} className={className}>
      {children}
    </motion.div>
  );
}

export function AnimatedDisplayTitle({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  return (
    <motion.h1
      className={className}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: easeOut }}
    >
      {text}
    </motion.h1>
  );
}

export function FloatingFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`animate-gentle-float ${className}`}>{children}</div>;
}

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: easeOut }}
    >
      {children}
    </motion.div>
  );
}

export function ScrollCue() {
  return (
    <div className="flex items-center justify-center gap-3 font-mono-tech text-[10px] uppercase tracking-[0.4em] text-blueprint/60 animate-scroll-cue">
      <span className="h-px w-12 bg-blueprint/40" />
      <span className="animate-scroll-bounce">Scroll to explore</span>
      <span className="h-px w-12 bg-blueprint/40" />
    </div>
  );
}
