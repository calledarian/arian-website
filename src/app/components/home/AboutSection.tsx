"use client";

import Image from "next/image";
import { useState } from "react";

import { about, pageIntros } from "../../data/content";
import SiteContainer from "@/components/layout/SiteContainer";
import SectionShell from "@/components/ui/SectionShell";

export default function AboutSection({ showPageHeading }: { showPageHeading?: boolean }) {
  const [proof, setProof] = useState<{ src: string; alt: string } | null>(null);

  if (!showPageHeading) {
    return null;
  }

  return (
    <>
      <section className="border-b border-border pb-0 pt-10 md:pt-14">
        <SiteContainer>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(200px,320px)_1.15fr] lg:items-end lg:gap-12">
            <figure className="order-2 mx-auto flex w-full max-w-[300px] flex-col items-center lg:order-1 lg:mx-0 lg:max-w-none lg:items-start lg:justify-end">
              <Image
                src={about.photo.src}
                alt={about.photo.alt}
                width={320}
                height={480}
                className="block h-auto w-full max-w-[300px] object-contain object-bottom lg:max-h-[min(28rem,52vh)] lg:w-auto"
                priority
                sizes="(max-width: 1024px) 300px, 320px"
              />
            </figure>

            <div className="order-1 pb-12 md:pb-16 lg:order-2">
              <h1 className="text-[clamp(1.75rem,3vw,2.25rem)] font-medium tracking-tight text-foreground">
                About
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
                {pageIntros.about}
              </p>
              <div className="mt-8 max-w-2xl">
                {about.paragraphs.map((p) => (
                  <p
                    key={p.slice(0, 40)}
                    className="mb-4 leading-relaxed text-muted-foreground last:mb-0"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </SiteContainer>
      </section>

      <SectionShell title="Experience">
        <ul className="list-none space-y-0 p-0">
          {about.experience.map((item) => (
            <li
              key={`${item.org}-${item.title}`}
              className="border-t border-border py-5 first:border-t-0 first:pt-0"
            >
              <div className="flex flex-wrap justify-between gap-2 text-sm">
                <p className="font-medium">
                  {item.title}
                  <span className="font-normal text-muted-foreground"> at {item.org}</span>
                </p>
                <span className="text-xs text-muted-foreground">{item.year}</span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
            </li>
          ))}
        </ul>
      </SectionShell>

      <SectionShell title="Stack">
        <dl className="space-y-0">
          {about.stackGroups.map((g) => (
            <div
              key={g.title}
              className="grid gap-2 border-t border-border py-4 first:border-t-0 first:pt-0 sm:grid-cols-[10rem_1fr] sm:gap-6"
            >
              <dt className="text-sm font-medium text-muted-foreground">{g.title}</dt>
              <dd className="text-sm">{g.items}</dd>
            </div>
          ))}
        </dl>
      </SectionShell>

      <SectionShell title="Credentials" className="pb-20">
        <ul className="list-none space-y-0 p-0">
          {about.credentials.map((item) => (
            <li
              key={item.title}
              className="flex flex-wrap items-center justify-between gap-3 border-t border-border py-4 first:border-t-0 first:pt-0"
            >
              <div>
                <p className="text-sm font-medium">{item.title}</p>
                <p className="text-sm text-muted-foreground">{item.org}</p>
              </div>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                {item.year}
                {item.proof && (
                  <button
                    type="button"
                    className="inline-link"
                    onClick={() => setProof(item.proof!)}
                  >
                    View
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      </SectionShell>

      {proof && <ProofOverlay proof={proof} onClose={() => setProof(null)} />}
    </>
  );
}

function ProofOverlay({
  proof,
  onClose,
}: {
  proof: { src: string; alt: string };
  onClose: () => void;
}) {
  return (
    <div
      role="dialog"
      aria-modal
      aria-label={proof.alt}
      onClick={onClose}
      onKeyDown={(e) => e.key === "Escape" && onClose()}
      className="fixed inset-0 z-[100] flex cursor-zoom-out flex-col items-center justify-center bg-black/90 p-6"
    >
      <p className="mb-4 text-xs text-white/70">{proof.alt} — click to close</p>
      <div className="relative aspect-[16/10] w-full max-w-4xl">
        <Image src={proof.src} alt={proof.alt} fill className="object-contain" />
      </div>
    </div>
  );
}