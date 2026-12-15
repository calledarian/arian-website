"use client";

import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { PARTNERS, TRUST_SUMMARY } from "../data/partners";

import "swiper/css";

function logoFilter(grayscale: 0 | 1, invertLogo: boolean) {
  const base = grayscale ? "grayscale(1)" : "grayscale(0)";
  return invertLogo ? `${base} invert(1)` : base;
}

export default function TrustLogoStrip() {
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    setReducedMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  const cellStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    height: 88,
    padding: "0 var(--space-4)",
    border: "1px solid var(--border)",
    background: "transparent",
    textDecoration: "none",
  };

  const logoNode = (partner: (typeof PARTNERS)[0]) => {
    const invertLogo = partner.invertLogo ?? false;
    if (partner.logo) {
      return (
        <img
          src={partner.logo}
          alt={partner.name}
          style={{
            maxHeight: 48,
            maxWidth: "100%",
            objectFit: "contain",
            filter: logoFilter(1, invertLogo),
            opacity: 0.85,
          }}
        />
      );
    }
    return (
      <span className="mono" style={{ fontSize: "0.8125rem", textAlign: "center" }}>
        {partner.name}
      </span>
    );
  };

  if (reducedMotion) {
    return (
      <div>
        <p
          className="mono"
          style={{
            fontSize: "0.75rem",
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            marginBottom: "var(--space-4)",
            color: "var(--ink-muted)",
          }}
        >
          Worked with
        </p>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "var(--space-3)",
          }}
        >
          {PARTNERS.map((partner) => {
            const inner = logoNode(partner);
            return partner.href ? (
              <a
                key={partner.id}
                href={partner.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={partner.name}
                style={{ ...cellStyle, flex: "1 1 140px", minWidth: 140 }}
              >
                {inner}
              </a>
            ) : (
              <div key={partner.id} style={{ ...cellStyle, flex: "1 1 140px", minWidth: 140 }}>
                {inner}
              </div>
            );
          })}
        </div>
        <p style={{ marginTop: "var(--space-4)", color: "var(--ink-muted)", fontSize: "0.9375rem" }}>
          {TRUST_SUMMARY}
        </p>
      </div>
    );
  }

  const slides = PARTNERS.length < 6 ? [...PARTNERS, ...PARTNERS] : PARTNERS;

  return (
    <div>
      <p
        className="mono"
        style={{
          fontSize: "0.75rem",
          textTransform: "uppercase",
          letterSpacing: "0.06em",
          marginBottom: "var(--space-4)",
          color: "var(--ink-muted)",
        }}
      >
        Worked with
      </p>
      <Swiper
        modules={[Autoplay]}
        loop
        grabCursor
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        spaceBetween={16}
        slidesPerView={2}
        breakpoints={{
          600: { slidesPerView: 3 },
          900: { slidesPerView: 4 },
        }}
      >
        {slides.map((partner, index) => (
          <SwiperSlide key={`${partner.id}-${index}`}>
            {partner.href ? (
              <a
                href={partner.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={partner.name}
                style={cellStyle}
              >
                {logoNode(partner)}
              </a>
            ) : (
              <div style={cellStyle}>{logoNode(partner)}</div>
            )}
          </SwiperSlide>
        ))}
      </Swiper>
      <p style={{ marginTop: "var(--space-4)", color: "var(--ink-muted)", fontSize: "0.9375rem" }}>
        {TRUST_SUMMARY}
      </p>
    </div>
  );
}