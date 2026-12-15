import fs from "node:fs";
import path from "node:path";

import matter from "gray-matter";

const articlesDir = path.join(process.cwd(), "src/content/articles");

export type Article = {
  slug: string;
  title: string;
  description: string;
  datePublished: string;
  body: string;
};

export function getAllArticles(): Article[] {
  if (!fs.existsSync(articlesDir)) return [];
  return fs
    .readdirSync(articlesDir)
    .filter((f) => f.endsWith(".md"))
    .map((filename) => {
      const slug = filename.replace(/\.md$/, "");
      return getArticle(slug)!;
    })
    .filter(Boolean)
    .sort((a, b) => b.datePublished.localeCompare(a.datePublished));
}

export function getArticle(slug: string): Article | undefined {
  const filePath = path.join(articlesDir, `${slug}.md`);
  if (!fs.existsSync(filePath)) return undefined;
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  return {
    slug,
    title: String(data.title ?? slug),
    description: String(data.description ?? ""),
    datePublished: String(data.datePublished ?? ""),
    body: content.trim(),
  };
}

export function getAllArticleSlugs(): string[] {
  return getAllArticles().map((a) => a.slug);
}