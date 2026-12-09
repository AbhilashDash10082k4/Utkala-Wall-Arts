import type { MetadataRoute } from "next";
import { SITE_URL, articles, collections, projects, services } from "@/lib/site-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    { path: "", priority: 1 },
    { path: "/interior-design-bhubaneswar", priority: 0.95 },
    { path: "/services", priority: 0.9 },
    { path: "/projects", priority: 0.85 },
    { path: "/collections", priority: 0.85 },
    { path: "/products", priority: 0.8 },
    { path: "/about", priority: 0.75 },
    { path: "/process", priority: 0.75 },
    { path: "/journal", priority: 0.8 },
    { path: "/faq", priority: 0.75 },
    { path: "/contact", priority: 0.8 },
    { path: "/request-consultation", priority: 0.9 },
  ];

  const dynamicPaths = [
    ...services.map((s) => ({ path: `/services/${s.slug}`, priority: 0.85 })),
    ...projects.map((p) => ({ path: `/projects/${p.slug}`, priority: 0.75 })),
    ...collections.map((c) => ({ path: `/collections/${c.slug}`, priority: 0.75 })),
    ...articles.map((a) => ({ path: `/journal/${a.slug}`, priority: 0.7 })),
  ];

  const now = new Date();
  return [...staticPaths, ...dynamicPaths].map(({ path, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority,
  }));
}
