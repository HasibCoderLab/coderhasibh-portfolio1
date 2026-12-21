import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Sidebar from "@/components/navigation/Sidebar";
import { SiteFooter } from "@/components/navigation/site-footer";
import Chatbot from "@/components/sections/Chatbot";
import { AmbientBackground } from "@/components/ui/ambient-background";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { careerStartYear, experienceData, personal, youtube } from "@/lib/constants";
import { hasResumePdf } from "@/lib/resume";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://hasib.dev";

// Runs before the rest of the body is parsed so a collapsed sidebar never
// flashes expanded on reload. Keep the keys in sync with Sidebar.tsx.
const sidebarInitScript = `(function(){try{var value=null;try{value=window.localStorage.getItem("sidebar-collapsed");}catch(err){}if(value!=="1"&&value!=="0"){var match=document.cookie.match(/(?:^|;\\s*)sidebar-collapsed=([^;]+)/);value=match?decodeURIComponent(match[1]):null;}if(value==="1"){document.documentElement.setAttribute("data-sidebar","collapsed");}}catch(err){}})();`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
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
  authors: [{ name: "Mohammad Hasib Hasan", url: siteUrl }],
  creator: "Mohammad Hasib Hasan",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Mohammad Hasib Hasan",
    title: "Mohammad Hasib Hasan | Full Stack Developer",
    description:
      "Building scalable web applications, exploring modern technologies, and creating impactful digital experiences.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohammad Hasib Hasan | Full Stack Developer",
    description:
      "Building scalable web applications, exploring modern technologies, and creating impactful digital experiences.",
  },
};

export const viewport: Viewport = {
  themeColor: "#09090b",
  colorScheme: "dark",
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personal.name,
  jobTitle: personal.role,
  description: `Self-taught web developer since ${careerStartYear}. Full Stack Developer since ${experienceData[0].year}.`,
  hasOccupation: {
    "@type": "Occupation",
    name: personal.role,
    startDate: String(experienceData[0].year),
  },
  url: siteUrl,
  email: personal.email,
  sameAs: [
    personal.social.github,
    personal.social.linkedin,
    youtube.url,
    personal.social.facebook,
    personal.social.instagram,
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const resumeAvailable = hasResumePdf();

  return (
    <html
      lang="en"
      className="dark"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-zinc-950 text-zinc-100 antialiased`}
      >
        <script dangerouslySetInnerHTML={{ __html: sidebarInitScript }} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-zinc-100 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-zinc-950"
        >
          Skip to content
        </a>
        <AmbientBackground />
        <ScrollProgress />
        <div className="flex min-h-screen">
          <Sidebar resumeAvailable={resumeAvailable} />
          <div className="flex min-h-screen min-w-0 flex-1 flex-col transition-[margin-left] duration-300 ease-out motion-reduce:transition-none md:ml-[var(--sidebar-width)]">
            <main id="main" className="flex-1">
              {children}
            </main>
            <SiteFooter />
            <Chatbot />
          </div>
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
