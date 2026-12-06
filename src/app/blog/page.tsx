import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import { blogPosts, getBlogUrl } from "@/lib/blog";

export default function BlogPage() {
  const posts = blogPosts;

  return (
    <div className="page-shell">
      <Container>
        <div className="mx-auto max-w-3xl">
          <PageHeader
            eyebrow="Writing"
            title="Blog"
            description="Notes on development, architecture, and the tools I use to build for the web."
          />

          <div className="mt-12 space-y-4">
            {posts.map((post, index) => (
              <Reveal key={post.slug} delay={index * 0.05}>
                <Link
                  href={getBlogUrl(post)}
                  className="group block rounded-2xl border border-zinc-800/60 bg-zinc-900/20 p-6 transition-colors hover:border-zinc-700/70 hover:bg-zinc-900/40"
                >
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-500">
                    <span className="rounded-md border border-zinc-800/60 bg-zinc-900/60 px-2 py-0.5 text-[11px] font-medium text-zinc-400">
                      {post.category}
                    </span>
                    <span>{post.date}</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {post.readTime}
                    </span>
                  </div>
                  <h2 className="mt-3 flex items-start justify-between gap-4 text-lg font-medium text-zinc-100">
                    <span className="text-balance transition-colors group-hover:text-white">
                      {post.title}
                    </span>
                    <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-zinc-600 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-300" />
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {post.excerpt}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
