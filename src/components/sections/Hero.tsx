import { motion } from "framer-motion";
import portrait from "../../assets/sanketh-portrait.webp";
import { getLenis } from "../../hooks/useLenis";

export function goToChapter(id: string) {
  const element = document.getElementById(id);
  if (!element) return;
  const lenis = getLenis();
  if (lenis) lenis.scrollTo(element, { duration: 1.2, offset: -84 });
  else element.scrollIntoView({ behavior: "smooth" });
}

export const chapters = [
  { id: "about", title: "The person", subtitle: "About me", symbol: "SG", tone: "amber" },
  { id: "projects", title: "The work", subtitle: "Featured projects", symbol: "</>", tone: "violet" },
  { id: "tech", title: "The toolkit", subtitle: "Explore technical skills", symbol: "{ }", tone: "blue" },
  { id: "services", title: "Let's collaborate", subtitle: "Services & enquiries", symbol: "↗", tone: "rose" },
];

export const Chapters = () => (
  <section className="chapter-shelf" aria-labelledby="chapter-title">
    <div className="chapter-heading"><h2 id="chapter-title">Explore the portfolio</h2><span>Choose your next chapter</span></div>
    <div className="chapter-grid">
      {chapters.map(chapter => (
        <motion.button type="button" key={chapter.id} onClick={() => goToChapter(chapter.id)} whileHover={{ y: -5 }} whileTap={{ scale: .98 }} className={`chapter-card tone-${chapter.tone}`}>
          <span className="chapter-symbol" aria-hidden="true">{chapter.symbol}</span><div className="chapter-card-copy"><strong>{chapter.title}</strong><small>{chapter.subtitle}</small></div><span className="chapter-arrow" aria-hidden="true">↗</span>
        </motion.button>
      ))}
    </div>
  </section>
);

const Hero = () => (
  <section id="hero" className="cinema-hero">
    <div className="cinema-light" aria-hidden="true" />
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .75 }} className="cinema-copy">
      <p className="cinema-kicker"><span /> Software developer · Hyderabad</p>
      <h1>SANKETH <span>GANJI.</span></h1>
      <p className="cinema-role">Development. Quality. Automation.</p>
      <div className="cinema-metadata"><span>3+ years of experience</span><span>Open to projects</span><span>Full stack & QA</span></div>
      <p className="cinema-description">I turn ideas into reliable software — building web and mobile applications, finding release-blocking bugs, and automating repetitive business workflows.</p>
      <div className="cinema-actions">
        <button type="button" className="cinema-primary" onClick={() => goToChapter("projects")}><span aria-hidden="true">▶</span> Explore my work</button>
        <button type="button" className="cinema-secondary" onClick={() => goToChapter("contact")}>Discuss your project <span aria-hidden="true">↗</span></button>
      </div>
      <a className="cinema-business" href="https://appvexa.in/" target="_blank" rel="noopener noreferrer">Business enquiries through Appvexa Solutions ↗</a>
    </motion.div>
    <motion.div initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .95 }} className="portrait-stage">
      <div className="portrait-halo" aria-hidden="true" />
      <div className="portrait-poster"><img src={portrait} alt="Sanketh Ganji" width="498" height="500" /><div className="portrait-vignette" aria-hidden="true" /></div>
      <div className="portrait-caption"><span>Sanketh Ganji</span><small>Software developer</small></div>
    </motion.div>
  </section>
);

export default Hero;
