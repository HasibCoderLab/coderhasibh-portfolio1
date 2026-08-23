"use client";

import { motion } from "motion/react";
import { CalendarDays, Clock, ArrowRight } from "lucide-react";
import Link from "next/link";

const blogPosts = [
  {
    title: "Building Scalable Web Applications with MERN Stack",
    excerpt:
      "A comprehensive guide to architecting and deploying production-ready MERN applications with best practices.",
    date: "2024-12-15",
    readTime: "8 min read",
    category: "Development",
    slug: "building-scalable-mern-apps",
  },
  {
    title: "Understanding React Server Components in Next.js",
    excerpt:
      "Deep dive into RSC, how they differ from client components, and when to use each for optimal performance.",
    date: "2024-11-28",
    readTime: "6 min read",
    category: "React",
    slug: "understanding-react-server-components",
  },
  {
    title: "AI Integration Patterns for Modern Web Apps",
    excerpt:
      "Exploring practical patterns for integrating AI APIs and LLMs into full-stack web applications.",
    date: "2024-10-10",
    readTime: "10 min read",
    category: "AI",
    slug: "ai-integration-patterns",
  },
];

export default function BlogPage() {
  return (
    <div className="px-6 pt-24 pb-20 md:px-12 md:pt-28">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/50 px-4 py-1.5 text-sm text-zinc-400 mb-6">
            Technical Writing
          </span>
          <h1 className="text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl md:text-6xl">
            Blog
          </h1>
          <p className="mt-4 text-lg text-zinc-400">
            Thoughts on development, architecture, and technology
          </p>
        </motion.div>

        <div className="mt-12 space-y-6">
          {blogPosts.map((post, i) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link
                href={`/blog/${post.slug}`}
                className="group block rounded-2xl border border-zinc-800/50 bg-zinc-900/30 p-6 transition-all duration-300 hover:border-zinc-700/50 hover:bg-zinc-800/30"
              >
                <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500 mb-3">
                  <span className="rounded-md bg-violet-500/10 px-2.5 py-1 text-xs font-medium text-violet-400">
                    {post.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <CalendarDays className="h-3 w-3" />
                    {post.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {post.readTime}
                  </span>
                </div>
                <h2 className="text-lg font-semibold text-zinc-100 group-hover:text-zinc-50 transition-colors">
                  {post.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-500 line-clamp-2">
                  {post.excerpt}
                </p>
                <div className="mt-4 flex items-center gap-1 text-sm text-zinc-400 group-hover:text-zinc-200 transition-colors">
                  Read more
                  <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center text-sm text-zinc-500"
        >
          More articles coming soon. Stay tuned.
        </motion.p>
      </div>
    </div>
  );
}
