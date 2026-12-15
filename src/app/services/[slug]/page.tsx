import Link from "next/link";
import { notFound } from "next/navigation";

import PageHeader from "@/components/layout/PageHeader";
import SiteContainer from "@/components/layout/SiteContainer";
import {
  getAllServiceSlugs,
  getServiceBySlug,
} from "@/data/service-pages";
import { pageMetadata } from "@/lib/seo";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Services" };

  return pageMetadata({
    title: service.title,
    description: service.description,
    path: `/services/${slug}`,
  });
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <>
      <PageHeader title={service.title} description={service.description} />

      <section className="pb-20 pt-6">
        <SiteContainer>
          <article className="max-w-3xl">
            <div className="space-y-4 whitespace-pre-line leading-relaxed text-muted-foreground">
              {service.body}
            </div>
            <p className="mt-8 text-sm">
              <Link href="/contact" className="inline-link-accent font-medium">
                Discuss this service
              </Link>
            </p>
          </article>
        </SiteContainer>
      </section>
    </>
  );
}