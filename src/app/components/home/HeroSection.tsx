import Image from "next/image";
import Link from "next/link";

import { hero } from "../../data/content";
import SiteContainer from "@/components/layout/SiteContainer";

export default function HeroSection() {
  return (
    <section className="border-b border-border pb-0 pt-10 md:pt-14">
      <SiteContainer>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.15fr_minmax(200px,320px)] lg:items-end lg:gap-12">
          <div className="max-w-xl pb-12 md:pb-16">
            <p className="text-sm text-muted-foreground">{hero.eyebrow}</p>
            <h1 className="mt-4 text-[clamp(1.75rem,4vw,2.5rem)] leading-snug">
              {hero.h1}
            </h1>
            <p className="mt-5 leading-relaxed text-muted-foreground">{hero.subline}</p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{hero.proof}</p>
            <div className="mt-8 flex flex-wrap items-baseline gap-x-3 gap-y-2 text-sm">
              <Link href={hero.ctaPrimaryHref} className="inline-link-accent font-medium">
                {hero.ctaPrimary}
              </Link>
              <span className="text-muted-foreground" aria-hidden>
                /
              </span>
              <Link href={hero.ctaSecondaryHref} className="inline-link">
                {hero.ctaSecondary}
              </Link>
            </div>
          </div>

          <figure className="mx-auto flex w-full max-w-[300px] flex-col items-center lg:mx-0 lg:max-w-none lg:items-end lg:justify-end">
            <Image
              src={hero.photo.src}
              alt={hero.photo.alt}
              width={320}
              height={480}
              className="block h-auto w-full max-w-[300px] object-contain object-bottom lg:max-h-[min(28rem,52vh)] lg:w-auto"
              priority
              sizes="(max-width: 1024px) 300px, 320px"
            />
          </figure>
        </div>
      </SiteContainer>
    </section>
  );
}