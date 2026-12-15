import { notFound } from "next/navigation";
import Script from "next/script";

import ArticleBody from "@/components/ArticleBody";
import Section from "@/components/layout/Section";
import PageHeader from "@/components/layout/PageHeader";
import { getAllArticleSlugs, getArticle } from "@/lib/articles";
import { articleSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllArticleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Articles" };

  return pageMetadata({
    title: article.title,
    description: article.description,
    path: `/articles/${slug}`,
    ogType: "article",
  });
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const schema = articleSchema({
    title: article.title,
    description: article.description,
    path: `/articles/${slug}`,
    datePublished: article.datePublished,
  });

  return (
    <Section>
      <Script type="application/ld+json" id="article-jsonld">
        {JSON.stringify(schema)}
      </Script>
      <PageHeader title={article.title} description={article.datePublished} />
      <article className="max-w-2xl">
        <ArticleBody markdown={article.body} />
      </article>
    </Section>
  );
}