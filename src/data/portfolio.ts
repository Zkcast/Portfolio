export const personal = {
  name: "Ezequiel Castioni",
  shortName: "Ezequiel",
  role: "Full Stack & AI Engineer",
  location: "Buenos Aires, Argentina",
  email: "castioniezequiel@gmail.com",
  cvPath: "/cv/Ezequiel%20Castioni%20Resume.pdf",
  summary:
    "Full Stack & AI Engineer with 5+ years of experience building production applications with React, Node.js, and TypeScript. Built UNAI from scratch, an AI-native multi-tenant SaaS with a CRM, production AI agents, and an MCP server, used by 5 paying businesses. Works across PostgreSQL and AWS, collaborates directly with US teams, and uses Cursor and Claude Code daily.",
}

export const navLinks = [
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
]

export type Project = {
  id: string
  title: string
  company?: string
  period?: string
  website?: string
  description: string
  highlights: string[]
  tags: string[]
  featured?: boolean
  accent: string
}

export const projects: Project[] = [
  {
    id: "unai-platform",
    title: "AI-native Web & CRM SaaS",
    company: "UNAI · Product Engineer & Co-founder",
    period: "May 2026–present",
    website: "https://unai.ar",
    description:
      "Multi-tenant SaaS where businesses create websites and run a CRM, bookings, and an online store — each with its own production AI agent and MCP integration.",
    highlights: [
      "Custom AI harness and agent pipeline per business, plus an MCP server for Claude, Cursor, and ChatGPT",
      "Multi-tenant data isolation and AI guardrails: permission-scoped tools, secret isolation, and human approval for sensitive actions",
      "Full stack on Node.js/Express, React/TypeScript, PostgreSQL/Sequelize, Docker, AWS S3, and Route 53",
    ],
    tags: ["React", "TypeScript", "Node.js", "PostgreSQL", "MCP", "AWS", "Docker", "AI agents"],
    featured: true,
    accent: "#4a9b8e",
  },
  {
    id: "velisse-platform",
    title: "E-commerce & Operations Platform",
    company: "Velisse",
    period: "Oct 2025–present",
    website: "https://www.velisse.com.ar",
    description:
      "Custom e-commerce and operations platform for an independent client: customers, orders, inventory, analytics, and reporting.",
    highlights: [
      "MCP server for querying live business insights",
      "Mercado Pago payments and automated order processing",
      "Built with React, Node.js, Express, and PostgreSQL",
    ],
    tags: ["React", "Node.js", "PostgreSQL", "Mercado Pago", "MCP"],
    featured: true,
    accent: "#c9a66b",
  },
  {
    id: "yeslawyer-ai",
    title: "Legal Case AI Summarizer",
    company: "YesLawyer",
    period: "Jan–Oct 2025",
    website: "https://www.yeslawyer.com",
    description:
      "US legal tech: OpenAI integration for case summaries, insights, and scoring on Next.js applications with Stripe payments.",
    highlights: [
      "OpenAI API for legal case summarization and scoring",
      "Collaboration with a US team on Next.js and Stripe",
      "Code reviews for junior developers and production deployments",
    ],
    tags: ["Next.js", "OpenAI", "Stripe"],
    featured: true,
    accent: "#7a9eb8",
  },
  {
    id: "juntoz-migration",
    title: "E-commerce Dashboard",
    company: "Juntoz",
    period: "Dec 2023–Jan 2025",
    website: "https://www.juntoz.com",
    description:
      "Migration of a legacy e-commerce application to a modern dashboard with React, Next.js, and TypeScript.",
    highlights: [
      "Redux for global user state across multiple stores",
      "HTML transactional email templates",
      "Staging and production deployments on Azure",
    ],
    tags: ["Next.js", "TypeScript", "Redux", "Azure"],
    featured: true,
    accent: "#6b8f71",
  },
  {
    id: "nextmed-payments",
    title: "Healthcare Web & Mobile",
    company: "NextMed",
    period: "Sep 2022–Dec 2023",
    website: "https://www.nextmed.com",
    description:
      "US healthcare delivery across web and the production React Native app, with scheduled AWS Lambda jobs and payment integrations.",
    highlights: [
      "AWS Lambda cron jobs for upcoming appointment notifications",
      "Stripe and Seamlesschex payments",
      "Front-end lead: mentoring, code reviews, and stakeholder coordination",
    ],
    tags: ["Next.js", "React Native", "AWS Lambda", "Stripe"],
    accent: "#b87a7a",
  },
  {
    id: "digitalia-redlo",
    title: "Client Full Stack Apps",
    company: "DIGITALIA / Redlo",
    period: "2021–2022",
    website: "https://www.redlo.com.pe",
    description:
      "React SPAs and Node.js/Express APIs with authentication, routing, and PostgreSQL migrations for client projects in Scrum teams.",
    highlights: [
      "Node.js + Express + Sequelize REST APIs",
      "Authentication, routes, and database migrations",
      "React front ends built from product designs",
    ],
    tags: ["React", "Node.js", "Express", "PostgreSQL", "Sequelize"],
    accent: "#9a8f6b",
  },
]

export type Experience = {
  company: string
  role: string
  location: string
  period: string
  website?: string
  current?: boolean
  bullets: string[]
  stack: string[]
}

export const experience: Experience[] = [
  {
    company: "UNAI",
    role: "Product Engineer & Co-founder",
    location: "Argentina",
    website: "https://unai.ar",
    period: "May 2026 – Present",
    current: true,
    bullets: [
      "Built from scratch and operate an AI-native app: a multi-tenant SaaS where businesses create websites and run a CRM, bookings, and an online store",
      "Acquired customers in person and through automated Instagram DM outreach; ~20 live demo sites and 5 paying businesses actively use the product",
      "Developed the full stack with Node.js/Express REST APIs, React/TypeScript, and PostgreSQL/Sequelize, running on Docker with AWS S3 and Route 53",
      "Built a custom AI harness and agent pipeline giving each business its own AI agent, plus an MCP server to manage the business from Claude, Cursor, or ChatGPT",
      "Enforced multi-tenant data isolation and AI guardrails (permission-scoped tools, secret isolation, human approval for sensitive actions, usage caps), with AI provider fallbacks and error alerts",
    ],
    stack: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Sequelize",
      "Docker",
      "AWS",
      "MCP",
    ],
  },
  {
    company: "Velisse",
    role: "Product Engineer",
    location: "Argentina",
    website: "https://www.velisse.com.ar",
    period: "Oct 2025 – Present",
    current: true,
    bullets: [
      "For an independent client, built and maintain a custom e-commerce and operations platform (customers, orders, inventory, analytics, reporting) with React, Node.js, Express, and PostgreSQL",
      "Built an MCP server for querying live business insights, integrated Mercado Pago payments, and automated order processing",
    ],
    stack: ["React", "Node.js", "Express", "PostgreSQL", "Mercado Pago", "MCP"],
  },
  {
    company: "YesLawyer",
    role: "Front-End Developer",
    location: "USA",
    website: "https://www.yeslawyer.com",
    period: "Jan 2025 – Oct 2025",
    bullets: [
      "Integrated the OpenAI API to summarize legal cases and generate case insights and scoring",
      "Worked with a US team on Next.js apps and Stripe payments; reviewed junior developers' code and ran deployments",
    ],
    stack: ["Next.js", "Stripe", "OpenAI", "GitHub"],
  },
  {
    company: "Juntoz",
    role: "Front-End Developer",
    location: "Peru",
    website: "https://www.juntoz.com",
    period: "Dec 2023 – Jan 2025",
    bullets: [
      "Migrated a legacy e-commerce application to a modern dashboard with React, Next.js, and TypeScript, using Redux for global user state and data across multiple stores",
      "Built HTML transactional email templates and managed version control and deployments across staging and production on Azure",
    ],
    stack: ["React", "Next.js", "TypeScript", "Redux", "Azure"],
  },
  {
    company: "NextMed",
    role: "Front-End Team Lead",
    location: "USA",
    website: "https://www.nextmed.com",
    period: "Sep 2022 – Dec 2023",
    bullets: [
      "Worked with AWS Lambda functions used as scheduled cron jobs to check upcoming client events, such as medical appointments, and send notifications",
      "Led front-end delivery for a US healthcare team across web and the production React Native app, including Stripe and Seamlesschex payments",
      "Translated stakeholder requirements into features, coordinated priorities with product managers, and mentored junior developers through code reviews",
    ],
    stack: ["Next.js", "React Native", "AWS Lambda", "Stripe", "Seamlesschex", "GitHub"],
  },
  {
    company: "DIGITALIA / Redlo",
    role: "Full Stack Developer",
    location: "Peru",
    website: "https://www.redlo.com.pe",
    period: "2021 – 2022",
    bullets: [
      "Built React SPAs and Node.js/Express/Sequelize REST APIs with authentication, routing, and PostgreSQL migrations across client projects in Scrum teams",
    ],
    stack: ["React", "Node.js", "Express", "Sequelize", "PostgreSQL"],
  },
  {
    company: "Tarquini Revestimientos",
    role: "IT Systems & Networks Technician",
    location: "Argentina",
    period: "Sep 2017 – Jan 2019",
    bullets: [
      "Maintained hardware, networks, workstations, and security cameras; provided technical support",
    ],
    stack: ["Networking", "Hardware", "Windows"],
  },
]

export const skillGroups = [
  {
    label: "Front-End",
    skills: [
      "React (Hooks, Redux)",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML/CSS",
      "Tailwind CSS",
      "React Native",
    ],
  },
  {
    label: "Back-End & Data",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "PostgreSQL",
      "Sequelize",
      "SQL",
      "Socket.io",
      "Stripe",
      "Mercado Pago",
    ],
  },
  {
    label: "AI & Agents",
    skills: [
      "OpenAI",
      "Claude",
      "xAI Grok",
      "AI agents & pipelines",
      "MCP servers",
      "AI guardrails",
      "Cursor & Claude Code",
    ],
  },
  {
    label: "Cloud & Security",
    skills: [
      "AWS (Lambda, S3, Route 53)",
      "Docker",
      "Linux VPS",
      "GitHub",
      "Multi-tenant isolation",
      "Data privacy",
    ],
  },
]

export type Education = {
  institution: string
  program: string
  location: string
  period: string
  status: "in-progress" | "certified" | "completed"
  badge?: string
  description: string
  modules: string[]
  variant: "sage" | "violet"
}

export const educationPrograms: Education[] = [
  {
    institution: "Ekoparty Hackademy",
    program: "Fundamentals of Hacking & Defense",
    location: "Argentina",
    period: "Aug 2025 – Dec 2026",
    status: "certified",
    badge: "160 hours",
    description: "Certified, 160 hours.",
    modules: [],
    variant: "sage",
  },
  {
    institution: "Henry Bootcamp",
    program: "Full Stack Web Development",
    location: "Argentina",
    period: "2021",
    status: "completed",
    description: "JavaScript, React, Node.js, and PostgreSQL.",
    modules: ["JavaScript", "React", "Node.js", "PostgreSQL"],
    variant: "violet",
  },
]