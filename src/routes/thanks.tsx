import { createFileRoute, Link } from "@tanstack/react-router";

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

function Thanks(){return <section className="sd-page sd-thanks"><div className="sd-kicker">07 / UNTIL NEXT TIME</div><h1 className="sd-page-title">Thank <em>you.</em></h1><p className="sd-lead">Building the future, one line of code at a time.</p><div className="sd-actions"><Link to="/" className="sd-primary">Return home</Link><Link to="/projects" className="sd-secondary">Revisit the work</Link></div></section>}
