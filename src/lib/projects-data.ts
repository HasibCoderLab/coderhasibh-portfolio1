export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  detailedDescription: string;
  image: string;
  tags: string[];
  category: "Full Stack" | "AI" | "Education" | "SaaS";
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
    title: "LMS Platform",
    slug: "lms-platform",
    description: "Complete Learning Management System with course management, user dashboards, and role-based access.",
    detailedDescription:
      "A comprehensive Learning Management System (LMS) platform built with the MERN Stack. This real-world e-learning application includes course management, user enrollments, role-based authentication, and a powerful admin dashboard similar to platforms like Udemy and Coursera.",
    image: "/lms.jpg",
    tags: ["Education", "MERN", "Full-Stack", "E-learning", "React", "Node.js"],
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
    links: {
      visit: "https://lms-platform.example.com",
      github: "https://github.com/mohammadhasib/lms-platform",
    },
  },
  {
    id: "2",
    title: "Educational Progress Tracker",
    slug: "educational-progress-tracker",
    description: "Track student progress, assignments, and performance analytics in real-time.",
    detailedDescription:
      "An intelligent educational progress tracking system that helps educators monitor student performance, manage assignments, and generate insightful analytics. Features real-time progress visualization and automated reporting.",
    image: "/tracker.jpg",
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
    links: {
      visit: "https://progress-tracker.example.com",
      github: "https://github.com/mohammadhasib/progress-tracker",
    },
  },
  {
    id: "3",
    title: "AI Content Generator",
    slug: "ai-content-generator",
    description: "AI-powered content creation platform with multi-format generation and editing.",
    detailedDescription:
      "A sophisticated AI content generation platform that leverages LLMs to create blog posts, marketing copy, social media content, and more. Features fine-tuned prompts, template management, and collaborative editing.",
    image: "/ai-content.jpg",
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
    links: {
      github: "https://github.com/mohammadhasib/ai-content-generator",
    },
  },
  {
    id: "4",
    title: "SaaS Boilerplate",
    slug: "saas-boilerplate",
    description: "Production-ready SaaS starter with authentication, billing, and team management.",
    detailedDescription:
      "A comprehensive SaaS boilerplate that accelerates product development. Includes authentication, subscription billing, team management, API rate limiting, and deployment configurations out of the box.",
    image: "/saas.jpg",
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
    links: {
      github: "https://github.com/mohammadhasib/saas-boilerplate",
    },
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

export const projectCategories = ["All", "Full Stack", "AI", "Education", "SaaS"] as const
