import Link from "next/link";

import { pageIntros, services } from "@/app/data/content";
import PageHeader from "@/components/layout/PageHeader";
import SiteContainer from "@/components/layout/SiteContainer";
import { getServiceSlugForTitle } from "@/data/service-pages";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Services",
  description:
    "Software consultation, web, mobile, and automation for small businesses in Phnom Penh and Cambodia.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader title="Services" description={pageIntros.services} />

      <section className="pb-20 pt-4">
        <SiteContainer>
          <ol className="max-w-3xl list-none space-y-0 p-0">
            {services.map((item) => {
              const slug = getServiceSlugForTitle(item.title);
              return (
                <li
                  key={item.num}
                  className="border-t border-border py-6 first:border-t-0 first:pt-0"
                >
                  <span className="font-mono-label">{item.num}</span>
                  <h2 className="mt-2 text-base font-medium">
                    <Link href={`/services/${slug}`} className="inline-link">
                      {item.title}
                    </Link>
                  </h2>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{item.description}</p>
                </li>
              );
            })}
          </ol>
        </SiteContainer>
      </section>
    </>
  );
}