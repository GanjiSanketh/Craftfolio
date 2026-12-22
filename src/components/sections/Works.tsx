import { motion } from "framer-motion";

import { SectionWrapper } from "../../hoc";
import { styles } from "../../constants/styles";
import { fadeIn } from "../../utils/motion";

interface CaseStudy {
  id: string;
  name: string;
  tagline: string;
  description: string;
  challenge: string;
  solution: string;
  tech: string[];
  impact: string;
  year: string;
  accentColor: string;
  sourceLink?: string;
}

const CASE_STUDIES: CaseStudy[] = [
  {
    "id": "01",
    "name": "AutoTestAI",
    "tagline": "Independent project · AI-assisted QA",
    "description": "An AI-driven automated testing and defect-management platform under development.",
    "challenge": "Bring test generation, execution and defect reporting into a structured workflow.",
    "solution": "Designed a modular ASP.NET Core and React foundation with Playwright workers, human review and an AI provider abstraction.",
    "tech": [
      "React",
      ".NET",
      "PostgreSQL",
      "Playwright",
      "Docker"
    ],
    "impact": "Public repository · Foundation and architecture documented",
    "year": "2026",
    "accentColor": "#6366F1",
    "sourceLink": "https://github.com/GanjiSanketh/AutoTestAi"
  },
  {
    "id": "02",
    "name": "Vrindaya",
    "tagline": "Independent project · E-commerce",
    "description": "A fashion storefront with a marketing administration platform.",
    "challenge": "Manage product content and customer campaigns alongside the storefront.",
    "solution": "Angular storefront and admin tools backed by Firebase, with a .NET background worker for campaign delivery.",
    "tech": [
      "Angular",
      ".NET",
      "Firebase",
      "WhatsApp API"
    ],
    "impact": "Public repository · Beta project",
    "year": "2026",
    "accentColor": "#8B5CF6",
    "sourceLink": "https://github.com/GanjiSanketh/vrindaya"
  },
  {
    "id": "03",
    "name": "Business Website Demo Generator",
    "tagline": "Independent project · Web automation",
    "description": "An authorized admin tool for creating and managing personalized business website demos.",
    "challenge": "Make it easier to prepare tailored website previews for businesses.",
    "solution": "Template selection, customizable content and themes, real-time preview, publishing and optional custom domains.",
    "tech": [
      "Angular",
      "TypeScript",
      "Firebase",
      "SSR"
    ],
    "impact": "Public repository · Demo-generation workflow",
    "year": "2026",
    "accentColor": "#0EA5E9",
    "sourceLink": "https://github.com/GanjiSanketh/business-website-demo-generator"
  },
  {
    "id": "04",
    "name": "Enterprise HR & Approval Systems",
    "tagline": "Professional experience · Workflow development",
    "description": "Contributed to enterprise applications supporting HR operations and approval workflows.",
    "challenge": "Manage multi-level approvals and employee self-service processes.",
    "solution": "Worked on full-stack interfaces, backend APIs and workflow features using Angular, .NET and PostgreSQL.",
    "tech": [
      "Angular",
      ".NET Core",
      "PostgreSQL",
      "REST API"
    ],
    "impact": "Professional work · Source code not public",
    "year": "2024",
    "accentColor": "#6366F1"
  }
];

const CaseStudyCard = ({ study, index }: { study: CaseStudy; index: number }) => (
  <motion.div
    variants={fadeIn("up", "spring", index * 0.12, 0.6)}
    whileHover={{ y: -4 }}
    transition={{ duration: 0.25 }}
    className="project-card rounded-2xl bg-surface border border-border overflow-hidden hover:border-gold/25 hover:shadow-card-hover transition-all duration-300"
    style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}
  >
    <div className="project-cover" style={{ "--project-accent": study.accentColor } as React.CSSProperties}>
      <span className="project-cover-type">{study.tagline.split(" · ")[1]}</span>
      <h3 className="project-cover-name">{study.name}</h3>
      <div className="project-cover-art" aria-hidden="true"><i /><i /><i /></div>
    </div>

    <div className="p-7">
      {/* Header row */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <span className="font-mono-custom text-[10px] text-secondary/60 tracking-widest uppercase">
            {study.year}
          </span>
          
          <p className="text-sm font-medium mt-0.5" style={{ color: study.accentColor }}>
            {study.tagline}
          </p>
        </div>
        {study.sourceLink && (
        <a
          href={study.sourceLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-shrink-0 w-9 h-9 rounded-xl border border-border flex items-center justify-center hover:border-gold/30 hover:bg-gold/5 transition-all duration-200"
          aria-label={`View ${study.name} repository`}
        >
          <svg className="w-4 h-4 text-secondary" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
          </svg>
        </a>
        )}
      </div>

      {/* Description */}
      <p className="text-[13.5px] text-secondary leading-relaxed mb-5">{study.description}</p>

      {/* Challenge / Solution */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5 p-4 rounded-xl bg-surface-elevated">
        <div>
          <p className="font-mono-custom text-[9px] tracking-[0.3em] uppercase mb-1.5" style={{ color: study.accentColor }}>
            Challenge
          </p>
          <p className="text-[12.5px] text-secondary leading-relaxed">{study.challenge}</p>
        </div>
        <div>
          <p className="font-mono-custom text-[9px] tracking-[0.3em] uppercase mb-1.5" style={{ color: study.accentColor }}>
            Solution
          </p>
          <p className="text-[12.5px] text-secondary leading-relaxed">{study.solution}</p>
        </div>
      </div>

      {/* Tech tags */}
      <div className="flex flex-wrap gap-1.5 mb-5">
        {study.tech.map((t) => (
          <span
            key={t}
            className="text-[11px] px-2.5 py-1 rounded-md font-mono-custom border border-gold/20 text-gold/80"
            style={{ background: "rgba(99,102,241,0.05)" }}
          >
            {t}
          </span>
        ))}
      </div>

      {/* Impact */}
      <div
        className="flex items-center gap-3 pt-4 border-t border-border"
      >
        <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: study.accentColor }} />
        <p className="text-[13px] font-medium text-white-100">{study.impact}</p>
      </div>
    </div>
  </motion.div>
);

const Works = () => (
  <div>
    <motion.div variants={fadeIn("", "", 0, 0.5)} className="mb-12">
      <p className={styles.sectionSubText}>My work</p>
      <h2 className={`${styles.sectionHeadText} mt-2`}>
        Featured <span className="text-gradient-gold">Projects</span>
      </h2>
      <p className="text-secondary text-[15px] leading-relaxed mt-4 max-w-2xl">
        Selected independent projects and professional experience. Open repositories provide technical evidence; enterprise details are kept general.
      </p>
    </motion.div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      {/* First card spans full width on large screens */}
      <div className="lg:col-span-1">
        <CaseStudyCard study={CASE_STUDIES[0]} index={0} />
      </div>
      {CASE_STUDIES.slice(1).map((study, i) => (
        <CaseStudyCard key={study.id} study={study} index={i + 1} />
      ))}
    </div>
  </div>
);

export default SectionWrapper(Works, "projects");
