import { useState } from "react";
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
    "accentColor": "#AE3614",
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
    "accentColor": "#AE6515",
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
    "accentColor": "#9C7B12",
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
    "accentColor": "#AE3614"
  }
];

const Works = () => {
  const [selected, setSelected] = useState(0);
  const study = CASE_STUDIES[selected];
  return <div>
    <motion.div variants={fadeIn("", "", 0, 0.5)} className="mb-8">
      <p className={styles.sectionSubText}>Selected work</p>
      <h2 className={`${styles.sectionHeadText} mt-2`}>Project <span className="text-gradient-gold">spotlight</span></h2>
      <p className="text-secondary mt-4 max-w-2xl">Browse public projects and professional experience.</p>
    </motion.div>
    <div className="project-selector" aria-label="Select a project">
      {CASE_STUDIES.map((item,i) => <motion.button type="button" whileHover={{y:-4}} key={item.id} aria-pressed={selected === i} onClick={() => setSelected(i)} className="project-cover project-poster" style={{"--project-accent": item.accentColor} as React.CSSProperties}>
        <span className="project-cover-type">{item.tagline.split(" · ")[1]}</span><span className="project-cover-name">{item.name}</span><div className="project-cover-art" aria-hidden="true"><i/><i/><i/></div>
      </motion.button>)}
    </div>
    <motion.article key={study.id} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} className="project-detail" aria-live="polite">
      <div><p className={styles.sectionSubText}>Selected case study / {study.year}</p><h3>{study.name}</h3><p className="text-secondary">{study.description}</p></div>
      <div><p className={styles.sectionSubText}>Challenge</p><p>{study.challenge}</p></div>
      <div><p className={styles.sectionSubText}>Solution</p><p>{study.solution}</p></div>
      <div className="project-detail-footer"><div><p className="project-tech">{study.tech.join(" / ")}</p><p className="text-secondary text-sm">{study.impact}</p></div>{study.sourceLink && <a className="cinema-primary" href={study.sourceLink} target="_blank" rel="noopener noreferrer">View repository ↗</a>}</div>
    </motion.article>
  </div>;
};

export default SectionWrapper(Works, "projects");
