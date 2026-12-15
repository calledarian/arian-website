"use client";

import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import FadeIn from "../utils/fadeIn";
import PageSection from "./ui/PageSection";
import type { CaseImage, CaseStudy } from "../data/caseStudies";
import type { ReactNode } from "react";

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
          className="mono"
          style={{
            fontSize: "0.9em",
            padding: "0 0.25rem",
            background: "rgba(20,20,20,0.06)",
            border: "1px solid var(--border)",
          }}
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
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
        gap: "var(--space-4)",
        marginTop: "var(--space-4)",
      }}
    >
      {images.map((img) => (
        <div
          key={img.src}
          style={{
            position: "relative",
            width: "100%",
            aspectRatio: "16/10",
            overflow: "hidden",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius-sm)",
          }}
        >
          <Image src={img.src} alt={img.alt} fill style={{ objectFit: "cover" }} />
        </div>
      ))}
    </div>
  );
}

const sectionStyle: React.CSSProperties = {
  padding: "var(--space-5)",
  marginBottom: "var(--space-4)",
  border: "1px solid var(--border)",
  borderRadius: "var(--radius-sm)",
  background: "transparent",
};

export default function CaseStudyView({ study }: { study: CaseStudy }) {
  return (
    <>
      <Script type="application/ld+json" id={`case-schema-${study.slug}`}>
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: study.title,
          description: study.description,
          author: { "@type": "Person", name: "Arian Khademolghorani" },
        })}
      </Script>

      <PageSection>
          <Link href="/blog" className="inline-link" style={{ display: "inline-block", marginBottom: "var(--space-5)" }}>
            ← Work
          </Link>

          <h1 className="section-heading">{study.title}</h1>

          <p style={{ color: "var(--ink-muted)", lineHeight: 1.7, marginBottom: study.heroImage ? "var(--space-5)" : "var(--space-6)" }}>
            {study.description}
          </p>

          {study.heroImage && (
            <div
              style={{
                position: "relative",
                width: "100%",
                aspectRatio: "16/9",
                marginBottom: "var(--space-6)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-sm)",
                overflow: "hidden",
              }}
            >
              <Image
                src={study.heroImage.src}
                alt={study.heroImage.alt}
                fill
                priority
                style={{ objectFit: "cover" }}
              />
            </div>
          )}

          {study.sections.map((section, i) => (
            <FadeIn key={section.id} delay={Math.min(i * 120, 360)}>
              <article style={sectionStyle}>
                <h2 style={{ fontSize: "1.125rem", marginBottom: "var(--space-3)" }}>
                  {section.title}
                </h2>

                {section.content && (
                  <p style={{ color: "var(--ink-muted)", marginBottom: "var(--space-3)", lineHeight: 1.7 }}>
                    {formatInline(section.content)}
                  </p>
                )}

                {section.codeSnippet && (
                  <pre
                    className="mono"
                    style={{
                      padding: "var(--space-4)",
                      marginBottom: "var(--space-3)",
                      overflow: "auto",
                      fontSize: "0.75rem",
                      lineHeight: 1.55,
                      background: "rgba(20,20,20,0.06)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    <code>{section.codeSnippet}</code>
                  </pre>
                )}

                {section.listItems && (
                  <ul style={{ margin: 0, paddingLeft: "1.25rem", color: "var(--ink-muted)" }}>
                    {section.listItems.map((item) => (
                      <li key={item} style={{ marginBottom: "var(--space-2)" }}>
                        {formatInline(item)}
                      </li>
                    ))}
                  </ul>
                )}

                {section.images && <SectionImageGrid images={section.images} />}
              </article>
            </FadeIn>
          ))}

          {study.wrapUp && (
            <FadeIn delay={400}>
              <article style={sectionStyle}>
                <h2 style={{ fontSize: "1.125rem", marginBottom: "var(--space-3)" }}>
                  {study.wrapUp.title}
                </h2>
                <p style={{ color: "var(--ink-muted)", lineHeight: 1.7, margin: 0 }}>
                  {study.wrapUp.content}
                </p>
              </article>
            </FadeIn>
          )}

          {study.footerNote && (
            <p
              style={{
                marginTop: "var(--space-4)",
                fontStyle: "italic",
                color: "var(--ink-muted)",
                fontSize: "0.875rem",
              }}
            >
              {study.footerNote}
            </p>
          )}
      </PageSection>
    </>
  );
}