import Link from "next/link";

import { contact, faq, pageIntros } from "@/app/data/content";
import { displayText } from "@/app/utils/contentDisplay";
import PageHeader from "@/components/layout/PageHeader";
import SiteContainer from "@/components/layout/SiteContainer";
import { business } from "@/data/business";
import { pageMetadata } from "@/lib/seo";

const FAQ_FALLBACK: Record<string, string> = {
  "How much does a project cost?": "Quoted after a call — ranges in USD on request.",
  "How long does it take?": "Depends on scope; I will give a range in the proposal.",
};

export const metadata = pageMetadata({
  title: "Contact",
  description: contact.intro,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader title={contact.heading} description={pageIntros.contact} />

      <section className="pb-20 pt-14 md:pt-16">
        <SiteContainer>
          <div className="max-w-3xl">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Serving {business.serviceArea.headline}.
            </p>

            <ul className="m-0 mt-10 list-none space-y-4 p-0">
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-link text-base font-medium leading-snug"
                >
                  {contact.email}
                </a>
              </li>
              <li>
                <Link href={contact.telegram.href} className="inline-link text-sm leading-snug">
                  {contact.telegram.label}
                </Link>
              </li>
              <li>
                <Link href={contact.linkedin.href} className="inline-link text-sm leading-snug">
                  {contact.linkedin.label}
                </Link>
              </li>
            </ul>
          </div>

          <div className="mt-16 md:mt-20">
            <h2 className="text-lg font-medium tracking-tight">Questions</h2>
            <ul className="m-0 mt-8 list-none space-y-0 border-t border-border p-0">
              {faq.map((item) => (
                <li key={item.q} className="border-b border-border py-6 last:border-b-0">
                  <details className="group">
                    <summary className="cursor-pointer list-none text-base font-medium leading-snug [&::-webkit-details-marker]:hidden">
                      {item.q}
                    </summary>
                    <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                      {displayText(item.a, FAQ_FALLBACK[item.q] ?? item.a)}
                    </p>
                  </details>
                </li>
              ))}
            </ul>
          </div>
        </SiteContainer>
      </section>
    </>
  );
}