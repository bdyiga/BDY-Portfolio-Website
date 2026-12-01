/**
 * Single source of truth for every word of portfolio content.
 * Sourced from the previous site (bdyiga.github.io/BDY-Portfolio-Website) and
 * "Yiga Benedict, Resume 2026.pdf" (the November 2026 revision). Do not add facts that are not in those sources.
 */

const BASE = import.meta.env.BASE_URL

export const profile = {
  name: 'Benedict Deogratius Yiga',
  shortName: 'Benedict Yiga',
  initials: 'BDY',
  tagline: 'Engineering Beyond the Try Line.',
  roles: ['Software Engineer', 'AI Enthusiast', 'Problem Solver'],
  headline: 'Building AI-powered solutions.',
  photo: `${BASE}bdy-portrait.webp`,
  resumeUrl: `${BASE}Yiga Benedict, Resume 2026.pdf`,
  email: 'yigabenedict5@gmail.com',
  phone: '(812) 650-8891',
  linkedin: 'https://www.linkedin.com/in/bdyiga',
  github: 'https://github.com/bdyiga',
  availability:
    'Graduating May 2027. Open to full-time roles in Software Engineering, AI/ML, Product Management, Sales Engineering, Solutions Engineering, and Technology Consulting.',
  graduation: 'Graduating May 2027.',
  /**
   * The roles in `availability`, keyed for a link: `?role=pm` leads the title card and
   * the one-page view with that role alone. Without one, the first leads.
   */
  openTo: {
    swe: 'Software Engineering',
    ai: 'AI/ML',
    pm: 'Product Management',
    sales: 'Sales Engineering',
    solutions: 'Solutions Engineering',
    consulting: 'Technology Consulting',
  },
  rugbyIntro:
    'On the field, every play requires strategy, teamwork, and execution. I bring that same mindset to engineering intelligent solutions.',
  bio: [
    'A Computer Science student at Indiana University Bloomington with a strong passion for technology and innovation. I am particularly interested in Artificial Intelligence and Machine Learning and enjoy building intelligent systems that address real-world challenges.',
    "I'm fascinated by the potential of AI to transform how people live and work, and I strive to be part of that transformation. My goal is to reach my full potential while using technology, creativity, and continuous learning to make a meaningful impact on my community and society.",
  ],
  interests: [
    'Artificial Intelligence',
    'Machine Learning',
    'Data Science',
    'Software Engineering',
    'Rugby',
    'Gym',
    'Running',
    'Golf',
    'Philosophy',
    'Afrobeats',
  ],
}

export const education = {
  school: 'Indiana University Bloomington',
  college: 'Luddy School of Informatics, Computing & Engineering',
  degree: 'B.S. in Computer Science',
  specialization: 'Artificial Intelligence Specialization',
  minors: ['Business', 'Data Science'],
  gpa: '3.87 / 4.0',
  graduation: 'May 2027',
  honors: ["IT Consultant of the Month (Nov '24)", "Dean's List (5x)"],
  coursework: [
    'Data Structures',
    'Intro to Artificial Intelligence',
    'Principles of Machine Learning',
    'Data Analysis & Mining',
  ],
  certifications: ['AWS Certified Cloud Practitioner'],
}

export type Project = {
  id: string
  title: string
  short: string
  description: string
  tags: string[]
  period?: string
  link?: { label: string; url: string }
  github?: string
  badge?: string
  /** A rugby "play call" name used for the playbook framing. Decorative only. */
  play: string
  /**
   * Case study. Every field below is optional and the project page shows only
   * what is filled in, so leave a field out until it is true and you can stand behind it.
   */
  /** The problem, in a sentence or two: who had it and why it mattered. */
  problem?: string
  /** What you built, and the part of it that was yours. */
  built?: string
  /** What came of it. Shown first on the page, so lead with a number or an outcome if there is one. */
  result?: string
  /** What it is built with. The page falls back to `tags` when this is left out. */
  stack?: string[]
  /** A picture of the project, as a path inside /public (for example 'projects/plyntiq.webp'). */
  screenshot?: { src: string; alt: string }
  /**
   * How it works, in order, two to five short steps (for example a request's path
   * through the system). Drawn as the play diagram: one player per step, the last one scores.
   */
  steps?: string[]
}

export const projects: Project[] = [
  {
    id: 'plyntiq',
    title: 'Plyntiq',
    short: 'Full-stack athletic performance platform.',
    description:
      'A full-stack athletic performance platform on Cloudflare Workers with session auth, CSRF protection, and integration-tested cross-account data isolation. Athletes log strength, conditioning, and sprint/jump tests to see whether their off-field training is improving their performance.',
    tags: ['TypeScript', 'React', 'Hono', 'Cloudflare Workers', 'D1', 'Drizzle', 'Better Auth', 'Vitest'],
    period: 'Oct 2026 – Present',
    github: 'https://github.com/bdyiga/plyntiq_fitness',
    play: 'Rolling Maul',
    result: 'Cross-account data isolation verified by 70+ CI integration tests.',
    problem:
      'Athletes put hours into strength, conditioning, and speed work off the field, with no simple way to tell whether it is making them better on it.',
    built:
      'A full-stack React and Hono app on Cloudflare Workers and D1, scoped through a PRD, 4 architecture decision records, and a STRIDE threat model. Accounts are protected by per-IP rate limits and CSRF checks, and failures are monitored with Cloudflare observability, with logs that leave athlete data out.',
    steps: [
      'An athlete logs a strength, conditioning, or sprint/jump session',
      'The Hono API on Workers checks the session, CSRF token, and rate limit',
      "Drizzle writes it to D1, scoped to that athlete's account only",
      'The athlete sees whether off-field training is moving their numbers',
    ],
  },
  {
    id: 'sec-mcp',
    title: 'SEC Filings MCP Server',
    short: 'Open-source MCP server for SEC financial data.',
    description:
      'Building an open-source MCP server and agentic RAG pipeline that gives AI agents exact SEC XBRL financial data, benchmarked on FinanceBench.',
    tags: ['Python', 'MCP', 'RAG', 'Google Gemini', 'pytest'],
    period: 'Aug 2026 – Present',
    github: 'https://github.com/bdyiga/finmcp-eval',
    play: 'Up & Under',
    problem: 'LLMs misstate financial figures when they answer from memory.',
    built:
      'An open-source MCP server and agentic RAG pipeline that hands AI agents exact SEC XBRL figures and does the math in code, plus a FinanceBench benchmark comparing tool-assisted answers against closed-book ones.',
    steps: [
      "An AI agent gets a question about a company's financials",
      'It calls the MCP server instead of answering from memory',
      'The server returns the exact XBRL figures from SEC filings',
      'The math runs in code, so the agent answers with exact numbers',
    ],
  },
  {
    id: 'avemenu',
    title: 'AveMenu',
    short: 'Full-stack restaurant management system.',
    description:
      'Full-stack restaurant management system with real-time order tracking and a RESTful API.',
    tags: ['JavaScript', 'Node.js', 'Express', 'REST APIs'],
    link: { label: 'Live site', url: 'https://bdyiga.github.io/AveMenu/' },
    play: 'Crash Ball',
  },
  {
    id: 'ld-debate',
    title: 'LD Debate Tournament Manager',
    short: 'AI-powered Lincoln-Douglas tournament manager.',
    description:
      'A full-stack, AI-powered app for managing Lincoln-Douglas debate brackets, scoring, and results, delivering AI judge feedback, structured prep briefs, and role-based access via Supabase Auth.',
    tags: ['React', 'Express', 'PostgreSQL', 'Google Gemini', 'Supabase', 'Tool Calling', 'Structured Outputs'],
    period: 'Feb 2026 – Jul 2026',
    link: { label: 'Live app', url: 'https://lincoln-douglas-debate-app.vercel.app/' },
    play: 'Loop Play',
    built:
      'A debate tournament manager that generates judge feedback and prep briefs through Gemini tool calling with JSON-schema outputs, with role-based Supabase Auth and Gemini error tracking in Google AI Studio.',
  },
  {
    id: 'eazyflow',
    title: 'EazyFlow',
    short: 'AI-driven traffic optimization.',
    description: 'AI-driven traffic system optimizing flow across 500+ smart intersections.',
    tags: ['Python', 'NumPy', 'scikit-learn', 'AI'],
    github: 'https://github.com/bdyiga/EazyFlow',
    play: 'Switch',
  },
  {
    id: 'pixelscout',
    title: 'PixelScout',
    short: 'CNN image classifier, 85% on CIFAR-10.',
    description:
      'CNN-based image classification system achieving 85% accuracy on CIFAR-10, reducing manual classification time through modular design and automated processing.',
    tags: ['Python', 'TensorFlow', 'Keras', 'CNN', 'NumPy', 'Matplotlib'],
    period: 'Jun 2024 – Mar 2025',
    github: 'https://github.com/bdyiga/PixelScout',
    play: 'Blindside',
  },
  {
    id: 'flippa',
    title: 'Flippa Memory Game',
    short: 'Tile-matching game in Java.',
    description: 'Interactive tile-matching memory game built in Java.',
    tags: ['Java', 'Game Dev'],
    link: { label: 'Play it', url: 'https://bdyiga.github.io/Flippa/' },
    play: 'Scissors',
  },
  {
    id: 'flappybird',
    title: 'FlappyBird',
    short: 'The classic mobile game, rebuilt.',
    description: 'A recreation of the classic mobile game.',
    tags: ['JavaScript', 'Game Dev'],
    link: { label: 'Play it', url: 'https://bdyiga.github.io/FlappyBird/' },
    play: 'Chip & Chase',
  },
  {
    id: 'aldi',
    title: 'ALDI AI Team Case Competition',
    short: 'Winner, BUS-K201, Indiana University.',
    description:
      'Performed a SWOT analysis and an operational audit of retail processes, developing AI-powered recommendations presented at ALDI HQ with a projected 4–8% sales boost.',
    tags: ['AI Strategy', 'SWOT Analysis', 'Consulting'],
    period: 'Jan 2024 – May 2024',
    badge: 'Winner',
    play: 'Lineout Drive',
    result: 'First place, with AI-driven changes projected to raise sales 4–8%, presented at ALDI HQ.',
  },
]

/** The three projects shown on the intro title card, by id. Reorder or swap freely. */
export const featuredProjectIds = ['plyntiq', 'sec-mcp', 'ld-debate']

export type Experience = {
  id: string
  company: string
  shortName: string
  role: string
  location: string
  start: string
  end: string
  year: number
  responsibilities: string[]
  achievements: { value: string; label: string }[]
  tech: string[]
}

/** Chronological (kick-off to now). */
export const experiences: Experience[] = [
  {
    id: 'steel',
    company: 'Steel and Tube Industries Ltd.',
    shortName: 'Steel & Tube',
    role: 'Software Engineer Intern',
    location: 'Kampala, Uganda',
    start: 'Feb 2023',
    end: 'Jul 2023',
    year: 2023,
    responsibilities: [
      'Engineered Python software to automatically calculate optimal zinc coating weights, replacing manual processes in stainless steel manufacturing.',
      'Automated manufacturing processes with Python.',
    ],
    achievements: [{ value: '+10%', label: 'product quality & effectiveness' }],
    tech: ['Python', 'SAP ERP', 'E-Commerce'],
  },
  {
    id: 'uits',
    company: 'University Information Technology Services',
    shortName: 'IU UITS',
    role: 'IT Consultant Supervisor',
    location: 'Bloomington, IN',
    start: 'Oct 2024',
    end: 'Present',
    year: 2024,
    responsibilities: [
      'Leverage ServiceNow workflows and reporting dashboards to oversee campus technology infrastructure, enabling data-driven, proactive issue resolution.',
      'Coach and assess 25+ technical support consultants through structured weekly feedback.',
      'Optimize team deployment through capacity analysis.',
      'Track 12,000+ monthly tickets in ServiceNow dashboards to pinpoint recurring IT issues and prioritize fixes, shrinking the backlog and cutting response times 5%.',
      'Raised customer satisfaction 10% in 5 months through weekly feedback and capacity-based scheduling.',
    ],
    achievements: [
      { value: '12,000+', label: 'tickets processed per month' },
      { value: '25+', label: 'consultants coached' },
      { value: '+8%', label: 'service delivery in 5 months' },
      { value: '+10%', label: 'customer satisfaction in 5 months' },
      { value: '−5%', label: 'response times' },
    ],
    tech: ['ServiceNow', 'Leadership', 'Data Analytics'],
  },
  {
    id: 'fwc',
    company: 'Future Wonder Co.',
    shortName: 'Future Wonder',
    role: 'AI Charioteer Intern',
    location: 'Bloomington, IN',
    start: 'Jun 2025',
    end: 'Aug 2025',
    year: 2025,
    responsibilities: [
      'Led a 4-person development team using Agile workflows to engineer custom AI-supported reporting software in Python, deployed via AWS Lambda with Docker containerization and 3 REST APIs, with CloudWatch error monitoring.',
      'Integrated GitLab, Clockify, and Slack into the reporting workflow.',
      'Evaluated emerging AI tooling like Cursor and Windsurf for code generation, review, and unit testing, and authored AI-assisted coding guidelines adopted team-wide.',
    ],
    achievements: [
      { value: '3–4h → 30m', label: 'weekly reporting work' },
      { value: '−15%', label: 'merge request review time' },
      { value: '3', label: 'REST APIs deployed on AWS Lambda' },
      { value: '4', label: 'engineers on the team I led' },
    ],
    tech: ['Python', 'AWS Lambda', 'Docker', 'REST APIs', 'Prompt Engineering', 'Agile', 'GitLab', 'CloudWatch', 'Agentic Coding'],
  },
  {
    id: 'elanco',
    company: 'Elanco Animal Health',
    shortName: 'Elanco',
    role: 'IT Junior Engineer Intern',
    location: 'Indianapolis, IN',
    start: 'May 2026',
    end: 'Aug 2026',
    year: 2026,
    responsibilities: [
      'Built and shipped an Azure Databricks lakehouse pipeline ingesting daily FX rates from SAP, normalizing ratio-scaled raw values into model-ready rates.',
      'Surfaced the rates through a self-service dashboard and a custom AI/BI Genie space for natural-language analysis, both now in production use by the Finance FX modeling team.',
      'Prototyped an SAP Build Process Automation POC for accrual journal entries, orchestrating Document Information Extraction (DOX), Power Query transformation, and approval routing to post directly into S/4HANA.',
    ],
    achievements: [
      { value: '4h → 12m', label: 'monthly reporting effort (−95%)' },
      { value: '30m → 3m', label: 'accrual workflow in the POC' },
      { value: '300 hrs', label: 'projected savings per year' },
    ],
    tech: ['Azure Databricks', 'SAP S/4HANA', 'SAP BTP', 'AI/BI Genie', 'Process Automation'],
  },
]

export type Leadership = {
  id: string
  org: string
  role: string
  period?: string
  description?: string
  /** Rugby position used for the team-sheet framing. Decorative only. */
  position: string
  number: number
}

export const leadership: Leadership[] = [
  {
    id: 'nsbe',
    org: 'National Society of Black Engineers (NSBE)',
    role: 'Vice President',
    period: 'Apr 2024 – May 2026',
    description:
      'Organized fundraising events that boosted chapter participation in regional and national NSBE conferences by 40%, and developed retention workshops driving 30% chapter growth.',
    position: 'Openside flanker',
    number: 7,
  },
  {
    id: 'ta',
    org: 'Luddy School of Informatics, Computing & Engineering',
    role: 'Teaching Assistant, Vibe & AI Programming',
    period: 'Jan 2026 – Present',
    description:
      'Support 30 students in an AI-assisted software development course (agentic coding, testing, RAG, MCP), running weekly office hours and reviewing prototypes at each milestone to keep semester-long builds in scope. Teams shipped 10 literacy games, tested by 15 first graders at Childs Elementary, and the course was recognized in IU Luddy news.',
    position: 'Scrum-half',
    number: 9,
  },
  {
    id: 'ambassador',
    org: 'Luddy School of Informatics, Computing & Engineering',
    role: 'Luddy Student Ambassador',
    position: 'Fly-half',
    number: 10,
  },
  {
    id: 'consulting',
    org: 'EY & Deloitte',
    role: 'Technology Consulting Program',
    position: 'Inside centre',
    number: 12,
  },
  {
    id: 'ktp',
    org: 'Kappa Theta Pi',
    role: 'Member, professional technology fraternity',
    position: 'Wing',
    number: 14,
  },
  {
    id: 'lca',
    org: 'Luddy Consulting Association',
    role: 'Member',
    position: 'Fullback',
    number: 15,
  },
]

export type SkillGroup = { id: string; name: string; drill: string; skills: string[] }

export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    name: 'Programming Languages',
    drill: 'Passing drills',
    skills: ['Python', 'TypeScript', 'Java', 'JavaScript', 'C / C++', 'Swift', 'SQL', 'Ruby', 'HTML / CSS'],
  },
  {
    id: 'ai',
    name: 'AI & Machine Learning',
    drill: 'Game-sense drills',
    skills: [
      'TensorFlow',
      'PyTorch',
      'scikit-learn',
      'Prompt Engineering',
      'MLflow',
      'Google Gemini',
      'RAG',
      'MCP',
      'Agentic Coding',
      'Tool Calling',
      'Structured Outputs',
    ],
  },
  {
    id: 'cloud',
    name: 'Cloud & DevOps',
    drill: 'Conditioning',
    skills: ['AWS', 'Docker', 'Linux / Unix', 'MongoDB', 'Azure Databricks', 'Supabase', 'PostgreSQL', 'Cloudflare Workers'],
  },
  {
    id: 'frameworks',
    name: 'Frameworks',
    drill: 'Set-piece drills',
    skills: ['React.js', 'Node.js', 'Express', 'REST APIs', 'Agile'],
  },
  {
    id: 'enterprise',
    name: 'Enterprise Systems',
    drill: 'Scrum machine',
    skills: ['SAP S/4HANA', 'SAP BTP', 'SAP Concur', 'Oracle', 'ServiceNow', 'Microsoft 365'],
  },
]

/** Scoreboard highlights. Each value is stated on the resume or previous site. */
export const highlights: { value: string; label: string }[] = [
  { value: '3', label: 'Internships' },
  { value: '3.87', label: 'GPA' },
  { value: 'AWS', label: 'Certified Cloud Practitioner' },
  { value: String(projects.length), label: 'Projects & plays' },
  { value: '5x', label: "Dean's List" },
  { value: 'VP', label: 'NSBE Vice President' },
  { value: '25+', label: 'Consultants coached' },
  { value: 'WIN', label: 'ALDI AI Case Competition' },
  { value: '95%', label: 'Faster FX reporting' },
  { value: '10', label: 'Literacy games shipped' },
]

/** Trophy cabinet for the hidden-trophy Easter egg. */
export const trophies = [
  'Winner, ALDI AI Team Case Competition (BUS-K201)',
  "IT Consultant of the Month, Nov '24",
  "Dean's List, 5 times",
  'AWS Certified Cloud Practitioner',
]

/** Rugby facts for the hidden-trophy Easter egg; each click shows the next one. */
export const rugbyFunFacts = [
  'Rugby was born from a rule-breaker: legend says William Webb Ellis picked up the ball and ran with it at Rugby School in 1823.',
  'Rugby and American football share a common ancestor: the American game grew out of rugby rules in the 1870s.',
  'Rugby is played on every continent, from the ice of Antarctica to the fields of Fiji.',
]

/** Skill -> where it shows up (derived from tags above, so it can never drift). */
export function whereUsed(skill: string): { kind: 'project' | 'experience'; id: string; title: string }[] {
  const norm = (s: string) => s.toLowerCase().replace(/\.js$/, '').replace(/[^a-z0-9+#]/g, '')
  const target = norm(skill)
  const alias: Record<string, string[]> = {
    tensorflow: ['tensorflow', 'keras'],
    aws: ['aws', 'awslambda'],
    restapis: ['restapis'],
  }
  const keys = alias[target] ?? [target]
  const hit = (tags: string[]) => tags.some((t) => keys.includes(norm(t)))
  return [
    ...projects.filter((p) => hit(p.tags)).map((p) => ({ kind: 'project' as const, id: p.id, title: p.title })),
    ...experiences
      .filter((e) => hit(e.tech))
      .map((e) => ({ kind: 'experience' as const, id: e.id, title: e.shortName })),
  ]
}
