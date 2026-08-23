import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Sidebar from "@/components/navigation/Sidebar";
import Chatbot from "@/components/sections/Chatbot";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hasib.dev"),
  title: {
    default: "Mohammad Hasib Hasan | Full Stack Developer",
    template: "%s | Mohammad Hasib Hasan",
  },
  description:
    "Full Stack Developer building scalable web applications, exploring modern technologies, and creating impactful digital experiences.",
  keywords: [
    "Full Stack Developer",
    "React",
    "Next.js",
    "Node.js",
    "TypeScript",
    "MERN Stack",
    "Web Development",
    "Portfolio",
  ],
  authors: [{ name: "Mohammad Hasib Hasan" }],
  creator: "Mohammad Hasib Hasan",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://hasib.dev",
    siteName: "Mohammad Hasib Hasan",
    title: "Mohammad Hasib Hasan | Full Stack Developer",
    description:
      "Building scalable web applications, exploring modern technologies, and creating impactful digital experiences.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Mohammad Hasib Hasan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohammad Hasib Hasan | Full Stack Developer",
    description:
      "Building scalable web applications, exploring modern technologies, and creating impactful digital experiences.",
    images: ["/og-image.png"],
    creator: "@mohammadhasib",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-zinc-950 text-zinc-100 antialiased`}
      >
        <div className="flex min-h-screen">
          <Sidebar />
          <div className="flex min-h-screen flex-1 flex-col md:ml-[260px]">
            <main className="flex-1">{children}</main>
            <Chatbot />
          </div>
        </div>
      </body>
    </html>
  );
}
