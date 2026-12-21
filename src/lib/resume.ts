import { existsSync } from "node:fs";
import path from "node:path";

/**
 * Build-time check for the resume PDF.
 * Drop the file at `public/resume.pdf` and rebuild (or restart the dev server)
 * to enable every Resume CTA without touching code.
 */
export function hasResumePdf(): boolean {
  return existsSync(path.join(process.cwd(), "public", "resume.pdf"));
}
