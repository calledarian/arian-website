"use client";

import { useState } from "react";
import { Box, Typography, Modal, Fade } from "@mui/material";
import Image from "next/image";
import FadeIn from "../utils/fadeIn";

interface ExperienceItem {
  title: string;
  org: string;
  desc: string;
  year: string;
}

interface CredentialItem {
  title: string;
  org: string;
  year: string;
  /** Certificate image to open as proof */
  proof?: { src: string; alt: string };
}

const EXPERIENCE: ExperienceItem[] = [
  {
    title: "Software Engineer",
    org: "CheddyBytes",
    year: "2026 — 2027",
    desc: "Ship production software across platforms — architecture, delivery, and systems that solve real operational problems.",
  },
  {
    title: "Cross-Platform Software Developer Intern",
    org: "Web Essentials Co., Ltd.",
    year: "2025 — 2026",
    desc: "Cross-platform apps and backends in a production team: client work, reviews, and delivery cadence.",
  },
  {
    title: "Developer Student",
    org: "Self-taught",
    year: "2024 — 2025",
    desc: "Full-stack apps with React, NestJS, and PostgreSQL — requirements through deployment.",
  },
];

const CREDENTIALS: CredentialItem[] = [
  {
    title: "CS50: Introduction to Computer Science",
    org: "Harvard",
    year: "2025",
    proof: { src: "/arian/cs50.png", alt: "CS50 Certificate" },
  },
  {
    title: "Postman API Fundamentals Student Expert",
    org: "Postman",
    year: "2025",
    proof: { src: "/arian/postman-api.png", alt: "Postman Certificate" },
  },
  {
    title: "AI Introduction",
    org: "TAFE",
    year: "2025",
    proof: { src: "/arian/tafe-ai.jpg", alt: "TAFE AI Certificate" },
  },
  {
    title: "JavaScript & the Web",
    org: "Khan Academy",
    year: "2024 — 2025",
  },
  {
    title: "CS50: Cybersecurity",
    org: "Harvard",
    year: "In progress",
  },
  {
    title: "AI — Applied",
    org: "TAFE",
    year: "In progress",
  },
];

function SectionLabel({ children }: { children: string }) {
  return (
    <Typography
      className="mono"
      sx={{
        fontSize: "11px",
        fontWeight: 700,
        color: "var(--accent-orange)",
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        mb: 2,
      }}
    >
      {"//"} {children}
    </Typography>
  );
}

function ProofLink({
  label,
  onOpen,
}: {
  label: string;
  onOpen: () => void;
}) {
  return (
    <Typography
      component="button"
      type="button"
      onClick={onOpen}
      className="mono"
      sx={{
        all: "unset",
        cursor: "pointer",
        fontSize: "12px",
        fontWeight: 700,
        color: "var(--deep-blue)",
        borderBottom: "1px solid var(--border-color)",
        pb: "1px",
        transition: "color 0.2s ease, border-color 0.2s ease",
        "&:hover": {
          color: "var(--accent-orange)",
          borderColor: "var(--accent-orange)",
        },
      }}
    >
      {label} →
    </Typography>
  );
}

export default function AboutContent() {
  const [proof, setProof] = useState<{ src: string; alt: string } | null>(null);

  return (
    <Box>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "240px 1fr" },
          gap: { xs: 4, md: 6 },
          alignItems: "center",
          mb: { xs: 6, md: 8 },
          pb: { xs: 5, md: 6 },
          borderBottom: "1px solid var(--border-color)",
        }}
      >
        <FadeIn>
          <Box
            sx={{
              position: "relative",
              width: "100%",
              maxWidth: { xs: 200, md: "none" },
              mx: { xs: "auto", md: 0 },
              aspectRatio: "4 / 5",
              border: "1px solid var(--border-color)",
              overflow: "hidden",
              background: "var(--grid-color)",
            }}
          >
            <Image
              src="/arian/arian-khademolghorani.webp"
              alt="Arian Khademolghorani"
              fill
              sizes="240px"
              priority
              style={{ objectFit: "cover", objectPosition: "center top" }}
            />
          </Box>
        </FadeIn>

        <FadeIn delay={80}>
          <Box sx={{ maxWidth: 560 }}>
            <Typography
              component="h1"
              sx={{
                fontSize: { xs: "1.85rem", md: "2.15rem" },
                fontWeight: 800,
                letterSpacing: "-0.03em",
                lineHeight: 1.1,
                color: "var(--foreground)",
                mb: 1,
              }}
            >
              Arian Khademolghorani
            </Typography>
            <Typography
              className="mono"
              sx={{
                fontSize: "12px",
                fontWeight: 700,
                color: "var(--accent-orange)",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                mb: 2.5,
              }}
            >
              Full-stack software engineer
            </Typography>
            <Typography
              sx={{
                fontSize: { xs: "15px", md: "16px" },
                lineHeight: 1.7,
                color: "var(--foreground)",
                fontWeight: 500,
                mb: 1.5,
              }}
            >
              I build web and mobile software — CMS tools, booking systems, automation, and apps.
            </Typography>
            <Typography sx={{ fontSize: "14px", lineHeight: 1.7, color: "var(--tech-color)" }}>
              I learned mostly on my own, then through CS50 and jobs at Web Essentials and
              CheddyBytes. I like taking a project from the messy first brief through the API, the
              UI, and getting it live. A lot of my recent work is Expo apps and NestJS or Laravel
              backends. Right now I&apos;m studying cybersecurity and applied AI.
            </Typography>
          </Box>
        </FadeIn>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1.2fr 1fr" },
          gap: { xs: 5, md: 0 },
          borderTop: "1px solid var(--border-color)",
        }}
      >
        <Box
          sx={{
            pr: { md: 5 },
            borderRight: { md: "1px solid var(--border-color)" },
            pt: { xs: 4, md: 5 },
          }}
        >
          <SectionLabel>Experience</SectionLabel>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 3.5 }}>
            {EXPERIENCE.map((item) => (
              <Box key={item.title}>
                <Typography
                  className="mono"
                  sx={{ fontSize: "11px", color: "var(--tech-color)", fontWeight: 600, mb: 0.75 }}
                >
                  {item.year}
                </Typography>
                <Typography
                  sx={{ fontSize: "16px", fontWeight: 800, mb: 0.35, letterSpacing: "-0.01em" }}
                >
                  {item.title}
                </Typography>
                <Typography
                  sx={{ fontSize: "13px", fontWeight: 600, color: "var(--tech-color)", mb: 0.75 }}
                >
                  {item.org}
                </Typography>
                <Typography sx={{ fontSize: "14px", color: "var(--tech-color)", lineHeight: 1.65 }}>
                  {item.desc}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>

        <Box sx={{ pl: { md: 5 }, pt: { xs: 0, md: 5 } }}>
          <SectionLabel>Education & credentials</SectionLabel>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
            {CREDENTIALS.map((item) => (
              <Box
                key={`${item.title}-${item.org}`}
                sx={{
                  pb: 2.25,
                  borderBottom: "1px solid var(--border-color)",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                    gap: 2,
                    mb: item.proof ? 1 : 0,
                  }}
                >
                  <Box sx={{ minWidth: 0 }}>
                    <Typography
                      sx={{
                        fontSize: "14px",
                        fontWeight: 700,
                        letterSpacing: "-0.01em",
                        lineHeight: 1.35,
                      }}
                    >
                      {item.title}
                    </Typography>
                    <Typography sx={{ fontSize: "12px", color: "var(--tech-color)", mt: 0.35 }}>
                      {item.org}
                    </Typography>
                  </Box>
                  <Typography
                    className="mono"
                    sx={{
                      fontSize: "11px",
                      color: "var(--tech-color)",
                      fontWeight: 600,
                      whiteSpace: "nowrap",
                      flexShrink: 0,
                    }}
                  >
                    {item.year}
                  </Typography>
                </Box>
                {item.proof && (
                  <ProofLink
                    label="View certificate"
                    onOpen={() => setProof(item.proof!)}
                  />
                )}
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      <Modal open={Boolean(proof)} onClose={() => setProof(null)} closeAfterTransition>
        <Fade in={Boolean(proof)} timeout={300}>
          <Box
            onClick={() => setProof(null)}
            sx={{
              position: "fixed",
              inset: 0,
              bgcolor: "rgba(0,0,0,0.9)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              cursor: "zoom-out",
              p: 2,
              gap: 2,
            }}
          >
            {proof && (
              <>
                <Typography
                  className="mono"
                  sx={{ color: "rgba(255,255,255,0.7)", fontSize: "12px" }}
                >
                  {proof.alt} — click anywhere to close
                </Typography>
                <Box
                  sx={{
                    position: "relative",
                    width: "100%",
                    maxWidth: 1000,
                    aspectRatio: "16 / 10",
                  }}
                >
                  <Image
                    src={proof.src}
                    alt={proof.alt}
                    fill
                    style={{ objectFit: "contain" }}
                  />
                </Box>
              </>
            )}
          </Box>
        </Fade>
      </Modal>
    </Box>
  );
}
