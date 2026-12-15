import type { MetadataRoute } from "next";

import { getAllCaseStudySlugs } from "@/app/data/caseStudies";
import { site } from "@/app/data/content";
import { getAllArticleSlugs } from "@/lib/articles";
import { getAllServiceSlugs } from "@/data/service-pages";

const base = site.url;

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/blog",
    "/work",
    "/services",
    "/contact",
    "/privacy",
    "/articles",
  ];

  const now = new Date();

  const entries: MetadataRoute.Sitemap = staticRoutes.map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));

  for (const slug of getAllCaseStudySlugs()) {
    entries.push(
      {
        url: `${base}/blog/${slug}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.8,
      },
      {
        url: `${base}/work/${slug}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.8,
      }
    );
  }

  for (const slug of getAllServiceSlugs()) {
    entries.push({
      url: `${base}/services/${slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  for (const slug of getAllArticleSlugs()) {
    entries.push({
      url: `${base}/articles/${slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    });
  }

  return entries;
}