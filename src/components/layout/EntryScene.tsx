import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import portrait from "../../assets/sanketh-portrait.webp";

const paths = [
  { id: "about", title: "Get to know me", description: "Background & experience", icon: "SG", tone: "amber" },
  { id: "services", title: "Work with me", description: "Services & solutions", icon: "↗", tone: "rose" },
  { id: "projects", title: "View projects", description: "Selected case studies", icon: "</>", tone: "violet" },
  { id: "tech", title: "Explore skills", description: "Tools & technologies", icon: "{ }", tone: "blue" },
];

export default function EntryScene({ onChoose }: { onChoose: (chapter: string) => void }) {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    root.current?.focus();
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") onChoose("hero"); };
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [onChoose]);
  return (
    <motion.main ref={root} tabIndex={-1} className="entry-scene" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .45 }}>
      <div className="entry-top"><span className="cinema-logo">SG<span>.</span></span><button type="button" onClick={() => onChoose("hero")} className="entry-skip">Skip to portfolio ↗</button></div>
      <div className="entry-content">
        <motion.div className="entry-person" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5 }}>
          <img src={portrait} alt="Sanketh Ganji" width="72" height="72" />
          <div><p>SANKETH GANJI</p><span>Software development · QA · Automation</span></div>
        </motion.div>
        <h1>Choose your <em>chapter.</em></h1>
        <p className="entry-sub">Explore my portfolio from the perspective that matters to you.</p>
        <div className="entry-grid">
          {paths.map((path, i) => <motion.button key={path.id} type="button" onClick={() => onChoose(path.id)} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .07 * i }} whileHover={{ y: -6 }} className={`entry-card tone-${path.tone}`}>
            <div className="entry-art" aria-hidden="true">{path.icon}</div><div className="entry-card-text"><strong>{path.title}</strong><small>{path.description}</small></div><span className="entry-card-arrow" aria-hidden="true">↗</span>
          </motion.button>)}
        </div>
      </div>
    </motion.main>
  );
}
