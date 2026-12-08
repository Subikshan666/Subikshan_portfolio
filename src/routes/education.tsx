import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/vintage";

export const Route = createFileRoute("/education")({
  head: () => ({
    meta: [
      { title: "Education — Subikshan D" },
      {
        name: "description",
        content:
          "Academic background of Subikshan D, including college at Kongu Engineering College and schoolings at Vivekananda and R.N. Oxford.",
      },
      { property: "og:title", content: "Education — Subikshan D" },
      { property: "og:description", content: "Academic record and schoolings." },
    ],
  }),
  component: Education,
});

const education=[["2023 — 2027","Kongu Engineering College","Bachelor of Technology in Information Technology","Erode, Tamil Nadu"],["2021 — 2023","Vivekananda Hr. Sec. School","Higher Secondary Course (HSC)",""],["2020 — 2021","R.N. Oxford Matriculation School","Secondary School Leaving Certificate (SSLC)",""]];
function Education(){return <section className="sd-page"><div className="sd-kicker">05 / EDUCATION</div><h1 className="sd-page-title">Always <em>learning.</em></h1><div className="sd-timeline">{education.map(([year,name,course,location])=><Reveal key={name}><article className="sd-education"><span>{year}</span><div><h2>{name}</h2><p>{course}</p>{location&&<p>{location}</p>}</div></article></Reveal>)}</div></section>}
