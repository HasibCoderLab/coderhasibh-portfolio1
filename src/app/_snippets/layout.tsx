import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Code Snippets",
  description:
    "Useful programming snippets and practical engineering knowledge by Mohammad Hasib Hasan.",
  alternates: { canonical: "/snippets" },
};

export default function SnippetsLayout({ children }: { children: React.ReactNode }) {
  return children;
}