import { getAllProjects } from "@/lib/projects-data";

export const personal = {
  name: "Mohammad Hasib Hasan",
  role: "Full Stack Developer",
  email: "mohammodhasibhasan@gmail.com",
  location: "Bangladesh",
  status: "Available for work",
  focus: "Full-stack web apps with TypeScript, Next.js, Node.js, and PostgreSQL",
  tagline: "Building scalable web applications, exploring modern technologies, and creating impactful digital experiences.",
  about: [
    "I'm Mohammad Hasib Hasan, a Full Stack Developer based in Bangladesh. I started learning web development on my own in 2024, stepped up to professional-level work in 2025, and became a Full Stack Developer in 2026. I build web applications end to end — from the interface to the API, database, and deployment — using TypeScript, React, Next.js, Node.js, Express, PostgreSQL, and Prisma.",
    "I build full-stack products where the interface, API, and data model have to work together, including AI features that use the application's own data. A few of my projects:",
    "I start with the rules a system has to hold, then build the API and interface around them. In UR Shop BD, I kept prices and stock server-authoritative and made checkout transactional so duplicate submits cannot double-reserve inventory. In English Hunt LMS, I derived tenant access from verified institution membership and modelled roles and permissions explicitly. In MoneyFlow, I stored money as integer minor units and kept balances, budgets, and goal progress derived rather than stored. I test the flows that can break, and I use Git, Linux, VS Code, and Postman day to day.",
  ],
  resumeUrl: "/resume.pdf",
  social: {
    github: "https://github.com/HasibCoderLab",
    linkedin: "https://www.linkedin.com/in/coderhasibh/",
    facebook: "https://www.facebook.com/coderhasibh",
    instagram: "https://www.instagram.com/coderhasibh/",
    email: "mohammodhasibhasan@gmail.com",
  },
}

export const youtube = {
  name: "SparkCodeLabs",
  handle: "@SparkCodeLabs",
  url: "https://www.youtube.com/@SparkCodeLabs",
  logo: "/images/youtube-channel-logo.jpg",
} as const

export const whoamiLines = [
  { label: "whoami", value: `${personal.name} — ${personal.role}` },
  { label: "location", value: personal.location },
  { label: "status", value: personal.status },
  { label: "focus", value: personal.focus },
] as const

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/tools", label: "Tools" },
  { href: "/blog", label: "Blog" },
  // { href: "/snippets", label: "Snippets" },
  { href: "/contact", label: "Contact" },
] as const

export const skills = {
  frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Redux", "Framer Motion"],
  backend: ["Node.js", "Express", "MongoDB", "PostgreSQL", "REST API", "GraphQL"],
  tools: ["Git", "Docker", "AWS", "VS Code", "Figma", "Postman"],
  ai: ["ChatGPT", "Claude", "Gemini", "LangChain", "Vector DB", "AI Agents"],
}

export const tools = [
  { name: "React", category: "Frontend", icon: "React" },
  { name: "Next.js", category: "Frontend", icon: "NextJs" },
  { name: "TypeScript", category: "Language", icon: "TypeScript" },
  { name: "JavaScript", category: "Language", icon: "JavaScript" },
  { name: "Node.js", category: "Backend", icon: "Node" },
  { name: "Express.js", category: "Backend", icon: "Express" },
  { name: "MongoDB", category: "Backend", icon: "MongoDB" },
  { name: "Mongoose", category: "Backend", icon: "Mongoose" },
  { name: "PostgreSQL", category: "Backend", icon: "Postgres" },
  { name: "REST API", category: "Backend", icon: "Api" },
  { name: "GraphQL", category: "Backend", icon: "Graphql" },
  { name: "Tailwind CSS", category: "Frontend", icon: "Tailwind" },
  { name: "Redux", category: "Frontend", icon: "Redux" },
  { name: "Framer Motion", category: "Frontend", icon: "Framer" },
  { name: "C++", category: "Language", icon: "Cpp" },
  { name: "Linux", category: "OS", icon: "Linux" },
  { name: "pnpm", category: "Package Manager", icon: "Pnpm" },
  { name: "npm", category: "Package Manager", icon: "Npm" },
  { name: "VS Code", category: "Editor", icon: "Code2" },
  { name: "Git", category: "Version Control", icon: "GitBranch" },
  { name: "WebStorm", category: "Editor", icon: "WebStorm" },
  { name: "GitHub", category: "Platform", icon: "Github" },
  { name: "ChatGPT", category: "AI Assistant", icon: "Bot" },
  { name: "Claude", category: "AI Assistant", icon: "Brain" },
  { name: "Gemini", category: "AI Assistant", icon: "Gemini" },
  { name: "LangChain", category: "AI Assistant", icon: "Langchain" },
  { name: "Vector DB", category: "AI Assistant", icon: "Vector" },
  { name: "AI Agents", category: "AI Assistant", icon: "Agent" },
  { name: "Cursor", category: "Editor", icon: "Pen" },
  { name: "Figma", category: "Design", icon: "Figma" },
  { name: "Docker", category: "Container", icon: "Container" },
  { name: "Postman", category: "API Testing", icon: "Network" },
  { name: "Vercel", category: "Deployment", icon: "Cloud" },
  { name: "AWS", category: "Deployment", icon: "Aws" },
  { name: "Linear", category: "Project Mgmt", icon: "Kanban" },
  { name: "Notion", category: "Documentation", icon: "FileText" },
] as const

export const careerStartYear = 2024;

// Same count as the Home "Projects" stat.
const projectCount = getAllProjects().length;

// One card per year, newest first. No employer names, and no job title before 2026.
export const experienceData = [
  {
    year: 2026,
    period: "2026 — Present",
    title: "Full Stack Developer",
    subtitle: "Freelance / Remote",
    description:
      "Building production-grade web applications for clients, with AI-powered features where it fits.",
    highlights: [
      `Delivered ${projectCount}+ full-stack applications end to end, from requirements to deployment`,
      "Built the interface, API, and data model so they work together as one product",
      "Added AI-powered features that use the application's own data",
      "Wrote server-side validation and tested the flows that can break",
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
      "Tailwind CSS",
      "Gemini",
    ],
  },
  {
    year: 2025,
    period: "2025",
    title: "Professional-level work",
    subtitle: "Full-stack development",
    description:
      "Stepped up from learning to professional-level work: building complete web applications, not just exercises.",
    highlights: [
      "Built complete web applications with the interface, API, and database working together",
      "Built responsive interfaces with React and Tailwind CSS",
      "Implemented authentication, role-based access, and server-side validation",
      "Connected third-party APIs, payments, and AI models to web applications",
    ],
    tech: [
      "React",
      "JavaScript",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "PostgreSQL",
      "MongoDB",
      "REST API",
      "Git",
    ],
  },
  {
    year: 2024,
    period: "2024",
    title: "Learning to build for the web",
    subtitle: "Self-taught",
    description:
      "Started learning web development on my own, from the basics of the web to full-stack tools.",
    highlights: [
      "Learned how the interface, API, and data model work together",
      "Built early projects from scratch to apply what I learned",
      "Used Git, Linux, VS Code, and Postman in daily practice",
    ],
    tech: ["JavaScript", "Git", "Linux", "VS Code"],
  },
  // The three pre-2024 entries were removed because they predate the 2024 start year
  // and named employers and job titles. They are kept in git history only.
];

export const techCategories = [
  {
    name: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Redux", "Framer Motion"],
    color: "blue",
  },
  {
    name: "Backend",
    items: ["Node.js", "Express", "MongoDB", "PostgreSQL", "REST API", "GraphQL"],
    color: "purple",
  },
  {
    name: "AI & Cloud",
    items: ["AI Agents", "LangChain", "Docker", "AWS", "Vercel", "Linux"],
    color: "emerald",
  },
  {
    name: "Dev Tools",
    items: ["Git", "VS Code", "Figma", "Postman", "Linear", "Notion"],
    color: "amber",
  },
]
