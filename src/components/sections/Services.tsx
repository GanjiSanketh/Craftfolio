import { motion } from "framer-motion";
import { SectionWrapper } from "../../hoc";
import { styles } from "../../constants/styles";
import { fadeIn } from "../../utils/motion";
import { getLenis } from "../../hooks/useLenis";

const offerings = [
  { icon: "✓", title: "QA & API Testing", description: "Find release-blocking defects before your customers do.", deliverables: "Test scenarios, reproducible bug reports, API checks and a prioritized QA summary." },
  { icon: "↗", title: "Performance Testing", description: "Understand how your application behaves under agreed traffic levels.", deliverables: "Authorized load scenarios, latency and error analysis, and recommendations." },
  { icon: "</>", title: "App Rescue & Development", description: "Fix an existing application or move a web or mobile MVP toward launch.", deliverables: "Scoped implementation, bug fixes, integration checks and a handover." },
  { icon: "⚙", title: "Business Automation", description: "Replace repetitive work with practical, maintainable workflows.", deliverables: "Requirements review, workflow implementation, testing and documentation." },
];

const scrollToContact = () => {
  const contact = document.getElementById("contact");
  if (!contact) return;
  const lenis = getLenis();
  if (lenis) lenis.scrollTo(contact, { duration: 1.4 });
  else contact.scrollIntoView({ behavior: "smooth" });
};

const Services = () => (
  <div>
    <motion.div variants={fadeIn("", "", 0, 0.5)} className="mb-10">
      <h2 className={styles.sectionHeadText}>How I can <span className="text-gradient-gold">help</span></h2>
      <p className="text-secondary text-[15px] leading-relaxed mt-4 max-w-2xl">
        Project-based support for founders, agencies and small teams. Scope, timelines and pricing are agreed before work begins.
      </p>
    </motion.div>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
      {offerings.map((offer, index) => (
        <motion.article key={offer.title} variants={fadeIn("up", "spring", index * 0.1, 0.6)}
          className="service-card p-7 rounded-2xl bg-surface border border-border transition-colors">
          <div className="service-icon" aria-hidden="true">{offer.icon}</div>
          <h3 className="text-xl font-bold text-white-100 mb-2">{offer.title}</h3>
          <p className="text-secondary text-sm leading-relaxed mb-4">{offer.description}</p>
          <p className="font-semibold text-gold text-xs mb-1">Typical deliverables</p>
          <p className="text-secondary text-sm leading-relaxed">{offer.deliverables}</p>
        </motion.article>
      ))}
    </div>
    <div className="service-cta mt-7 flex flex-wrap items-center gap-4">
      <button type="button" onClick={scrollToContact} className="px-6 py-3 rounded-xl bg-gold text-white text-sm font-semibold hover:bg-gold-light transition-colors">Request a quote</button>
      <a href="https://www.appvexa.in/" target="_blank" rel="noopener noreferrer" className="text-gold text-sm font-semibold hover:underline">Business enquiries — Appvexa Solutions</a>
    </div>
  </div>
);

export default SectionWrapper(Services, "services");
