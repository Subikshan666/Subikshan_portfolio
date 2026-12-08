import { createFileRoute } from "@tanstack/react-router";
import { MapPin, GraduationCap } from "lucide-react";
import portrait from "@/assets/profile.jpeg";
import { Reveal } from "@/components/vintage";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Subikshan D" },
      { name: "description", content: "Information Technology student passionate about full stack, DevOps, UI/UX, and AI-powered solutions." },
      { property: "og:title", content: "About — Subikshan D" },
      { property: "og:description", content: "An IT student building impactful digital products." },
    ],
  }),
  component: About,
});

function About(){
 return <section className="sd-page"><div className="sd-kicker">02 / ABOUT</div><h1 className="sd-page-title">A curious <em>mind.</em></h1><div className="sd-split"><Reveal><img className="sd-portrait" src={portrait} alt="Subikshan D"/></Reveal><Reveal><p className="sd-lead">I am an Information Technology student passionate about creating impactful digital products and solving real-world problems through technology.</p><p className="sd-copy">I enjoy working on full stack applications, DevOps workflows, UI/UX systems, and AI-powered solutions. I continuously explore modern technologies and improve my development, deployment, and design skills through projects and hands-on learning.</p><div className="sd-detail"><MapPin/> Namakkal, Tamil Nadu, India</div><div className="sd-detail"><GraduationCap/> Erode, Tamil Nadu, India</div></Reveal></div></section>
}
