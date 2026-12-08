import { createFileRoute, Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin, Github, Linkedin, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/vintage";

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

function Contact(){return <section className="sd-page"><div className="sd-kicker">06 / CONTACT</div><h1 className="sd-page-title">Let's make <em>something.</em></h1><p className="sd-lead">Let's build something amazing together.</p><div className="sd-contact-list">{lines.map(({Icon,label,value,href})=><Reveal key={label}>{href?<a className="sd-contact-row" href={href} target={href.startsWith("http")?"_blank":undefined} rel="noopener noreferrer"><Icon size={26}/><div><small>{label}</small><strong>{value}</strong></div><ArrowRight/></a>:<div className="sd-contact-row"><Icon size={26}/><div><small>{label}</small><strong>{value}</strong></div></div>}</Reveal>)}</div><Link to="/thanks" className="sd-secondary">Thank you <ArrowRight size={18}/></Link></section>}
