import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tools",
  description:
    "The editors, languages, and platforms Mohammad Hasib Hasan uses to build software.",
  alternates: { canonical: "/tools" },
};

export default function ToolsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
