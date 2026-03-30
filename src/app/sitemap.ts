import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://yellowcardsecurity.com";
  const pages = [
    { path: "", priority: 1.0 },
    { path: "/services", priority: 0.9 },
    { path: "/assess", priority: 0.9 },
    { path: "/about", priority: 0.7 },
    { path: "/resources", priority: 0.8 },
    { path: "/contact", priority: 0.7 },
    { path: "/terms", priority: 0.3 },
    { path: "/privacy", priority: 0.3 },
  ];

  return pages.map(({ path, priority }) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority,
  }));
}
