import { getProjectBySlug, type Project } from "@/lib/projects-data";

export interface Service {
  id: string;
  title: string;
  summary: string;
  /** Project slugs that show this service in practice. */
  slugs: string[];
}

// Every service below maps to real projects in projects-data.ts. Claims and
// chips come from those project entries only, so nothing is invented.
export const services: Service[] = [
  {
    id: "full-stack",
    title: "Full-stack web applications",
    summary:
      "End-to-end products where the interface, API, database, and deployment are built together.",
    slugs: ["ur-shop-bd", "english-hunt-lms", "moneyflow"],
  },
  {
    id: "ai-features",
    title: "AI features grounded in your data",
    summary:
      "AI assistants that answer from the application's own records, plus LLM content generation.",
    slugs: ["ur-shop-bd", "english-hunt-lms", "ai-content-generator"],
  },
  {
    id: "multi-tenant",
    title: "Multi-tenant admin workspaces",
    summary:
      "Role-based platforms with tenant isolation for admissions, attendance, finance, exams, and reports.",
    slugs: ["english-hunt-lms"],
  },
  {
    id: "ecommerce",
    title: "E-commerce and reliable checkout",
    summary:
      "Server-rendered catalog, database-backed cart, transactional cash-on-delivery checkout, order tracking, and an admin panel.",
    slugs: ["ur-shop-bd"],
  },
  {
    id: "saas",
    title: "SaaS foundations",
    summary:
      "Authentication, subscription billing, team management, and secure sessions to start a SaaS product.",
    slugs: ["saas-boilerplate", "moneyflow"],
  },
  {
    id: "dashboards",
    title: "Dashboards and progress analytics",
    summary:
      "Role-specific dashboards, progress tracking, reports, and CSV export for education and finance data.",
    slugs: ["educational-progress-tracker", "moneyflow"],
  },
];

export function getServiceProjects(service: Service): Project[] {
  return service.slugs
    .map((slug) => getProjectBySlug(slug))
    .filter((project): project is Project => project !== null);
}

export function getServiceChips(service: Service): string[] {
  const chips = new Set<string>();
  for (const project of getServiceProjects(service)) {
    for (const tech of project.techStack) chips.add(tech);
  }
  return [...chips];
}
