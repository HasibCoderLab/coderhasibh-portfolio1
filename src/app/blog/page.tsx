import { FileText } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import { blogPosts } from "@/lib/blog";

export default function BlogPage() {
  return (
    <div className="page-shell">
      <Container>
        <div className="mx-auto max-w-3xl">
          <PageHeader
            eyebrow="Writing"
            title="Blog"
            description="Notes on development, architecture, and the tools I use to build for the web."
          />

          {blogPosts.length === 0 ? (
            <Reveal delay={0.05}>
              <div className="mt-12 flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-800/70 bg-zinc-900/10 px-6 py-16 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900">
                  <FileText className="h-5 w-5 text-zinc-500" />
                </div>
                <h2 className="mt-5 text-lg font-medium text-zinc-200">
                  Articles are on the way
                </h2>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-zinc-500">
                  I&apos;m preparing in-depth write-ups on the systems and
                  decisions behind my work. Check back soon.
                </p>
              </div>
            </Reveal>
          ) : (
            <div className="mt-12 space-y-4">
              {blogPosts.map((post) => (
                <article
                  key={post.slug}
                  className="rounded-2xl border border-zinc-800/60 bg-zinc-900/20 p-6"
                >
                  <p className="text-xs text-zinc-500">{post.date}</p>
                  <h2 className="mt-2 text-lg font-medium text-zinc-100">
                    {post.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {post.excerpt}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </Container>
    </div>
  );
}
