import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Services by Mohammad Hasib Hasan, Full Stack Developer: full-stack web apps, AI features grounded in your data, multi-tenant workspaces, e-commerce, and SaaS foundations.",
  alternates: { canonical: "/services" },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
