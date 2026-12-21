"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  User,
  Briefcase,
  Sparkles,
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
  Download,
  Youtube,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import { personal, navItems, youtube } from "@/lib/constants";

const navIcons: Record<string, React.ElementType> = {
  Home,
  About: User,
  Experience: Briefcase,
  Services: Sparkles,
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
  ...(youtube.url
    ? [{ href: youtube.url, label: `${youtube.name} on YouTube`, Icon: Youtube }]
    : []),
];

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

// Keep in sync with the pre-hydration script in src/app/layout.tsx.
const SIDEBAR_STORAGE_KEY = "sidebar-collapsed";
const SIDEBAR_COOKIE_NAME = "sidebar-collapsed";
const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

function readStoredCollapsed(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const stored = window.localStorage.getItem(SIDEBAR_STORAGE_KEY);
    if (stored === "1") return true;
    if (stored === "0") return false;
  } catch {
    // Ignore storage access errors and fall back to the cookie.
  }
  try {
    const match = document.cookie.match(
      new RegExp(`(?:^|;\\s*)${SIDEBAR_COOKIE_NAME}=([^;]+)`)
    );
    return match ? decodeURIComponent(match[1]) === "1" : false;
  } catch {
    return false;
  }
}

function persistCollapsed(collapsed: boolean) {
  try {
    window.localStorage.setItem(SIDEBAR_STORAGE_KEY, collapsed ? "1" : "0");
  } catch {
    // Ignore storage access errors; the cookie below is the fallback.
  }
  try {
    document.cookie = `${SIDEBAR_COOKIE_NAME}=${
      collapsed ? "1" : "0"
    }; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}; SameSite=Lax`;
  } catch {
    // Ignore cookie access errors.
  }
}

function applyCollapsedAttribute(collapsed: boolean) {
  const root = document.documentElement;
  if (collapsed) root.setAttribute("data-sidebar", "collapsed");
  else root.removeAttribute("data-sidebar");
}

let collapsedSnapshot = readStoredCollapsed();
const collapsedListeners = new Set<() => void>();

function subscribeCollapsed(listener: () => void) {
  collapsedListeners.add(listener);
  if (collapsedSnapshot) applyCollapsedAttribute(true);
  return () => {
    collapsedListeners.delete(listener);
  };
}

function getCollapsedSnapshot() {
  return collapsedSnapshot;
}

function getCollapsedServerSnapshot() {
  return false;
}

function updateCollapsedPreference(next: boolean) {
  collapsedSnapshot = next;
  applyCollapsedAttribute(next);
  persistCollapsed(next);
  collapsedListeners.forEach((listener) => listener());
}

export default function Sidebar({
  resumeAvailable = false,
}: {
  resumeAvailable?: boolean;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const collapsed = useSyncExternalStore(
    subscribeCollapsed,
    getCollapsedSnapshot,
    getCollapsedServerSnapshot
  );
  const [tooltip, setTooltip] = useState<{
    label: string;
    top: number;
  } | null>(null);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const toggleCollapsed = () => {
    setTooltip(null);
    updateCollapsedPreference(!collapsed);
  };

  const toggleLabel = collapsed ? "Expand sidebar" : "Collapse sidebar";

  const showTooltip = (
    event: { currentTarget: HTMLElement },
    label: string
  ) => {
    if (!collapsed) return;
    if (!window.matchMedia("(min-width: 1024px)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    setTooltip({ label, top: rect.top + rect.height / 2 });
  };

  const hideTooltip = () => setTooltip(null);

  return (
    <>
      <aside
        id="desktop-sidebar"
        aria-label="Sidebar"
        className="fixed left-0 top-0 z-40 hidden h-screen w-[var(--sidebar-width)] flex-col overflow-hidden border-r border-zinc-800/50 bg-zinc-950/80 backdrop-blur-xl transition-[width] duration-300 ease-out motion-reduce:transition-none md:flex"
      >
        <div className="sidebar-inner flex min-h-0 flex-1 flex-col overflow-x-hidden overflow-y-auto px-5 py-8">
          <div className="sidebar-top mb-8 flex items-center justify-between gap-2">
            <Link
              href="/"
              aria-label="Mohammad Hasib — home"
              onMouseEnter={(event) =>
                showTooltip(event, "Mohammad Hasib — home")
              }
              onMouseLeave={hideTooltip}
              onFocus={(event) =>
                showTooltip(event, "Mohammad Hasib — home")
              }
              onBlur={hideTooltip}
              className="sidebar-brand group flex min-w-0 items-center gap-3"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-strong text-sm font-bold text-zinc-950 shadow-lg shadow-accent/20 transition-shadow group-hover:shadow-accent/40">
                H
              </div>
              <div className="sidebar-brand-text min-w-0">
                <p className="truncate text-sm font-semibold leading-tight text-zinc-100">
                  Mohammad Hasib
                </p>
                <p className="truncate text-[11px] text-zinc-500">
                  {personal.role}
                </p>
              </div>
            </Link>

            <button
              type="button"
              onClick={toggleCollapsed}
              aria-label={toggleLabel}
              aria-expanded={!collapsed}
              aria-controls="desktop-sidebar"
              onMouseEnter={(event) => showTooltip(event, toggleLabel)}
              onMouseLeave={hideTooltip}
              onFocus={(event) => showTooltip(event, toggleLabel)}
              onBlur={hideTooltip}
              className="sidebar-toggle ml-auto hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-zinc-800/60 hover:text-zinc-100 lg:flex"
            >
              <PanelLeftClose
                className="sidebar-icon-expanded h-4 w-4"
                aria-hidden="true"
              />
              <PanelLeftOpen
                className="sidebar-icon-collapsed h-4 w-4"
                aria-hidden="true"
              />
            </button>
          </div>

          <nav className="flex-1" aria-label="Primary">
            <p className="sidebar-heading mb-3 text-[11px] font-medium uppercase tracking-wider text-zinc-600">
              Navigation
            </p>
            <ul className="space-y-1">
              {navItems.map(({ href, label }) => {
                const Icon = navIcons[label] || Home;
                const active = isActivePath(pathname, href);
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      aria-current={active ? "page" : undefined}
                      onMouseEnter={(event) => showTooltip(event, label)}
                      onMouseLeave={hideTooltip}
                      onFocus={(event) => showTooltip(event, label)}
                      onBlur={hideTooltip}
                      className={cn(
                        "sidebar-nav-link flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all duration-200",
                        active
                          ? "bg-zinc-800/80 text-zinc-50 shadow-sm"
                          : "text-zinc-400 hover:bg-zinc-800/40 hover:text-zinc-200"
                      )}
                    >
                      <Icon
                        className="sidebar-nav-icon h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="sidebar-label">{label}</span>
                      {active ? (
                        <motion.div
                          layoutId="active-nav"
                          className="sidebar-active-dot ml-auto h-1 w-1 rounded-full bg-accent"
                        />
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="sidebar-connect border-t border-zinc-800/50 pt-6">
            <p className="sidebar-heading mb-3 text-[11px] font-medium uppercase tracking-wider text-zinc-600">
              Connect
            </p>
            <div className="sidebar-socials flex flex-wrap gap-2">
              {socialLinks.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  onMouseEnter={(event) => showTooltip(event, label)}
                  onMouseLeave={hideTooltip}
                  onFocus={(event) => showTooltip(event, label)}
                  onBlur={hideTooltip}
                  className="sidebar-social-link flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-800/50 text-zinc-400 transition-all hover:bg-zinc-700/50 hover:text-zinc-100"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {resumeAvailable ? (
            <a
              href={personal.resumeUrl}
              download
              onMouseEnter={(event) => showTooltip(event, "Download resume")}
              onMouseLeave={hideTooltip}
              onFocus={(event) => showTooltip(event, "Download resume")}
              onBlur={hideTooltip}
              className="sidebar-resume mt-6 flex items-center justify-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/40 px-3 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:bg-zinc-800/60 hover:text-zinc-100"
            >
              <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="sidebar-label">Download resume</span>
            </a>
          ) : null}
        </div>
      </aside>

      {tooltip ? (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed left-[calc(var(--sidebar-width)+0.625rem)] z-[70] hidden -translate-y-1/2 whitespace-nowrap rounded-lg border border-zinc-700/80 bg-zinc-900 px-2.5 py-1.5 text-xs font-medium text-zinc-100 shadow-xl shadow-black/40 lg:block"
          style={{ top: tooltip.top }}
        >
          {tooltip.label}
        </div>
      ) : null}

      <div className="fixed left-0 right-0 top-0 z-50 border-b border-zinc-800/50 bg-zinc-950/80 px-4 py-3 backdrop-blur-xl md:hidden">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-strong text-xs font-bold text-zinc-950">
              H
            </div>
            <span className="text-sm font-semibold text-zinc-100">Hasib</span>
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-800/50 text-zinc-400 transition-colors hover:text-zinc-100"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="h-14 md:hidden" />

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm md:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute right-0 top-0 h-full w-full max-w-[320px] overflow-y-auto border-l border-zinc-800/50 bg-zinc-950"
              aria-label="Mobile navigation"
            >
              <div className="flex items-center justify-between border-b border-zinc-800/50 p-5">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-strong text-xs font-bold text-zinc-950">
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
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-800/50 text-zinc-400 transition-colors hover:text-zinc-100"
                  aria-label="Close menu"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-5">
                <p className="mb-3 text-[11px] font-medium uppercase tracking-wider text-zinc-600">
                  Navigation
                </p>
                <ul className="space-y-1">
                  {navItems.map(({ href, label }) => {
                    const Icon = navIcons[label] || Home;
                    const active = isActivePath(pathname, href);
                    return (
                      <li key={href}>
                        <Link
                          href={href}
                          onClick={() => setMobileOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition-all",
                            active
                              ? "bg-zinc-800/80 text-zinc-50"
                              : "text-zinc-400 hover:bg-zinc-800/40 hover:text-zinc-200"
                          )}
                        >
                          <Icon className="h-4 w-4" />
                          <span>{label}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-8 border-t border-zinc-800/50 pt-6">
                  <p className="mb-3 text-[11px] font-medium uppercase tracking-wider text-zinc-600">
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
                        className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-800/50 text-zinc-400 transition-all hover:bg-zinc-700/50 hover:text-zinc-100"
                      >
                        <Icon className="h-5 w-5" />
                      </a>
                    ))}
                  </div>
                </div>

                {resumeAvailable ? (
                  <a
                    href={personal.resumeUrl}
                    download
                    className="mt-8 flex w-full items-center justify-center rounded-xl bg-accent-strong px-4 py-3 text-sm font-semibold text-zinc-950 transition-all hover:bg-accent"
                  >
                    Download resume
                  </a>
                ) : null}
              </div>
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <nav
        className="fixed bottom-0 left-0 right-0 z-50 px-3 pb-3 md:hidden"
        aria-label="Quick navigation"
      >
        <div className="rounded-2xl border border-zinc-800/50 bg-zinc-900/95 px-2 py-2 shadow-2xl shadow-black/40 backdrop-blur-lg">
          <div className="flex items-center justify-around">
            {navItems.slice(0, 5).map(({ href, label }) => {
              const Icon = navIcons[label] || Home;
              const active = isActivePath(pathname, href);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex flex-col items-center gap-0.5 rounded-xl px-2 py-1.5 transition-all",
                    active
                      ? "text-violet-400"
                      : "text-zinc-500 hover:text-zinc-300"
                  )}
                >
                  <Icon className="h-5 w-5" />
                  <span className="text-[9px] font-medium">{label}</span>
                </Link>
              );
            })}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="flex flex-col items-center gap-0.5 rounded-xl px-2 py-1.5 text-zinc-500 transition-all hover:text-zinc-300"
              aria-label="More"
            >
              <Menu className="h-5 w-5" />
              <span className="text-[9px] font-medium">More</span>
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}
