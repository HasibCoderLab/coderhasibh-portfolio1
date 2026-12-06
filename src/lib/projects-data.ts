export type ProjectCategory =
  | "Full Stack"
  | "AI"
  | "Education"
  | "SaaS"
  | "Client Work";

export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  detailedDescription: string;
  image?: string;
  tags: string[];
  category: ProjectCategory;
  categories?: ProjectCategory[];
  status: "active" | "archived";
  techStack: string[];
  features: string[];
  challenges: string[];
  learningOutcomes: string[];
  links: {
    visit?: string;
    github?: string;
  };
}

export const projects: Project[] = [
  {
    id: "1",
    title: "UR Shop BD",
    slug: "ur-shop-bd",
    description:
      "A production-grade Bangladeshi e-commerce platform with a real cart, COD checkout, order tracking, and an AI shopping assistant.",
    detailedDescription:
      "UR Shop BD is a client e-commerce platform built as a modular monolith with Next.js, TypeScript, Prisma, and PostgreSQL. The storefront is fully server-rendered with a real database-backed catalog, authentication, customer accounts, an admin panel, and URIA — a bilingual AI shopping assistant that answers questions about products, prices, stock, and store policies.",
    image: "/Projects/E-Commers-Site.png",
    tags: [
      "Client Work",
      "E-commerce",
      "Next.js",
      "Prisma",
      "PostgreSQL",
      "AI Assistant",
    ],
    category: "Client Work",
    status: "active",
    techStack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Prisma",
      "PostgreSQL",
      "Zod",
      "Gemini",
      "Vitest",
    ],
    features: [
      "Server-rendered storefront with a real database-backed catalog",
      "Catalog search, category and price filters, sorting, and URL-based pagination",
      "Product pages with image gallery, specs, stock status, and related products",
      "PostgreSQL-backed cart for guests and customers with merge on login",
      "Transactional cash-on-delivery checkout with server-authoritative pricing",
      "Customer accounts with bcrypt auth, HttpOnly sessions, and role-based access",
      "Order history and public order tracking by order number and phone",
      "URIA, a bilingual AI shopping assistant with live store lookups",
      "Admin settings and AI analytics panel",
    ],
    challenges: [
      "Modeling catalog, inventory, carts, and orders in a relational schema with Prisma",
      "Keeping pricing and stock server-authoritative during checkout to prevent tampering",
      "Making checkout transactional and idempotent so double submits cannot double-reserve inventory",
      "Merging guest carts into customer carts on login without losing items",
      "Grounding a bilingual AI assistant in live store data with a safe fallback mode",
    ],
    learningOutcomes: [
      "Modular monolith architecture with domain services and repositories",
      "Prisma schema design and PostgreSQL transactions",
      "Authentication with bcrypt hashing, HttpOnly sessions, and role-based access",
      "Server Components and Server Actions in the Next.js App Router",
      "Building an AI assistant grounded in live store data",
    ],
    links: {
      visit: "https://ur-shop-bd.vercel.app/",
    },
  },
  {
    id: "2",
    title: "English Hunt LMS",
    slug: "english-hunt-lms",
    description:
      "A client LMS and multi-tenant institute management workspace for courses, quizzes, attendance, finance, and exams.",
    detailedDescription:
      "English Hunt is a client learning platform that grew from a course-selling site into a full LMS plus a multi-tenant institute management workspace for coaching centers and schools in Bangladesh. Students learn through courses, quizzes, vocabulary, and sentence practice, while staff manage admissions, batches, attendance, finance, exams, and results from one role-aware system.",
    image: "/Projects/English-Hunt-LMS.png",
    tags: [
      "Client Work",
      "LMS",
      "EdTech",
      "Multi-tenant",
      "Full-Stack",
      "AI",
    ],
    category: "Client Work",
    categories: ["Education", "Client Work"],
    status: "active",
    techStack: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Express",
      "Prisma",
      "PostgreSQL",
      "JWT",
      "Gemini",
      "Vitest",
      "Playwright",
    ],
    features: [
      "Course catalog, lesson player, and enrollment with free previews",
      "Server-scored quizzes with autosave, resume, and attempt history",
      "Vocabulary practice with spaced-repetition review",
      "Sentence builder with multiple exercise types and server validation",
      "Unified learning progress across lessons, quizzes, vocabulary, and sentences",
      "Payments, notifications, student dashboard, and an AI learning assistant",
      "Multi-tenant institute workspace with role-based permissions",
      "Admissions, batches, routines, attendance, finance, and exams",
      "Configurable grading, results, announcements, reports, and an audit log",
      "Student and guardian portal backed by tenant-isolated APIs",
    ],
    challenges: [
      "Designing a 57-model Prisma schema spanning LMS and institute operations",
      "Enforcing tenant isolation from verified institution membership",
      "Building a module/action permission system with per-role templates",
      "Making quizzes and payments idempotent and safe to resume",
      "Linking institute batches to LMS courses without duplicating progress",
    ],
    learningOutcomes: [
      "Multi-tenant architecture with membership-verified context",
      "Role and permission modelling for complex organizations",
      "Relational data modelling for finance, attendance, and exams",
      "API design with Express, Prisma, Zod, and Swagger",
      "End-to-end testing with Vitest, Supertest, and Playwright",
    ],
    links: {},
  },
  {
    id: "6",
    title: "MoneyFlow",
    slug: "moneyflow",
    description:
      "An AI-first personal finance SaaS for accounts, budgets, goals, and spending insights, built with Next.js and NestJS.",
    detailedDescription:
      "MoneyFlow (working title) is a personal finance SaaS for students, beginner savers, and young earners under the PaathAI umbrella. It is built as a modular monolith with a Next.js 16 web app, a NestJS API, and PostgreSQL 16 via Prisma. Money is stored as exact integer minor units (BDT-first), with accounts, income/expense/transfer ledger, categories, summaries, budgets, savings goals, reports, preferences, a customizable dashboard, CSV export, and self-service deletion with audit events. Authentication uses Better Auth with Argon2id and HttpOnly sessions, and an AI money assistant grounded in recorded data is planned for V1.",
    image: "/Projects/Money-Flow-Saas.png",
    tags: [
      "SaaS",
      "FinTech",
      "Personal Finance",
      "Full-Stack",
      "AI-First",
      "TypeScript",
    ],
    category: "SaaS",
    status: "active",
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "NestJS",
      "Prisma",
      "PostgreSQL",
      "Better Auth",
      "Vitest",
    ],
    features: [
      "Accounts and wallets with server-derived balances",
      "Income, expense, and transfer ledger with filters and stable pagination",
      "Budgets with per-category limits and truthful overspend states",
      "Savings goals with a contribution ledger and emergency-fund preset",
      "Daily, weekly, and monthly summaries plus category reports",
      "Customizable dashboard layout with persisted widget order",
      "Theme, language (English/Bangla), and locale preferences",
      "CSV export and self-service account deletion with an audit trail",
      "Exact BDT money arithmetic in integer minor units",
      "AI money assistant planned for V1, grounded in recorded data",
    ],
    challenges: [
      "Keeping financial arithmetic exact with integer minor units instead of floating point",
      "Designing a modular monolith where only the API owns the database",
      "Enforcing per-user isolation on every read, write, export, and delete",
      "Making balances, budgets, and goal progress derived rather than stored",
      "Designing idempotent, transactional flows for money movement",
    ],
    learningOutcomes: [
      "Domain-driven money modelling with strict parsing and exact arithmetic",
      "NestJS modular architecture with thin controllers and domain services",
      "Prisma schema design with financial invariants and migrations",
      "Secure session auth with Argon2id, HttpOnly cookies, and rate limits",
      "Testing strategy across unit, PostgreSQL integration, and web layers",
    ],
    links: {
      visit: "https://money-flow-sigma-snowy.vercel.app/",
    },
  },
  {
    id: "3",
    title: "Educational Progress Tracker",
    slug: "educational-progress-tracker",
    description: "Track student progress, assignments, and performance analytics in real-time.",
    detailedDescription:
      "An intelligent educational progress tracking system that helps educators monitor student performance, manage assignments, and generate insightful analytics. Features real-time progress visualization and automated reporting.",
    tags: ["Education", "Analytics", "Full-Stack", "Data Visualization"],
    category: "Education",
    status: "active",
    techStack: ["React", "Node.js", "Express", "PostgreSQL", "Chart.js", "Tailwind CSS"],
    features: [
      "Student performance dashboards with visual analytics",
      "Assignment management and grading system",
      "Real-time progress tracking and reporting",
      "Automated performance insights and recommendations",
      "Multi-classroom and multi-teacher support",
      "Export reports in PDF and CSV formats",
    ],
    challenges: [
      "Processing and visualizing large datasets efficiently",
      "Designing intuitive dashboards for different user roles",
      "Implementing real-time updates across multiple clients",
    ],
    learningOutcomes: [
      "Data visualization techniques with Chart.js",
      "Complex SQL queries for educational analytics",
      "Real-time data synchronization patterns",
      "Building role-specific dashboard interfaces",
    ],
    links: {},
  },
  {
    id: "4",
    title: "AI Content Generator",
    slug: "ai-content-generator",
    description: "AI-powered content creation platform with multi-format generation and editing.",
    detailedDescription:
      "A sophisticated AI content generation platform that leverages LLMs to create blog posts, marketing copy, social media content, and more. Features fine-tuned prompts, template management, and collaborative editing.",
    tags: ["AI", "SaaS", "Full-Stack", "Content Creation"],
    category: "AI",
    status: "active",
    techStack: ["Next.js", "TypeScript", "OpenAI", "MongoDB", "Tailwind CSS", "Clerk"],
    features: [
      "Multi-format AI content generation (blog, social, email)",
      "Custom fine-tuned prompt templates",
      "Collaborative editing with version history",
      "Content scheduling and publishing",
      "Analytics dashboard for content performance",
      "Team workspace with role management",
    ],
    challenges: [
      "Optimizing LLM API calls for cost and speed",
      "Building reliable prompt template engine",
      "Handling concurrent editing conflicts",
    ],
    learningOutcomes: [
      "LLM integration patterns and prompt engineering",
      "Building scalable SaaS architecture with Next.js",
      "Real-time collaboration features implementation",
      "API optimization and cost management strategies",
    ],
    links: {},
  },
  {
    id: "5",
    title: "SaaS Boilerplate",
    slug: "saas-boilerplate",
    description: "Production-ready SaaS starter with authentication, billing, and team management.",
    detailedDescription:
      "A comprehensive SaaS boilerplate that accelerates product development. Includes authentication, subscription billing, team management, API rate limiting, and deployment configurations out of the box.",
    tags: ["SaaS", "Full-Stack", "Boilerplate", "Production"],
    category: "SaaS",
    status: "active",
    techStack: ["Next.js", "TypeScript", "Prisma", "Stripe", "PostgreSQL", "Tailwind CSS"],
    features: [
      "Authentication with OAuth providers (Google, GitHub)",
      "Subscription billing with Stripe integration",
      "Team management with invite system",
      "API rate limiting and monitoring",
      "Pre-built dashboard and settings pages",
      "Docker development environment setup",
    ],
    challenges: [
      "Designing flexible subscription tier system",
      "Implementing secure multi-tenant data isolation",
      "Building extensible API architecture for future features",
    ],
    learningOutcomes: [
      "SaaS architecture patterns and best practices",
      "Payment integration and subscription management",
      "Multi-tenant database design strategies",
      "Production deployment and DevOps workflows",
    ],
    links: {},
  },
]

export function getProjectCategories(project: Project): ProjectCategory[] {
  return project.categories && project.categories.length > 0
    ? project.categories
    : [project.category];
}

export function getProjectBySlug(slug: string | undefined | null): Project | null {
  const normalized = decodeURIComponent(String(slug ?? "")).trim()
  if (!normalized) return null
  return projects.find((p) => p.slug === normalized) ?? null
}

export function getAllProjectSlugs(): string[] {
  return projects.map((p) => p.slug)
}

export function getProjectUrl(project: Project | { slug: string }) {
  return `/projects/${project.slug}`
}

export function getAllProjects(): Project[] {
  return [...projects]
}

export const projectCategories = [
  "All",
  "Full Stack",
  "AI",
  "Education",
  "SaaS",
  "Client Work",
] as const
