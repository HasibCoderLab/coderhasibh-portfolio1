import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Mohammad Hasib Hasan's journey since 2024: self-taught learning, professional-level work, and Full Stack Developer since 2026.",
  alternates: { canonical: "/experience" },
};

export default function ExperienceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
