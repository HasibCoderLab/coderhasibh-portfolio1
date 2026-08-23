"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  User,
  Briefcase,
  FolderKanban,
  Wrench,
  FileText,
  Mail,
  Menu,
  X,
  Github,
  Linkedin,
  Facebook,
  Instagram,
  ExternalLink,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import { personal, navItems } from "@/lib/constants";

const navIcons: Record<string, React.ElementType> = {
  Home,
  About: User,
  Experience: Briefcase,
  Projects: FolderKanban,
  Tools: Wrench,
  Blog: FileText,
  Contact: Mail,
};

const socialLinks = [
  { href: personal.social.github, label: "GitHub", Icon: Github },
  { href: personal.social.linkedin, label: "LinkedIn", Icon: Linkedin },
  { href: personal.social.facebook, label: "Facebook", Icon: Facebook },
  { href: personal.social.instagram, label: "Instagram", Icon: Instagram },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <aside className="hidden md:flex flex-col w-[260px] h-screen px-5 py-8 bg-zinc-950/80 border-r border-zinc-800/50 fixed left-0 top-0 overflow-y-auto z-40 backdrop-blur-xl">
        <Link href="/" className="flex items-center gap-3 mb-8 group">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-sm font-bold text-white shadow-lg shadow-violet-500/20 group-hover:shadow-violet-500/40 transition-shadow">
            H
          </div>
          <div>
            <p className="font-semibold text-zinc-100 text-sm leading-tight">Mohammad Hasib</p>
            <p className="text-[11px] text-zinc-500">{personal.role}</p>
          </div>
        </Link>

        <nav className="flex-1">
          <p className="text-[11px] text-zinc-600 uppercase tracking-wider mb-3 font-medium">Navigation</p>
          <ul className="space-y-1">
            {navItems.map(({ href, label }) => {
              const Icon = navIcons[label] || Home;
              const active = pathname === href;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200",
                      active
                        ? "bg-zinc-800/80 text-zinc-50 shadow-sm"
                        : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40"
                    )}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{label}</span>
                    {active && (
                      <motion.div
                        layoutId="active-nav"
                        className="ml-auto w-1 h-1 rounded-full bg-violet-500"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="pt-6 border-t border-zinc-800/50">
          <p className="text-[11px] text-zinc-600 uppercase tracking-wider mb-3 font-medium">Connect</p>
          <div className="flex gap-2">
            {socialLinks.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-8 h-8 rounded-lg bg-zinc-800/50 flex items-center justify-center text-zinc-400 hover:text-zinc-100 hover:bg-zinc-700/50 transition-all"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        <p className="mt-4 text-[10px] text-zinc-700">
          Built with Next.js & Tailwind
        </p>
      </aside>

      <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-800/50 px-4 py-3">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-xs font-bold text-white">
              H
            </div>
            <span className="text-sm font-semibold text-zinc-100">Hasib</span>
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="w-9 h-9 rounded-lg bg-zinc-800/50 flex items-center justify-center text-zinc-400 hover:text-zinc-100 transition-colors"
            aria-label="Open menu"
          >
            <Menu className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="md:hidden h-14" />

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="md:hidden fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute right-0 top-0 h-full w-full max-w-[320px] bg-zinc-950 border-l border-zinc-800/50 overflow-y-auto"
            >
              <div className="flex items-center justify-between p-5 border-b border-zinc-800/50">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-xs font-bold text-white">
                    H
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-zinc-100">Hasib</p>
                    <p className="text-[10px] text-zinc-500">{personal.role}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="w-9 h-9 rounded-lg bg-zinc-800/50 flex items-center justify-center text-zinc-400 hover:text-zinc-100 transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5">
                <p className="text-[11px] text-zinc-600 uppercase tracking-wider mb-3 font-medium">
                  Navigation
                </p>
                <ul className="space-y-1">
                  {navItems.map(({ href, label }) => {
                    const Icon = navIcons[label] || Home;
                    const active = pathname === href;
                    return (
                      <li key={href}>
                        <Link
                          href={href}
                          onClick={() => setMobileOpen(false)}
                          className={cn(
                            "flex items-center gap-3 px-3 py-3 rounded-lg text-sm transition-all",
                            active
                              ? "bg-zinc-800/80 text-zinc-50"
                              : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40"
                          )}
                        >
                          <Icon className="w-4 h-4" />
                          <span>{label}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-8 pt-6 border-t border-zinc-800/50">
                  <p className="text-[11px] text-zinc-600 uppercase tracking-wider mb-3 font-medium">
                    Connect
                  </p>
                  <div className="flex gap-3">
                    {socialLinks.map(({ href, label, Icon }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        className="w-10 h-10 rounded-xl bg-zinc-800/50 flex items-center justify-center text-zinc-400 hover:text-zinc-100 hover:bg-zinc-700/50 transition-all"
                      >
                        <Icon className="w-5 h-5" />
                      </a>
                    ))}
                  </div>
                </div>

                <div className="mt-8">
                  <a
                    href={personal.resumeUrl}
                    download
                    className="flex items-center justify-center gap-2 w-full rounded-xl bg-zinc-100 text-zinc-950 px-4 py-3 text-sm font-semibold hover:bg-zinc-200 transition-all"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Download Resume
                  </a>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 px-3 pb-3">
        <div className="bg-zinc-900/95 backdrop-blur-lg border border-zinc-800/50 rounded-2xl px-2 py-2 shadow-2xl shadow-black/40">
          <div className="flex items-center justify-around">
            {navItems.slice(0, 5).map(({ href, label }) => {
              const Icon = navIcons[label] || Home;
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    "flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-xl transition-all",
                    active
                      ? "text-violet-400"
                      : "text-zinc-500 hover:text-zinc-300"
                  )}
                  aria-label={label}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-[9px] font-medium">{label}</span>
                </Link>
              );
            })}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-xl text-zinc-500 hover:text-zinc-300 transition-all"
              aria-label="More"
            >
              <Menu className="w-5 h-5" />
              <span className="text-[9px] font-medium">More</span>
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}
