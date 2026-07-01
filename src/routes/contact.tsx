import { createFileRoute, Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin, Github, Linkedin, ArrowRight } from "lucide-react";
import contact from "@/assets/contact-sketch.jpg";
import { BlueprintFrame, Reveal, SectionHeading } from "@/components/vintage";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Subikshan D" },
      { name: "description", content: "Get in touch with Subikshan D. Email subikshan390@gmail.com or call +91 9363666400." },
      { property: "og:title", content: "Contact — Subikshan D" },
      { property: "og:description", content: "Let's build something amazing together." },
    ],
  }),
  component: Contact,
});

const lines = [
  { Icon: Mail, label: "Email", value: "subikshan390@gmail.com", href: "mailto:subikshan390@gmail.com" },
  { Icon: Phone, label: "Phone", value: "+91 9363666400", href: "tel:+919363666400" },
  { Icon: MapPin, label: "Location", value: "Namakkal, Tamil Nadu", href: null },
  { Icon: Github, label: "GitHub", value: "GitHub", href: "https://github.com/Subikshan666/", linkLabel: true },
  {
    Icon: Linkedin,
    label: "LinkedIn",
    value: "LinkedIn",
    href: "https://www.linkedin.com/in/subikshan-d-224056320/",
    linkLabel: true,
  },
];

function Contact() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-10 md:py-12">
      <Reveal>
        <SectionHeading title="CONTACT" />
        <p className="mx-auto mt-6 max-w-2xl text-center font-body text-2xl italic text-ink/80">
          “Let's build something amazing together.”
        </p>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <Reveal className="lg:col-span-5">
          <BlueprintFrame className="p-3">
            <img
              src={contact}
              alt="Vintage sketch of a smartphone and pencil holder"
              width={1024}
              height={768}
              loading="lazy"
              className="w-full h-auto"
            />
          </BlueprintFrame>
        </Reveal>

        <Reveal delay={0.15} className="lg:col-span-7">
          <BlueprintFrame className="p-8 md:p-10">
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.4em] text-blueprint/70 mb-6">
              — Correspondence Register —
            </div>
            <ul className="divide-y divide-blueprint/20">
              {lines.map(({ Icon, label, value, href, linkLabel }) => {
                const content = (
                  <div className="flex items-center gap-5 py-5 group">
                    <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-blueprint/50 blueprint-grid-fine">
                      <Icon className="h-5 w-5 text-blueprint" strokeWidth={1.4} />
                    </div>
                    <div className="flex-1">
                      {!linkLabel && (
                        <div className="font-mono-tech text-[10px] uppercase tracking-[0.3em] text-blueprint/70">
                          {label}
                        </div>
                      )}
                      <div
                        className={`font-serif text-lg text-ink transition-colors ${
                          href ? "group-hover:text-blueprint underline-offset-4 group-hover:underline" : ""
                        }`}
                      >
                        {value}
                      </div>
                    </div>
                    {href && <ArrowRight size={16} className="text-blueprint/60 group-hover:translate-x-1 transition-transform" />}
                  </div>
                );
                return (
                  <li key={label}>
                    {href ? (
                      <a
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        className="block"
                      >
                        {content}
                      </a>
                    ) : (
                      content
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="mt-8 flex justify-end">
              <Link
                to="/thanks"
                className="inline-flex items-center gap-2 border border-ink bg-ink px-6 py-3 font-mono-tech text-xs uppercase tracking-[0.3em] text-background hover:gap-3 transition-all"
              >
                Thank you <ArrowRight size={14} />
              </Link>
            </div>
          </BlueprintFrame>
        </Reveal>
      </div>
    </section>
  );
}
