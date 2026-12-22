import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import portrait from "../../assets/sanketh-portrait.webp";

const paths = [
  { id: "about", title: "The founder", description: "My story & background", icon: "SG", tone: "amber" },
  { id: "work", title: "Recruiter", description: "Experience & skills", icon: "R", tone: "rose" },
  { id: "projects", title: "Developer", description: "Projects & technical work", icon: "</>", tone: "violet" },
  { id: "services", title: "Client", description: "Services & collaboration", icon: "+", tone: "blue" },
];

export default function EntryScene({ onChoose }: { onChoose: (chapter: string) => void }) {
  const root = useRef<HTMLElement>(null);
  const [intro, setIntro] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    const timer = window.setTimeout(() => setIntro(false), 1600);
    return () => window.clearTimeout(timer);
  }, []);
  useEffect(() => {
    root.current?.focus();
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") onChoose("hero"); };
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [onChoose]);
  return (
    <motion.main ref={root} tabIndex={-1} className="entry-scene" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .45 }}>
      <AnimatePresence>
        {intro && <motion.div className="title-sequence" initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .38 }}>
          <button type="button" className="title-skip" onClick={() => setIntro(false)}>Skip intro ↗</button><motion.img src={portrait} alt="" initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 1.6 }} />
          <motion.div className="title-sequence-copy" initial={{ opacity: 0, y: 20, letterSpacing: ".09em" }} animate={{ opacity: 1, y: 0, letterSpacing: "-.02em" }} transition={{ duration: .65 }}>
            <small>SOFTWARE DEVELOPMENT / QUALITY / AUTOMATION</small><strong>SANKETH <span>GANJI</span></strong><p>Building reliable digital experiences.</p>
          </motion.div>
        </motion.div>}
      </AnimatePresence>
      <div className="entry-top" aria-hidden={intro || undefined}><span className="cinema-logo">SG<span>.</span></span><button type="button" onClick={() => onChoose("hero")} className="entry-skip" tabIndex={intro ? -1 : 0}>Skip to portfolio ↗</button></div>
      <div className="entry-content" aria-hidden={intro || undefined}>
        <p className="entry-person">SANKETH GANJI <span> / PORTFOLIO</span></p>
        <h1>How would you like to explore?</h1>
        <p className="entry-sub">Choose a path tailored to your interest.</p>
        <div className="entry-grid">
          {paths.map((path, i) => <motion.button key={path.id} type="button" tabIndex={intro ? -1 : 0} onClick={() => onChoose(path.id)} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .07 * i }} whileHover={{ y: -6 }} className={`entry-card tone-${path.tone}`}>
            <div className="entry-art" aria-hidden="true">{path.id === "about" ? <img src={portrait} alt="" /> : path.icon}</div><div className="entry-card-text"><strong>{path.title}</strong><small>{path.description}</small></div><span className="entry-card-arrow" aria-hidden="true">↗</span>
          </motion.button>)}
        </div>
      </div>
    </motion.main>
  );
}
