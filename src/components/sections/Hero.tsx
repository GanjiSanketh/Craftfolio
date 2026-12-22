import { motion } from "framer-motion";
import { getLenis } from "../../hooks/useLenis";

const scrollTo = (id: string) => {
  const element = document.getElementById(id);
  if (!element) return;
  const lenis = getLenis();
  if (lenis) lenis.scrollTo(element, { duration: 1.2 });
  else element.scrollIntoView({ behavior: "smooth" });
};

const capabilities = [
  { tag: "Build", title: "Web & mobile apps", detail: "Angular · .NET · Flutter", icon: "</>", tone: "mint" },
  { tag: "Validate", title: "QA & API testing", detail: "Regression · Performance", icon: "✓", tone: "blue" },
  { tag: "Improve", title: "Workflow automation", detail: "Integrations · Reporting", icon: "↗", tone: "violet" },
];

const Hero = () => (
  <section id="hero" className="hero-shell">
    <div className="hero-grid" aria-hidden="true" />
    <div className="hero-content">
      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55 }} className="hero-copy">
        <div className="hero-availability"><span /> Open to projects & opportunities</div>
        <p className="hero-name">Sanketh Ganji · Software Developer</p>
        <h1>Build better.<br /><span>Ship with confidence.</span></h1>
        <p className="hero-intro">I help founders and teams build reliable software, find release-blocking bugs and automate the work that slows them down.</p>
        <div className="hero-actions">
          <button type="button" className="primary-hero-button" onClick={() => scrollTo("contact")}>Discuss your project <span aria-hidden="true">↗</span></button>
          <button type="button" className="secondary-hero-button" onClick={() => scrollTo("projects")}>Explore my work <span aria-hidden="true">↓</span></button>
        </div>
        <div className="hero-proof"><strong>3+ years</strong><span>Enterprise software development</span></div>
      </motion.div>
      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .7, delay: .1 }} className="hero-visual">
        <div className="visual-orbit orbit-one" aria-hidden="true" />
        <div className="visual-orbit orbit-two" aria-hidden="true" />
        <div className="visual-panel">
          <div className="visual-panel-head"><div className="visual-mark">SG</div><div><strong>Software delivery</strong><span>Development · Quality · Automation</span></div></div>
          <div className="visual-steps">
            {capabilities.map((item, i) => <motion.div key={item.tag} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .2 + i * .12 }} className={`visual-step ${item.tone}`}>
              <div className="visual-step-icon" aria-hidden="true">{item.icon}</div>
              <div><p>{item.tag}</p><h2>{item.title}</h2><span>{item.detail}</span></div>
            </motion.div>)}
          </div>
          <a className="visual-link" href="https://www.appvexa.in/" target="_blank" rel="noopener noreferrer">Business enquiries via Appvexa Solutions <span aria-hidden="true">↗</span></a>
        </div>
      </motion.div>
    </div>
    <div className="hero-stack" aria-label="Core technologies"><span>Angular</span><span>ASP.NET Core</span><span>PostgreSQL</span><span>Flutter</span><span>Playwright</span></div>
  </section>
);

export default Hero;
