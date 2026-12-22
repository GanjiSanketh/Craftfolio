/** Template by Sushmita Dasari (Portfolio_series); adapted for Sanketh Ganji with permission confirmed by the site owner. */
export type Palette = { from: string; via: string; to: string; accent: string };
const crimson: Palette = {from:'#24060b',via:'#6e0d1d',to:'#09070a',accent:'#ff3d5a'};
const amber: Palette = {from:'#1c1003',via:'#6b3c06',to:'#0a0806',accent:'#ffb547'};
const ocean: Palette = {from:'#04121f',via:'#0f4c6e',to:'#05080d',accent:'#4cc9ff'};
const violet: Palette = {from:'#120822',via:'#3d1a6e',to:'#07060c',accent:'#b98bff'};
const jade: Palette = {from:'#03150f',via:'#0d5a40',to:'#050a08',accent:'#46e3a8'};
export const profile = {
 fullName:'Sanketh Ganji', displayName:'Sanketh Ganji', firstName:'SANKETH', seriesTag:'THE SERIES',
 originalLabel:'A GANJI ORIGINAL', role:'Software Developer', tagline:['Full-Stack Development','QA & API Testing','Automation'],
 intro:'Software developer with 3+ years of experience building reliable web and mobile applications, testing APIs and performance, and automating business workflows.',
 location:'Hyderabad, Telangana',email:'gsanketh7121@gmail.com',
 links:{linkedin:'https://www.linkedin.com/in/sanketh-g-818b35270/',github:'https://github.com/GanjiSanketh',appvexa:'https://appvexa.in/'},
 resumePdf:'/assets/Sanketh_G_Resume.pdf',
 portrait:{src:'/assets/avatar-720.webp',srcSet:'/assets/avatar-420.webp 420w, /assets/avatar-720.webp 720w, /assets/avatar-941.webp 941w',alt:'Stylized cartoon avatar of Sanketh Ganji'},
 interests:['Business automation','AI-assisted development','API & performance testing']
};
export const education=[{school:'Malla Reddy Institute of Engineering and Technology',place:'Hyderabad',degree:'B.Tech — Computer Science and Engineering',period:'2022',score:'B.Tech CSE'}];
export const experience=[{company:'Greater Than Educational Technologies',role:'Software Developer',place:'Hyderabad',period:'June 2023 – Present',points:['Develop responsive enterprise web applications and reusable Angular components.','Build REST APIs and backend features with C# and .NET.','Work with database design, performance optimization, code reviews and QA.','Contribute to HR and employee approval workflows with cross-functional teams.']},{company:'Independent Projects',role:'Freelance Full-Stack Developer',place:'Hyderabad',period:'January 2021 – February 2022',points:['Build responsive websites and applications for different workflows.','Integrate APIs and deliver maintainable software.']}];
export type Metric={value:string;label:string};
export type Project={id:string;title:string;year:string;genre:string;logline:string;stack:string[];build:string[];features:string[];metrics:Metric[];github?:string;palette:Palette;motif:'shield'|'flow'|'tenants'};
export const projects:Project[]=[
 {id:'autotest-ai',title:'AutoTestAI',year:'2026',genre:'AI • Quality Engineering',logline:'AI-driven automated testing and defect management platform under development.',stack:['React','.NET','PostgreSQL','Playwright','Docker'],build:['Designed a modular ASP.NET Core and React foundation with Playwright workers, human review and AI provider abstraction.','Bring test generation, execution and defect reporting into a structured workflow.'],features:['AI-assisted test generation','Human review','Playwright execution','Defect workflow'],metrics:[{value:'AI',label:'assisted QA'},{value:'Public',label:'repository'},{value:'WIP',label:'development status'}],github:'https://github.com/GanjiSanketh/AutoTestAi',palette:crimson,motif:'shield'},
 {id:'vrindaya',title:'Vrindaya',year:'2026',genre:'E-commerce • Marketing',logline:'Fashion storefront with marketing administration tools.',stack:['Angular','.NET','Firebase','WhatsApp API'],build:['Angular storefront and admin tools backed by Firebase, with a .NET background worker for campaign delivery.','Manage product content and customer campaigns alongside the storefront.'],features:['Product storefront','Marketing administration','Campaign workflow'],metrics:[{value:'Web',label:'storefront'},{value:'Admin',label:'content management'},{value:'Beta',label:'project status'}],github:'https://github.com/GanjiSanketh/vrindaya',palette:amber,motif:'flow'},
 {id:'business-demo',title:'Business Website Demo Generator',year:'2026',genre:'Web • Automation',logline:'Authorized admin tool for personalized business website demos.',stack:['Angular','TypeScript','Firebase','SSR'],build:['Implemented template selection, customizable content and themes, real-time preview and publishing.','Make it easier to prepare tailored website previews for businesses.'],features:['Template selection','Theme editor','Real-time preview','Optional custom domains'],metrics:[{value:'Live',label:'preview workflow'},{value:'Public',label:'repository'},{value:'Web',label:'delivery'}],github:'https://github.com/GanjiSanketh/business-website-demo-generator',palette:ocean,motif:'tenants'},
 {id:'enterprise-hr',title:'Enterprise HR & Approval Systems',year:'2024',genre:'Enterprise • Workflow',logline:'Contributed to enterprise applications supporting HR operations and approval workflows.',stack:['Angular','.NET Core','Oracle','REST API'],build:['Worked on frontend interfaces, backend APIs and multi-level workflow features.','Professional experience; confidential enterprise source code is not public.'],features:['Employee self-service','Multi-level approvals','API integrations','Component-based frontend'],metrics:[{value:'HR',label:'business domain'},{value:'API',label:'integration'},{value:'Private',label:'professional work'}],palette:violet,motif:'flow'}
];
export type Achievement={id:string;title:string;org:string;detail:string;laurel:string;link?:string};
// Only achievements already documented in Sanketh's resume.
export const achievements:Achievement[]=[
 {id:'features',title:'15+ Features',org:'Professional experience',detail:'Delivered features within scheduled timelines using Agile methodology, as reported in the resume.',laurel:'Delivery'},
 {id:'reusability',title:'Modular Architecture',org:'Professional experience',detail:'Improved code reusability through modular component architecture.',laurel:'Engineering'},
 {id:'testing',title:'Quality & Reliability',org:'Professional experience',detail:'Testing, debugging, code reviews and deployment practices support reliable applications.',laurel:'Quality'},
 {id:'independent',title:'Independent Builds',org:'Public repositories',detail:'AutoTestAI, Vrindaya and website demo generator provide technical evidence.',laurel:'Product work'}
];
export type Certification={issuer:string;name:string;link:string};
export const certifications:Certification[]=[];
export type Skill={name:string;mono:string;note?:string};
export type SkillCategory={id:string;title:string;subtitle:string;skills:Skill[]};
const sk=(name:string,mono:string):Skill=>({name,mono});
export const skillCategories:SkillCategory[]=[
 {id:'languages',title:'Languages',subtitle:'Programming foundations',skills:[sk('C#','C#'),sk('TypeScript','TS'),sk('JavaScript','JS'),sk('SQL','SQL'),sk('Dart','Dt')]},
 {id:'frontend',title:'Frontend',subtitle:'Interfaces & web platforms',skills:[sk('Angular','Ng'),sk('React','Re'),sk('HTML5','H5'),sk('CSS3','C3'),sk('Bootstrap','Bs')]},
 {id:'backend',title:'Backend',subtitle:'API development',skills:[sk('.NET Core','.N'),sk('ASP.NET','AS'),sk('REST APIs','API'),sk('Entity Framework','EF'),sk('SignalR','SR')]},
 {id:'infra',title:'Testing & Automation',subtitle:'Reliable releases and workflows',skills:[sk('Manual QA','QA'),sk('API Testing','AP'),sk('Playwright','PW'),sk('Performance Testing','PT'),sk('AI-assisted Development','AI')]},
 {id:'databases',title:'Databases',subtitle:'Data and integrations',skills:[sk('PostgreSQL','Pg'),sk('Oracle SQL','Or'),sk('SQL Server','SS'),sk('Firebase','Fb')]},
 {id:'mobile',title:'Mobile & Tools',subtitle:'Development and delivery',skills:[sk('Flutter','Fl'),sk('Docker','Dk'),sk('Git / GitHub','Gt'),sk('Power BI','BI'),sk('Figma','Fg')]},
 {id:'interests',title:'Business Automation',subtitle:'Practical solutions',skills:[sk('Workflow automation','WA'),sk('Website development','Web'),sk('Mobile development','Mob'),sk('Customer acquisition','CA')]}
];
export const skillEvidence:Record<string,string[]>={'Angular':['Enterprise HR & Approval Systems','Vrindaya','Business Website Demo Generator'],'C#':['Enterprise HR & Approval Systems'],'.NET Core':['AutoTestAI','Enterprise HR & Approval Systems'],'React':['AutoTestAI'],'Playwright':['AutoTestAI'],'PostgreSQL':['AutoTestAI'],'Firebase':['Vrindaya','Business Website Demo Generator'],'REST APIs':['Enterprise HR & Approval Systems'],'API Testing':['Professional QA & API testing'],'Performance Testing':['Professional testing and optimization'],'Flutter':['Mobile development'],'Docker':['AutoTestAI'],'SQL Server':['Resume'],'Oracle SQL':['Enterprise HR & Approval Systems']};
export type Episode={code:string;title:string;description:string;tags:string[];runtime:string;palette:Palette};
export type Season={number:number;title:string;period:string;synopsis:string;episodes:Episode[]};
export const seasons:Season[]=[
 {number:1,title:'The Foundation',period:'2021 – 2022',synopsis:'Computer Science and Engineering studies and independent development.',episodes:[{code:'S01 E01',title:'The Engineer',description:'B.Tech Computer Science and Engineering, completed in 2022.',tags:['B.Tech','Computer Science'],runtime:'2022',palette:amber},{code:'S01 E02',title:'The Independent Developer',description:'Freelance full-stack development and responsive web applications.',tags:['Web','API','Development'],runtime:'2021 – 2022',palette:violet}]},
 {number:2,title:'Enterprise Engineering',period:'2023 – Present',synopsis:'Software developer at Greater Than Educational Technologies.',episodes:[{code:'S02 E01',title:'The Developer',description:'Enterprise HR systems and responsive Angular interfaces.',tags:['Angular','.NET','Oracle'],runtime:'Present',palette:ocean},{code:'S02 E02',title:'The Quality Engineer',description:'API development, testing, debugging and performance optimization.',tags:['QA','API','Performance'],runtime:'Present',palette:jade}]},
 {number:3,title:'Building Real Products',period:'2026',synopsis:'Independent technical projects across software quality, e-commerce and automation.',episodes:projects.slice(0,3).map((p,i)=>({code:'S03 E0'+(i+1),title:p.title,description:p.logline,tags:p.stack,runtime:p.year,palette:p.palette}))},
 {number:4,title:'What’s Next',period:'Now',synopsis:'Building practical digital solutions with Appvexa and independent client projects.',episodes:[{code:'S04 E01',title:'Digital Solutions',description:'Website and mobile development, testing and automation for founders and teams.',tags:['Appvexa','Web','Mobile','QA'],runtime:'In progress',palette:crimson}]}
];
export type TopPick={label:string;title:string;detail:string;palette:Palette};
export const topPicks:TopPick[]=[
 {label:'Development',title:'Angular',detail:'Enterprise web development',palette:amber},{label:'Backend',title:'.NET Core',detail:'Scalable APIs and server-side logic',palette:crimson},{label:'Quality',title:'API Testing',detail:'Validate business-critical integrations',palette:ocean},{label:'AI-assisted QA',title:'AutoTestAI',detail:'Independent QA platform in development',palette:violet},{label:'Automation',title:'Playwright',detail:'Browser-based automation',palette:jade},{label:'Mobile',title:'Flutter',detail:'Cross-platform apps',palette:amber},{label:'E-commerce',title:'Vrindaya',detail:'Storefront and marketing tools',palette:crimson},{label:'Data',title:'SQL',detail:'Oracle, PostgreSQL and SQL Server',palette:ocean},{label:'Performance',title:'Load testing',detail:'Reliability under agreed workloads',palette:jade},{label:'Collaboration',title:'Appvexa',detail:'Web and mobile business solutions',palette:violet}
];
export type IntroSlide={kicker:string;title:string;lines:string[];chips?:string[]};
export const introSlides:IntroSlide[]=[
 {kicker:'Education',title:'B.Tech · CSE',lines:['Malla Reddy Institute of Engineering and Technology','Hyderabad · 2022']},
 {kicker:'Experience',title:'Building reliable software',lines:['Greater Than Educational Technologies','Full-stack enterprise development and workflow systems']},
 {kicker:'Skills',title:'Development & Quality',lines:['Angular, C#, .NET Core, SQL, Flutter','API, performance and automation testing'],chips:['Angular','.NET','Playwright','Flutter']},
 {kicker:'Projects',title:'The Originals',lines:projects.map(p=>p.title+' — '+p.logline)},
 {kicker:'Business',title:'Appvexa Solutions',lines:['Website and mobile development','Business automation and software quality']},
 {kicker:'Current mission',title:'Let’s build what’s next',lines:['Open to scoped independent projects and collaboration']}
];
export type ProfileId='sanketh'|'recruiter'|'developer'|'creative';
export type SectionId='about'|'journey'|'originals'|'picks'|'skills'|'moments'|'story';
export const viewerProfiles:{id:ProfileId;name:string;blurb:string;color:string;order:SectionId[]}[]=[
 {id:'sanketh',name:'Sanketh',blurb:'The full series, in order',color:'#e5132b',order:['about','journey','originals','picks','skills','moments','story']},
 {id:'recruiter',name:'Recruiter',blurb:'Resume, experience & skills first',color:'#4cc9ff',order:['story','moments','skills','originals','about','journey','picks']},
 {id:'developer',name:'Developer',blurb:'Projects, stack & GitHub first',color:'#46e3a8',order:['originals','skills','journey','moments','about','picks','story']},
 {id:'creative',name:'Client',blurb:'Digital solutions & projects first',color:'#ffb547',order:['originals','picks','about','skills','journey','moments','story']}
];
export const sectionMeta:Record<SectionId,{nav:string;card:string;meta:string;palette:Palette}>={
 about:{nav:'About',card:'About Me',meta:'The Pilot • Background',palette:violet},
 journey:{nav:'Journey',card:'My Journey',meta:`${seasons.length} Seasons • ${seasons.reduce((n,s)=>n+s.episodes.length,0)} Episodes`,palette:amber},
 originals:{nav:'Originals',card:'My Projects',meta:`${projects.length} Originals`,palette:crimson},
 picks:{nav:'Top Picks',card:'Top Picks',meta:'Technical highlights',palette:jade},
 skills:{nav:'Skills',card:'My Skills',meta:`${skillCategories.length} Categories`,palette:ocean},
 moments:{nav:'Moments',card:'My Achievements',meta:`${achievements.length} Moments`,palette:crimson},
 story:{nav:'Resume',card:'The Full Story',meta:'Resume • View & download',palette:violet}
};
