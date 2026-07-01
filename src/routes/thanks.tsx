import { createFileRoute, Link } from "@tanstack/react-router";
import keyboard from "@/assets/keyboard-sketch.jpg";
import { Reveal } from "@/components/vintage";

export const Route = createFileRoute("/thanks")({
  head: () => ({
    meta: [
      { title: "Thank You — Subikshan D" },
      { name: "description", content: "Thank you for visiting. Building the future, one line of code at a time." },
      { property: "og:title", content: "Thank You — Subikshan D" },
      { property: "og:description", content: "Building the future, one line of code at a time." },
    ],
  }),
  component: Thanks,
});

function Thanks() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <img
          src={keyboard}
          alt=""
          width={1280}
          height={640}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-background/70" />

      <div className="relative mx-auto max-w-5xl px-6 py-20 md:py-24 text-center">
        <Reveal delay={0.15}>
          <h1 className="font-display text-[clamp(3rem,10vw,8rem)] leading-[0.9] text-ink">
            THANK YOU
            <br />
            <span className="italic font-serif text-[0.55em]">for visiting.</span>
          </h1>
        </Reveal>
        <Reveal delay={0.3}>
          <svg viewBox="0 0 300 12" className="mx-auto mt-8 h-3 w-72 text-blueprint">
            <path d="M0 6 Q75 0 150 6 T300 6" fill="none" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </Reveal>
        <Reveal delay={0.4}>
          <p className="mx-auto mt-10 max-w-2xl font-body text-2xl md:text-3xl italic text-ink/85">
            “Building the future, one line of code at a time.”
          </p>
        </Reveal>
        <Reveal delay={0.55}>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 border border-ink bg-ink px-7 py-3 font-mono-tech text-xs uppercase tracking-[0.3em] text-background"
            >
              Return home
            </Link>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 border border-blueprint px-7 py-3 font-mono-tech text-xs uppercase tracking-[0.3em] text-ink hover:bg-blueprint hover:text-background transition-colors"
            >
              Revisit the Works
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
