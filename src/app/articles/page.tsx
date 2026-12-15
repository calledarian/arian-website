import Link from "next/link";

import { pageIntros, site } from "@/app/data/content";
import PageHeader from "@/components/layout/PageHeader";
import SiteContainer from "@/components/layout/SiteContainer";
import { getAllArticles } from "@/lib/articles";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Articles",
  description: `Notes on building software for small businesses — ${site.name}.`,
  path: "/articles",
});

export default function ArticlesIndexPage() {
  const articles = getAllArticles();

  return (
    <>
      <PageHeader title="Articles" description={pageIntros.articles} />
      <section className="pb-20 pt-10">
        <SiteContainer>
          <ul className="max-w-2xl list-none space-y-0 p-0">
            {articles.map((article) => (
              <li key={article.slug} className="border-t border-border py-5 first:border-t-0 first:pt-0">
                <Link href={`/articles/${article.slug}`} className="inline-link font-medium">
                  {article.title}
                </Link>
                <p className="mt-2 text-sm text-muted-foreground">{article.description}</p>
              </li>
            ))}
          </ul>
        </SiteContainer>
      </section>
    </>
  );
}