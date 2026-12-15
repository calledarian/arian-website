import Image from "next/image";
import PageSection from "../ui/PageSection";
import { ButtonLink } from "../ui/Button";
import { hero } from "../../data/content";

export default function HeroSection() {
  return (
    <PageSection variant="hero" ariaLabelledby="hero-heading">
      <div className="hero-grid">
        <div>
          <p className="eyebrow">Phnom Penh · Full-stack engineer</p>
          <h1 id="hero-heading" className="hero-title">
            {hero.h1}
          </h1>
          <p className="lede">{hero.subline}</p>
          <div className="cta-row">
            <ButtonLink href={hero.ctaPrimaryHref} variant="primary">
              {hero.ctaPrimary}
            </ButtonLink>
            <ButtonLink href={hero.ctaSecondaryHref} variant="ghost">
              {hero.ctaSecondary}
            </ButtonLink>
          </div>
          <p style={{ fontSize: "0.875rem", color: "var(--ink-muted)", margin: 0 }}>
            {hero.proof}
          </p>
        </div>
        <div className="hero-portrait-wrap">
          <Image
            src={hero.photo.src}
            alt={hero.photo.alt}
            width={600}
            height={800}
            className="portrait-frame"
            priority
            sizes="(max-width: 880px) 90vw, 300px"
          />
        </div>
      </div>
    </PageSection>
  );
}