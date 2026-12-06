export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  detailedDescription: string;
  image?: string;
  tags: string[];
  category: "Full Stack" | "AI" | "Education" | "SaaS" | "Client Work";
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
      "A client e-commerce storefront built with Next.js, TypeScript, Prisma, and PostgreSQL.",
    detailedDescription:
      "UR Shop BD is a client e-commerce application with a responsive product storefront, catalog browsing, and a type-safe data layer built on Prisma and PostgreSQL.",
    image: "/E-Commers-Site.png",
    tags: ["Client Work", "E-commerce", "Next.js", "Prisma", "PostgreSQL"],
    category: "Client Work",
    status: "active",
    techStack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    features: [
      "Responsive storefront with a product catalog",
      "Product detail pages and cart flow",
      "Type-safe database access with Prisma",
      "Server-rendered pages for fast loads",
    ],
    challenges: [
      "Modeling products, orders, and inventory with Prisma",
      "Keeping storefront pages fast and server-rendered",
      "Maintaining end-to-end TypeScript type safety",
    ],
    learningOutcomes: [
      "Prisma schema design and relational data modeling",
      "PostgreSQL-backed e-commerce data flows",
      "Next.js App Router patterns for commerce pages",
      "Type-safe full-stack development with TypeScript",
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
      "Learning management system with course management, enrollments, and role-based dashboards.",
    detailedDescription:
      "English Hunt LMS is a learning management system for managing courses, lessons, and student enrollments, with role-based access for administrators, instructors, and learners.",
    image: "/English-Hunt-LMS.png",
    tags: ["Education", "LMS", "Full-Stack", "E-learning"],
    category: "Education",
    status: "active",
    techStack: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "JWT", "Redux"],
    features: [
      "Course management system with categories and lessons",
      "User enrollment and progress tracking",
      "Role-based access (Admin/Instructor/Student)",
      "Interactive course player with video support",
      "Admin dashboard for user and course management",
      "Responsive mobile-friendly design",
    ],
    challenges: [
      "Implementing complex role-based access control across the platform",
      "Designing efficient database schema for course-lesson relationships",
      "Building a responsive video player with progress tracking",
    ],
    learningOutcomes: [
      "Authentication & role-based access control patterns",
      "RESTful API development with Express.js",
      "MongoDB data modeling for complex relationships",
      "State management with Redux for large applications",
      "Protected routes and middleware implementation",
    ],
    links: {},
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
