"use client";

import { useState } from "react";
import {
  Mail,
  MapPin,
  Send,
  Github,
  Linkedin,
  Facebook,
  Instagram,
  Youtube,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import { buttonClass } from "@/components/ui/button";
import { personal, youtube } from "@/lib/constants";

type Status = "idle" | "submitting" | "success" | "error" | "unconfigured";

const socialLinks = [
  { href: personal.social.github, label: "GitHub", Icon: Github },
  { href: personal.social.linkedin, label: "LinkedIn", Icon: Linkedin },
  { href: personal.social.facebook, label: "Facebook", Icon: Facebook },
  { href: personal.social.instagram, label: "Instagram", Icon: Instagram },
  ...(youtube.url
    ? [{ href: youtube.url, label: `${youtube.name} on YouTube`, Icon: Youtube }]
    : []),
];

const inputClass =
  "w-full rounded-xl border border-zinc-800 bg-zinc-950/60 px-4 py-3 text-sm text-zinc-100 outline-none transition-colors placeholder:text-zinc-600 focus:border-zinc-600 focus-visible:ring-1 focus-visible:ring-zinc-600";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState<string | null>(null);

  const mailto = `mailto:${personal.email}?subject=${encodeURIComponent(
    "Project inquiry"
  )}`;

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = "Name is required.";
    if (!form.email.trim()) next.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = "Enter a valid email address.";
    if (!form.message.trim()) next.message = "Message is required.";
    else if (form.message.trim().length < 10)
      next.message = "Message must be at least 10 characters.";
    return next;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    setServerError(null);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json().catch(() => null);

      if (response.ok && data?.ok) {
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
        return;
      }

      if (response.status === 503 && data?.error === "not_configured") {
        setStatus("unconfigured");
        return;
      }

      setServerError(data?.error ?? "The message could not be sent.");
      setStatus("error");
    } catch {
      setServerError("Network error. Please try again.");
      setStatus("error");
    }
  };

  const submitting = status === "submitting";

  return (
    <div className="page-shell">
      <Container>
        <div className="mx-auto max-w-3xl">
          <PageHeader
            eyebrow="Get in touch"
            title="Contact"
            description="Have a project in mind or a role to discuss? Send a message and I'll get back to you."
          />

          <Reveal delay={0.05}>
            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              <div className="flex items-center gap-4 rounded-xl border border-zinc-800/60 bg-zinc-900/20 p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900">
                  <Mail className="h-4 w-4 text-zinc-300" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-zinc-500">Email</p>
                  <a
                    href={mailto}
                    className="truncate text-sm text-zinc-200 transition-colors hover:text-white"
                  >
                    {personal.email}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4 rounded-xl border border-zinc-800/60 bg-zinc-900/20 p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900">
                  <MapPin className="h-4 w-4 text-zinc-300" />
                </div>
                <div>
                  <p className="text-xs text-zinc-500">Location</p>
                  <p className="text-sm text-zinc-200">{personal.location}</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-8">
              {status === "success" ? (
                <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-8 text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/10">
                    <CheckCircle2 className="h-6 w-6 text-emerald-400" />
                  </div>
                  <h2 className="text-lg font-semibold text-zinc-100">
                    Message sent
                  </h2>
                  <p className="mt-2 text-sm text-zinc-400">
                    Thanks for reaching out. I&apos;ll reply as soon as I can.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className={buttonClass("secondary", "mt-6")}
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5 rounded-2xl border border-zinc-800/60 bg-zinc-900/20 p-6 md:p-8"
                >
                  {status === "unconfigured" ? (
                    <div className="flex items-start gap-3 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                      <div className="text-xs leading-relaxed text-amber-200/90">
                        <p className="font-medium text-amber-200">
                          Direct delivery isn&apos;t connected yet.
                        </p>
                        <p className="mt-1">
                          Email delivery needs to be configured on the server.
                          In the meantime, use the email link above to reach out
                          directly.
                        </p>
                        <a
                          href={mailto}
                          className="mt-2 inline-flex items-center gap-1 font-medium text-amber-200 underline underline-offset-4"
                        >
                          Open mail app
                        </a>
                      </div>
                    </div>
                  ) : null}

                  {status === "error" && serverError ? (
                    <div
                      className="flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/5 p-4"
                      role="alert"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                      <p className="text-xs leading-relaxed text-red-300">
                        {serverError}
                      </p>
                    </div>
                  ) : null}

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-2 block text-sm font-medium text-zinc-300"
                      >
                        Name
                      </label>
                      <input
                        id="name"
                        type="text"
                        value={form.name}
                        onChange={(event) =>
                          setForm({ ...form, name: event.target.value })
                        }
                        placeholder="Your name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "name-error" : undefined}
                        className={inputClass}
                      />
                      {errors.name ? (
                        <p id="name-error" className="mt-1 text-xs text-red-400">
                          {errors.name}
                        </p>
                      ) : null}
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block text-sm font-medium text-zinc-300"
                      >
                        Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={(event) =>
                          setForm({ ...form, email: event.target.value })
                        }
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? "email-error" : undefined
                        }
                        className={inputClass}
                      />
                      {errors.email ? (
                        <p id="email-error" className="mt-1 text-xs text-red-400">
                          {errors.email}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2 block text-sm font-medium text-zinc-300"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      value={form.message}
                      onChange={(event) =>
                        setForm({ ...form, message: event.target.value })
                      }
                      placeholder="Tell me about your project..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? "message-error" : undefined
                      }
                      className={`${inputClass} resize-none`}
                    />
                    {errors.message ? (
                      <p
                        id="message-error"
                        className="mt-1 text-xs text-red-400"
                      >
                        {errors.message}
                      </p>
                    ) : null}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className={buttonClass("primary")}
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Send message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-10 flex items-center justify-center gap-3">
              {socialLinks.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800/60 bg-zinc-900/20 text-zinc-400 transition-all hover:border-zinc-700 hover:bg-zinc-800/40 hover:text-zinc-100"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </div>
  );
}
