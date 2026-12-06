import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Professional experience and technical focus of Mohammad Hasib Hasan, Full Stack Developer.",
  alternates: { canonical: "/experience" },
};

export default function ExperienceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
