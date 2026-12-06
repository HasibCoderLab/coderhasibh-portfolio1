import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { personal } from "@/lib/constants";
import {
  getAllBlogSlugs,
  getBlogPostBySlug,
  getBlogUrl,
} from "@/lib/blog";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return { title: "Post not found" };
  return {
    title: { absolute: `${post.title} | ${personal.name}` },
    description: post.excerpt,
    alternates: { canonical: getBlogUrl(post) },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  return (
    <div className="page-shell">
      <Container>
        <div className="mx-auto max-w-3xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-zinc-500 transition-colors hover:text-zinc-200"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to blog
          </Link>

          <Reveal>
            <header className="mt-8">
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

              <h1 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl md:text-5xl">
                {post.title}
              </h1>
              <p className="mt-4 text-pretty text-base leading-relaxed text-zinc-400 sm:text-lg">
                {post.excerpt}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-zinc-500">
                <span className="text-zinc-300">{personal.name}</span>
                <span aria-hidden="true">·</span>
                <span>{personal.role}</span>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-zinc-800/60 pt-5">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-zinc-800/50 px-2.5 py-1 text-xs text-zinc-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </header>
          </Reveal>

          <article className="mt-12 space-y-10">
            {post.sections.map((section, index) => (
              <Reveal key={section.heading ?? index} delay={0.03}>
                <section className="space-y-4">
                  {section.heading ? (
                    <h2 className="text-lg font-semibold tracking-tight text-zinc-100 sm:text-xl">
                      {section.heading}
                    </h2>
                  ) : null}

                  {section.paragraphs?.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-pretty text-[15px] leading-7 text-zinc-400"
                    >
                      {paragraph}
                    </p>
                  ))}

                  {section.bullets ? (
                    <ul className="space-y-2.5">
                      {section.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-3 text-[15px] leading-7 text-zinc-400"
                        >
                          <span className="mt-[11px] h-1 w-1 shrink-0 rounded-full bg-zinc-600" />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {section.code ? (
                    <pre className="overflow-x-auto rounded-xl border border-zinc-800/60 bg-zinc-900/60 p-4 text-[13px] leading-6 text-zinc-300">
                      <code className={`language-${section.code.language}`}>
                        {section.code.content}
                      </code>
                    </pre>
                  ) : null}
                </section>
              </Reveal>
            ))}
          </article>

          <div className="mt-14 border-t border-zinc-800/60 pt-6">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm text-zinc-500 transition-colors hover:text-zinc-200"
            >
              <ArrowLeft className="h-4 w-4" />
              More posts
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
