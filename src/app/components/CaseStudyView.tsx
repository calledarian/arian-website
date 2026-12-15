"use client";

import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import type { ReactNode } from "react";

import type { CaseImage, CaseStudy } from "../data/caseStudies";
import SiteContainer from "@/components/layout/SiteContainer";

function formatInline(text: string): ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={i}
          className="rounded-sm border border-border bg-muted px-1 font-mono text-[0.9em]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

function SectionImageGrid({ images }: { images: CaseImage[] }) {
  return (
    <div className="mt-4 grid gap-4 sm:grid-cols-2">
      {images.map((img) => (
        <div
          key={img.src}
          className="relative aspect-[16/10] overflow-hidden border border-border"
        >
          <Image src={img.src} alt={img.alt} fill className="object-cover" />
        </div>
      ))}
    </div>
  );
}

type CaseStudyViewProps = {
  study: CaseStudy;
  listPath?: string;
  schemaPath?: string;
};

export default function CaseStudyView({
  study,
  listPath = "/work",
  schemaPath,
}: CaseStudyViewProps) {
  const jsonPath = schemaPath ?? `${listPath}/${study.slug}`;

  return (
    <>
      <Script type="application/ld+json" id={`case-schema-${study.slug}`}>
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: study.title,
          description: study.description,
          author: { "@type": "Person", name: "Arian Khademolghorani" },
          mainEntityOfPage: jsonPath.startsWith("http")
            ? jsonPath
            : `https://arian.cheddybytes.com${jsonPath}`,
        })}
      </Script>

      <article className="py-12 md:py-14">
        <SiteContainer>
          <Link
            href={listPath}
            className="mb-8 inline-block text-sm text-muted-foreground inline-link"
          >
            ← Work
          </Link>

          <h1 className="max-w-3xl text-2xl font-medium md:text-3xl">{study.title}</h1>
          <p className="mt-4 max-w-3xl text-muted-foreground">{study.description}</p>

          {study.heroImage && (
            <div className="relative mt-8 aspect-video max-w-3xl overflow-hidden border border-border">
              <Image
                src={study.heroImage.src}
                alt={study.heroImage.alt}
                fill
                priority
                className="object-cover"
              />
            </div>
          )}

          <div className="mt-10 max-w-3xl">
            {study.sections.map((section) => (
              <section
                key={section.id}
                className="border-t border-border py-8 first:border-t-0 first:pt-0"
              >
                <h2 className="text-lg font-medium">{section.title}</h2>
                <div className="mt-3 space-y-3 text-sm text-muted-foreground">
                  {section.content && (
                    <p className="leading-relaxed">{formatInline(section.content)}</p>
                  )}
                  {section.codeSnippet && (
                    <pre className="overflow-x-auto border border-border bg-muted p-4 font-mono text-xs">
                      <code>{section.codeSnippet}</code>
                    </pre>
                  )}
                  {section.listItems && (
                    <ul className="list-disc space-y-2 pl-5">
                      {section.listItems.map((item) => (
                        <li key={item}>{formatInline(item)}</li>
                      ))}
                    </ul>
                  )}
                  {section.images && <SectionImageGrid images={section.images} />}
                </div>
              </section>
            ))}

            {study.wrapUp && (
              <section className="border-t border-border py-8">
                <h2 className="text-lg font-medium">{study.wrapUp.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {study.wrapUp.content}
                </p>
              </section>
            )}

            {study.footerNote && (
              <p className="text-sm italic text-muted-foreground">{study.footerNote}</p>
            )}
          </div>
        </SiteContainer>
      </article>
    </>
  );
}