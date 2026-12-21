import type { MetadataRoute } from "next";
import { getAllBlogSlugs } from "@/lib/blog";
import { getAllProjectSlugs } from "@/lib/projects-data";
// import { getAllSnippetSlugs } from "@/lib/snippets-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://hasib.dev";
  const lastModified = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: base, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/about`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/experience`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/services`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/projects`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/tools`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/blog`, lastModified, changeFrequency: "weekly", priority: 0.5 },
    // { url: `${base}/snippets`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/contact`, lastModified, changeFrequency: "yearly", priority: 0.6 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = getAllProjectSlugs().map(
    (slug) => ({
      url: `${base}/projects/${slug}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    })
  );

  const blogRoutes: MetadataRoute.Sitemap = getAllBlogSlugs().map((slug) => ({
    url: `${base}/blog/${slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  // const snippetRoutes: MetadataRoute.Sitemap = getAllSnippetSlugs().map(
  //   (slug) => ({
  //     url: `${base}/snippets/${slug}`,
  //     lastModified,
  //     changeFrequency: "monthly",
  //     priority: 0.6,
  //   })
  // );

  return [...staticRoutes, ...projectRoutes, ...blogRoutes];
}
