import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { ArrowUpRight, ArrowDown, Code2, Cloud, Palette } from "lucide-react";
import portrait from "@/assets/profile.jpeg";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Subikshan D — Developer & Creative Technologist" }, { name: "description", content: "Full Stack Developer, DevOps Engineer and UI/UX Designer." }] }),
  component: Home,
});

const roles = ["Full Stack Developer", "DevOps Engineer", "UI/UX Designer"];
const doors = [
  { label: "Development", number: "01", color: "#a95739", icon: Code2, to: "/projects" },
  { label: "DevOps", number: "02", color: "#536c83", icon: Cloud, to: "/skills" },
  { label: "Design", number: "03", color: "#657b55", icon: Palette, to: "/skills" },
] as const;

function Home() {
  const reduced = useReducedMotion();
  const [role, setRole] = useState(0);
  const [flipped, setFlipped] = useState(false);
  useEffect(() => {
    if (reduced) return;
    const timer = window.setInterval(() => setRole(i => (i + 1) % roles.length), 2800);
    return () => window.clearInterval(timer);
  }, [reduced]);
  return (
    <div className="sd-home">
      <section className="sd-hero">
        <div className="sd-kicker"><span className="sd-dot" /> INDEPENDENT PORTFOLIO / INDIA</div>
        <motion.div initial={reduced ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : 0.8 }}>
          <h1>Making ideas<br /> <em>work.</em></h1>
          <div className="sd-intro"><span>HI, I'M SUBIKSHAN D.</span>
          <div className="sd-role"><AnimatePresence mode="wait"><motion.span key={role} initial={reduced ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : 0.25 }}>{roles[role]}</motion.span></AnimatePresence></div></div>
          <p>I build digital experiences through code, creativity and continuous learning.</p>
          <div className="sd-actions"><Link to="/projects" className="sd-primary">Explore my work <ArrowUpRight size={18}/></Link><Link to="/contact" className="sd-secondary">Get in touch <ArrowUpRight size={18}/></Link></div>
        </motion.div>
        <a href="#explore" className="sd-scroll">SCROLL TO EXPLORE <ArrowDown size={16}/></a>
      </section>
      <section id="explore" className="sd-section">
        <div className="sd-kicker">01 / EXPLORE</div><h2>Every door.<br/><em>A new possibility.</em></h2>
        <p>Choose a door to discover what I build, deploy and design.</p>
        <div className="sd-doors">{doors.map(({label,number,color,icon:Icon,to}) => <Link key={label} to={to} className="sd-door-link"><div className="sd-door-frame"><div className="sd-door-inside"><Icon size={50}/><span>EXPLORE <ArrowUpRight size={16}/></span></div><div className="sd-door" style={{background:color}}><div className="sd-door-panel">{number}</div><div className="sd-door-panel"/><span className="sd-knob"/></div></div><div className="sd-door-label">{label}<ArrowUpRight size={20}/></div></Link>)}</div>
      </section>
      <section className="sd-section sd-about"><div><div className="sd-kicker">02 / THE PERSON</div><h2>Curious by<br/><em>nature.</em></h2><p>Information Technology student exploring full stack applications, DevOps workflows, UI/UX systems and AI-powered solutions.</p><Link className="sd-secondary" to="/about">More about me <ArrowUpRight size={18}/></Link></div>
        <button className="sd-id" onClick={()=>setFlipped(v=>!v)} aria-pressed={flipped} aria-label="Flip profile card"><div className="sd-id-top">SD / ABILITY CARD <span>02</span></div>{flipped ? <div className="sd-id-back"><h3>My toolkit</h3><p>React · Node.js · Python · Java · SQL · Docker · Kubernetes · Figma</p><span>CLICK TO FLIP BACK</span></div> : <><img src={portrait} alt="Subikshan D"/><div className="sd-id-bottom"><strong>SUBIKSHAN D</strong><span>CLICK TO FLIP</span></div></>}</button>
      </section>
      <section className="sd-section"><div className="sd-kicker">03 / NEXT CHAPTER</div><h2>Always<br/><em>learning.</em></h2><div className="sd-chapters"><Link to="/journey">My journey <ArrowUpRight/></Link><Link to="/education">Education <ArrowUpRight/></Link><Link to="/skills">Technical toolkit <ArrowUpRight/></Link></div></section>
      <section className="sd-section sd-end"><div className="sd-kicker">04 / CONTACT</div><h2>Let's make<br/><em>something.</em></h2><Link to="/contact" className="sd-primary">Start a conversation <ArrowUpRight size={18}/></Link></section>
    </div>
  );
}
