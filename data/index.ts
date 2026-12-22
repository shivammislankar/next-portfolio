// Every word and date on the page lives here.

export const resumeLink = "/Shivam_Mislankar_Resume.pdf";

export const nav = [
  { name: "Work", href: "#work" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Training", href: "#training" },
  { name: "Contact", href: "#contact" },
];

/* The cards on the opening board, oldest first. Cards with `stays` remain "In progress". */
export const cards = [
  { title: "B.E. Computer Science", body: "Four years at Jain College, Belagavi", date: "2021 to 2025", tone: "white" },
  { title: "Web development internship", body: "Built part of a React platform at GrapplTech", date: "Oct 2024", tone: "mint" },
  { title: "Veritas", body: "Five AI roles that work out one answer", date: "Jan 2026", tone: "white" },
  { title: "Auditor", body: "Crawls a site and finds accessibility problems", date: "Mar 2026", tone: "pink" },
  { title: "Associate PMO, Anunta Tech", body: "12+ projects, from kickoff to handover", date: "Apr 2026", tone: "yellow", stays: true },
  { title: "Saiyan Desk Pet", body: "A pixel fighter who punches as you type", date: "Oct 2026", tone: "mint" },
  { title: "ESP32 Pet", body: "A pocket gadget with games, music and moods", date: "Dec 2026", tone: "lilac", stays: true },
];

/* ---------------------------------------------------------------- sections */

export const results = [
  { figure: "30%", title: "fewer pending tasks", body: "Managed 250+ project tickets, watched their status and chased the technical follow-ups." },
  { figure: "20%", title: "faster service delivery", body: "Lined up priorities and dependencies across 8 internal teams and 5 client organisations." },
];

export const scope = [
  { figure: "12+", label: "projects running at once" },
  { figure: "250+", label: "tickets managed" },
  { figure: "30+", label: "status reports written" },
  { figure: "15+", label: "people’s allocation tracked" },
];

export const duties = [
  { title: "Horizon VDI", body: "Supported builds across Connection Servers, UAG, instant-clone pools, App Volumes and DEM, and tracked golden image patching." },
  { title: "Workspace ONE", body: "Coordinated device enrolment, compliance policies and app deployment across Windows and mobile." },
  { title: "User migration", body: "Planned migration waves to Horizon and Workspace ONE, from readiness checks and cutover to post-migration fixes." },
  { title: "Issue triage", body: "Sorted L1 and L2 login, profile, Blast and enrolment issues, sent them to the right engineer and recorded root causes." },
  { title: "Coordination", body: "Tracked milestones, dependencies and RAID logs, ran weekly client reviews and escalated blockers early." },
  { title: "Jira and handover", body: "Built JQL filters, automation rules and SLA dashboards, and wrote runbooks, SOPs and client handover documents." },
];

type Project = { title: string; summary: string; body: string; stack: string; image: string; alt: string; height?: number; link?: string; site?: string };

export const projects: Project[] = [
  {
    title: "Veritas",
    summary: "A council of five AI roles for hard questions.",
    body: "An Analyst, Strategist, Critic and Optimizer each work the question, then a Synthesizer writes one answer. If a model hits its limit, the next in a six-model Gemini and Groq chain takes over.",
    stack: "Java, Spring Boot, LangChain4j, React, Firebase, Docker",
    image: "/veritas.webp",
    alt: "Veritas home page, headed The Council Approach to AI",
    link: "https://github.com/shivammislankar/aicouncil-backend",
  },
  {
    title: "Auditor",
    summary: "An accessibility checker for whole websites.",
    body: "Give it an address and it crawls the site in a real browser, tests each page, saves the audit and exports the issues as a PDF report.",
    stack: "Java, Spring Boot, Playwright, axe, React",
    image: "/auditor.webp",
    alt: "Auditor home page, headed Web Accessibility Simplified",
    link: "https://github.com/shivammislankar/auditor",
  },
  {
    title: "Saiyan Desk Pet",
    summary: "A tiny pixel fighter who lives on your desktop.",
    body: "He floats above your windows, throws a punch or kick with every key you press, fires an energy beam on a double tap and keeps your to-do list. He never records what you type. An unofficial fan project with original artwork.",
    stack: "TypeScript, Electron, Canvas, Web Audio, Vitest",
    image: "/desk-pet.webp",
    alt: "Pixel-art fighter in a red headband firing a blue energy beam across a desktop",
    link: "https://github.com/shivammislankar/saiyan-desk-pet-app",
    site: "https://shivammislankar.github.io/saiyan-desk-pet-app/",
  },
  {
    title: "ESP32 Pet",
    summary: "A pocket gadget with a face and plenty to do.",
    body: "One knob runs it all: games, a stopwatch, screensavers, a live clock, animated moods and a to-do list I edit from my phone. It shows what’s playing on Spotify, and the knob controls the music on my phone too. A QR code opens my LinkedIn and profile.",
    stack: "ESP32-S3, Arduino C++, OLED screen, rotary encoder, Spotify API",
    image: "/esp32-pet.webp",
    alt: "Hand-soldered ESP32 board held in one hand, with a surprised robot face on its small screen",
    height: 900,
  },
];

export const skills = [
  { title: "Horizon and Workspace ONE", list: "Omnissa Horizon, Connection Server, UAG, Instant Clones, App Volumes, DEM, Workspace ONE UEM, golden images, user migration, VDI troubleshooting" },
  { title: "Backend", list: "Java, Spring Boot, Hibernate, JDBC, Oracle SQL, H2, REST APIs" },
  { title: "Frontend", list: "React, Next.js, TypeScript, Vite, Tailwind CSS, HTML and CSS, Figma" },
  { title: "AI and data", list: "LangChain4j, Gemini, Groq, Firebase, prompt engineering, Python, data analysis" },
  { title: "Tools", list: "Jira, JQL, Git, GitHub, Docker, Render, Vercel, Playwright, Pa11y" },
  { title: "Project management", list: "Project coordination, RAID tracking, stakeholder management, resource planning, status reporting, Agile" },
];

type Entry = { title: string; org: string; date?: string; link?: string };

export const certificates: Entry[] = [
  { title: "Building Effective Human-Agent Teams", org: "Anthropic, Claude Academy", date: "Nov 2026", link: "https://academy.claude.com/verify/651336faa7e1cf45ada10847a65f5c2d" },
  { title: "Agile Project Management", org: "HP LIFE", date: "Oct 2024", link: "https://www.life-global.org/certificate/c8ccc899-8a01-4cf4-873e-5415ccbeb200" },
  { title: "Web Development Internship", org: "GrapplTech", date: "Oct 2024" },
  { title: "Prompt Engineering for Everyone", org: "Cognitive Class", date: "Sep 2024", link: "https://courses.cognitiveclass.ai/certificates/f5c1a3cecb064d909e3f7f1ad6c64ebc" },
  { title: "Frontend Development (HTML)", org: "Great Learning", date: "Nov 2022" },
  { title: "Attendance Hashgraph Developer", org: "The Hashgraph Association", link: "https://certs.hashgraphdev.com/e46e0d48-eff1-4ec6-a549-8ba0455ad6f9.pdf" },
  { title: "UI/UX for Beginners", org: "Great Learning", link: "https://www.mygreatlearning.com/certificate/QDZMLPFL" },
];

export const simulations: Entry[] = [
  { title: "Project Management", org: "CBRE", date: "Oct 2026" },
  { title: "GenAI Financial Chatbot", org: "Boston Consulting Group", date: "Oct 2026" },
  { title: "Software Engineering", org: "Hewlett Packard Enterprise", date: "Mar 2026", link: "https://www.theforage.com/completion-certificates/fgHAi6dLhpRsGKyyN/da2T3WZCbMAJD7bNB_fgHAi6dLhpRsGKyyN_Zi7g93shjs3TKcqzv_1773751049067_completion_certificate.pdf" },
  { title: "Software Engineering", org: "Electronic Arts", date: "Mar 2026", link: "https://www.theforage.com/completion-certificates/j43dGscQHtJJ57N54/a77WE3de8qrxWferQ_j43dGscQHtJJ57N54_Zi7g93shjs3TKcqzv_1773746237633_completion_certificate.pdf" },
  { title: "Software Engineering", org: "J.P. Morgan", date: "Sep 2024", link: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/J.P.%20Morgan/R5iK7HMxJGBgaSbvk_J.P.%20Morgan_Zi7g93shjs3TKcqzv_1725189886841_completion_certificate.pdf" },
  { title: "Data Visualisation", org: "Tata Group", date: "Aug 2024", link: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/Tata/MyXvBcppsW2FkNYCX_Tata%20Group_Zi7g93shjs3TKcqzv_1725105439272_completion_certificate.pdf" },
  { title: "Data Analytics and Visualisation", org: "Accenture North America", date: "Aug 2024", link: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/Accenture%20North%20America/hzmoNKtzvAzXsEqx8_Accenture%20North%20America_Zi7g93shjs3TKcqzv_1725108205812_completion_certificate.pdf" },
];
