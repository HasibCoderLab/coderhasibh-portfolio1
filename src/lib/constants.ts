export const personal = {
  name: "Mohammad Hasib Hasan",
  role: "Full Stack Developer",
  email: "mohammodhasibhasan@gmail.com",
  location: "Bangladesh",
  tagline: "Building scalable web applications, exploring modern technologies, and creating impactful digital experiences.",
  about: [
    "I'm a passionate Full Stack Developer dedicated to crafting robust, scalable web applications. With a deep understanding of both frontend and backend technologies, I transform complex requirements into elegant, user-friendly solutions.",
    "My journey in software development began with curiosity about how websites work, which evolved into a full-fledged career building production-grade applications. I specialize in the MERN stack and modern JavaScript ecosystems.",
    "I believe in writing clean, maintainable code and creating experiences that make a difference. Every project is an opportunity to learn, innovate, and push boundaries.",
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

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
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

export const experienceData = [
  {
    period: "2024 — Present",
    title: "Full Stack Developer",
    subtitle: "Freelance / Remote",
    description: "Building production-grade web applications for diverse clients across industries.",
    highlights: [
      "Architected and delivered 10+ full-stack applications using MERN stack",
      "Integrated AI-powered features into SaaS platforms",
      "Led end-to-end development from requirements to deployment",
    ],
    tech: ["React", "Node.js", "MongoDB", "Next.js", "TypeScript", "AI/LLM"],
    color: "blue",
  },
  {
    period: "2023 — 2024",
    title: "MERN Stack Developer",
    subtitle: "Software Agency",
    description: "Developed complex web applications and mentored junior developers.",
    highlights: [
      "Built comprehensive LMS and E-commerce platforms",
      "Implemented real-time features with Socket.io",
      "Optimized application performance reducing load times by 40%",
    ],
    tech: ["React", "Express", "MongoDB", "Redux", "JWT", "Socket.io"],
    color: "purple",
  },
  {
    period: "2022 — 2023",
    title: "Frontend Developer",
    subtitle: "Digital Agency",
    description: "Created responsive, accessible, and performant user interfaces.",
    highlights: [
      "Developed reusable component libraries",
      "Implemented responsive designs across 20+ projects",
      "Integrated third-party APIs and payment gateways",
    ],
    tech: ["React", "JavaScript", "Tailwind CSS", "REST APIs"],
    color: "emerald",
  },
  {
    period: "2021 — 2022",
    title: "Junior Developer",
    subtitle: "Learning & Building",
    description: "Foundation years — mastering web fundamentals and building real-world projects.",
    highlights: [
      "Completed full-stack development certification",
      "Built 5+ portfolio projects from scratch",
      "Started contributing to open source",
    ],
    tech: ["HTML/CSS", "JavaScript", "Node.js", "MongoDB"],
    color: "amber",
  },
]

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
