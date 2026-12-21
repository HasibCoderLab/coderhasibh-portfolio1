import Link from "next/link";
import { Github, Linkedin, Mail, Youtube } from "lucide-react";
import { Container } from "@/components/ui/container";
import { personal, youtube } from "@/lib/constants";

export function SiteFooter() {
  return (
    <footer className="border-t border-zinc-800/50">
      <Container className="flex flex-col items-start justify-between gap-4 py-8 sm:flex-row sm:items-center">
        <p className="text-sm text-zinc-500">
          &copy; {new Date().getFullYear()} {personal.name}
        </p>
        <div className="flex items-center gap-5 text-sm text-zinc-500">
          <a
            href={personal.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-200"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>
          <a
            href={personal.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-200"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
            LinkedIn
          </a>
          {youtube.url ? (
            <a
              href={youtube.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${youtube.name} on YouTube`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-200"
            >
              <Youtube className="h-4 w-4" aria-hidden="true" />
              {youtube.name}
            </a>
          ) : null}
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-200"
          >
            <Mail className="h-4 w-4" />
            Contact
          </Link>
        </div>
      </Container>
    </footer>
  );
}
