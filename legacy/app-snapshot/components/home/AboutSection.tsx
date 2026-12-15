"use client";

import { useState } from "react";
import Image from "next/image";
import PageSection from "../ui/PageSection";
import { about } from "../../data/content";

export default function AboutSection({ showPageHeading }: { showPageHeading?: boolean }) {
  const [proof, setProof] = useState<{ src: string; alt: string } | null>(null);

  return (
    <>
      <PageSection id="about" ariaLabelledby="about-heading">
        {showPageHeading ? (
          <h1 id="about-heading" className="section-heading">
            About
          </h1>
        ) : (
          <h2 id="about-heading" className="section-heading">
            About
          </h2>
        )}
        <div className="about-grid">
          <Image
            src={about.photo.src}
            alt={about.photo.alt}
            width={600}
            height={800}
            className="portrait-frame"
            priority
          />
          <div>
            {about.paragraphs.map((p) => (
              <p
                key={p.slice(0, 40)}
                style={{ margin: "0 0 var(--space-4)", color: "var(--ink-muted)" }}
              >
                {p}
              </p>
            ))}
            <p style={{ fontWeight: 500, marginTop: "var(--space-5)" }}>{about.agencyLine}</p>
          </div>
        </div>

        <div
          style={{
            marginTop: "var(--space-8)",
            paddingTop: "var(--space-7)",
            borderTop: "1px solid var(--border)",
          }}
        >
          <h3 style={{ fontSize: "1.0625rem", fontWeight: 500, marginBottom: "var(--space-5)" }}>
            Experience
          </h3>
          <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {about.experience.map((item) => (
              <li
                key={`${item.org}-${item.title}`}
                style={{
                  padding: "var(--space-3) 0",
                  borderTop: "1px solid var(--border)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "space-between",
                    gap: "var(--space-2)",
                    marginBottom: "var(--space-2)",
                  }}
                >
                  <span>
                    <strong>{item.title}</strong>
                    <span style={{ color: "var(--ink-muted)" }}> · {item.org}</span>
                  </span>
                  <span className="mono" style={{ fontSize: "0.8125rem", color: "var(--ink-muted)" }}>
                    {item.year}
                  </span>
                </div>
                <p style={{ margin: 0, fontSize: "0.9375rem", color: "var(--ink-muted)" }}>
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div
          style={{
            marginTop: "var(--space-8)",
            paddingTop: "var(--space-7)",
            borderTop: "1px solid var(--border)",
          }}
        >
          <h3 style={{ fontSize: "1.0625rem", fontWeight: 500, marginBottom: "var(--space-5)" }}>
            Stack
          </h3>
          <dl
            style={{
              display: "grid",
              gap: "var(--space-3)",
              margin: 0,
              gridTemplateColumns: "1fr",
            }}
            className="stack-dl"
          >
            <style>{`
              @media (min-width: 600px) {
                .stack-dl { grid-template-columns: 1fr 1fr; }
              }
            `}</style>
            {about.stackGroups.map((g) => (
              <div key={g.title}>
                <dt
                  className="mono"
                  style={{ fontSize: "0.75rem", color: "var(--ink-muted)", marginBottom: 4 }}
                >
                  {g.title}
                </dt>
                <dd style={{ margin: 0 }}>{g.items}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div
          style={{
            marginTop: "var(--space-8)",
            paddingTop: "var(--space-7)",
            borderTop: "1px solid var(--border)",
          }}
        >
          <h3 style={{ fontSize: "1.0625rem", fontWeight: 500, marginBottom: "var(--space-5)" }}>
            Credentials
          </h3>
          <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {about.credentials.map((item) => (
              <li
                key={item.title}
                style={{
                  padding: "var(--space-3) 0",
                  borderTop: "1px solid var(--border)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "space-between",
                    gap: "var(--space-2)",
                  }}
                >
                  <div>
                    <strong>{item.title}</strong>
                    <span style={{ color: "var(--ink-muted)" }}> — {item.org}</span>
                  </div>
                  <span className="mono" style={{ fontSize: "0.8125rem", color: "var(--ink-muted)" }}>
                    {item.year}
                  </span>
                </div>
                {item.proof && (
                  <button
                    type="button"
                    className="inline-link"
                    onClick={() => setProof(item.proof!)}
                    style={{ marginTop: "var(--space-2)" }}
                  >
                    View certificate
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>
      </PageSection>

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
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.92)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "var(--space-5)",
        zIndex: 9999,
        cursor: "zoom-out",
      }}
    >
      <p
        className="mono"
        style={{
          color: "rgba(255,255,255,0.7)",
          fontSize: "0.75rem",
          marginBottom: "var(--space-4)",
        }}
      >
        {proof.alt} — click anywhere to close
      </p>
      <div style={{ position: "relative", width: "100%", maxWidth: 1000, aspectRatio: "16/10" }}>
        <Image src={proof.src} alt={proof.alt} fill style={{ objectFit: "contain" }} />
      </div>
    </div>
  );
}