import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CopyButton } from "@/components/ui/copy-button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { codeToHtml } from "shiki";
import { cn } from "@/lib/utils";
import { getSnippetBySlug, getAllSnippetSlugs } from "@/lib/snippets-data";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllSnippetSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const snippet = getSnippetBySlug(slug);
  if (!snippet) {
    return { title: "Snippet not found" };
  }
  return {
    title: `${snippet.title} | Code Showcase`,
    description: snippet.description,
    alternates: { canonical: `/snippets/${snippet.slug}` },
    openGraph: {
      title: snippet.title,
      description: snippet.description,
    },
  };
}

export default async function SnippetDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const snippet = getSnippetBySlug(slug);
  if (!snippet) notFound();

  const highlightedCode = await codeToHtml(snippet.code, {
    lang: snippet.shikiLanguage || "javascript",
    theme: "github-dark",
  });

  return (
    <div className="page-shell">
      <Container>
        <div className="mx-auto max-w-4xl">
          <div className="flex items-center gap-3 mb-6">
            <span className="rounded-md border border-zinc-800/60 bg-zinc-900/40 px-2.5 py-1 text-xs font-medium text-zinc-400">
              {snippet.language}
            </span>
            <span className="hidden h-4 w-px bg-zinc-800 sm:block" />
            <span className="text-sm text-zinc-500">
              {snippet.title}
            </span>
          </div>

          <Reveal>
            <div className="mt-8">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-zinc-500">{snippet.language}</span>
                <CopyButton code={snippet.code} />
              </div>
              <pre className="rounded-md border-zinc-800/60 bg-zinc-900/20 p-4 overflow-x-auto">
                <code
                  className="text-sm font-mono whitespace-pre-wrap text-zinc-300"
                  dangerouslySetInnerHTML={{
                    __html: highlightedCode,
                  }}
                />
              </pre>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <h2 className="text-sm font-medium uppercase tracking-[0.18em] text-zinc-500 mb-3">Explanation</h2>
              <p className="text-sm text-zinc-400 leading-relaxed">
                {snippet.explanation}
              </p>
            </div>

            <div>
              <h2 className="text-sm font-medium uppercase tracking-[0.18em] text-zinc-500 mb-3">Tags</h2>
              <div className="flex flex-wrap gap-1.5">
                {snippet.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-zinc-800/50 px-2 py-1 text-xs text-zinc-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {snippet.githubSource && (
              <div>
                <h2 className="text-sm font-medium uppercase tracking-[0.18em] text-zinc-500 mb-3">Source Code</h2>
                <a
                  href={snippet.githubSource}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-violet-400 hover:text-violet-300 transition-colors underline"
                >
                  View on GitHub
                </a>
              </div>
            )}

            {!snippet.githubSource && (
              <div>
                <h2 className="text-sm font-medium uppercase tracking-[0.18em] text-zinc-500 mb-3">GitHub Source</h2>
                <p className="text-sm text-zinc-500">
                  No GitHub source link provided for this snippet.
                </p>
              </div>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
}