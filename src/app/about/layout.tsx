import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Mohammad Hasib Hasan, a Full Stack Developer building scalable, performant web applications.",
  alternates: { canonical: "/about" },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
