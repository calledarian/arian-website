"use client";

import {
  Box,
  Container,
  Typography,
  Paper,
  List,
  ListItem,
} from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import FadeIn from "../utils/fadeIn";
import type { CaseImage, CaseStudy } from "../data/caseStudies";
import type { ReactNode } from "react";

/** Renders light markdown: **bold** and `code` only. */
function formatInline(text: string): ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <Box component="strong" key={i} sx={{ fontWeight: 700, color: "var(--foreground)" }}>
          {part.slice(2, -2)}
        </Box>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <Box
          component="code"
          key={i}
          className="mono"
          sx={{
            fontSize: "0.9em",
            px: 0.5,
            background: "var(--code-bg)",
            border: "1px solid var(--border-color)",
          }}
        >
          {part.slice(1, -1)}
        </Box>
      );
    }
    return part;
  });
}

function SectionImageGrid({ images }: { images: CaseImage[] }) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" },
        gap: 2.5,
        mt: 3,
      }}
    >
      {images.map((img) => (
        <Box
          key={img.src}
          sx={{
            position: "relative",
            width: "100%",
            aspectRatio: "16 / 10",
            overflow: "hidden",
            background: "var(--grid-color)",
            border: "1px solid var(--border-color)",
            transition: "border-color 0.2s ease",
            "&:hover": { borderColor: "var(--accent-orange)" },
          }}
        >
          <Image
            src={img.src}
            alt={img.alt}
            fill
            style={{ objectFit: "cover" }}
          />
        </Box>
      ))}
    </Box>
  );
}

export default function CaseStudyView({ study }: { study: CaseStudy }) {
  // #region agent log
  if (study.slug === "tour-system") {
    const sectionIds = study.sections.map((s) => s.id);
    const dupes = sectionIds.filter((id, i) => sectionIds.indexOf(id) !== i);
    fetch('http://127.0.0.1:7404/ingest/3cd3f7fa-fe49-40e3-bbbf-c195ab05acfc',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'824ad6'},body:JSON.stringify({sessionId:'824ad6',runId:'post-fix',hypothesisId:'A',location:'CaseStudyView.tsx',message:'tour-system section ids',data:{sectionIds,dupes,count:study.sections.length},timestamp:Date.now()})}).catch(()=>{});
  }
  if (study.slug === "expo-audio-waveform") {
    fetch('http://127.0.0.1:7404/ingest/3cd3f7fa-fe49-40e3-bbbf-c195ab05acfc',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'824ad6'},body:JSON.stringify({sessionId:'824ad6',runId:'post-fix',hypothesisId:'B',location:'CaseStudyView.tsx',message:'expo page extras',data:{hasHero:!!study.heroImage,heroSrc:study.heroImage?.src,hasWrapUp:!!study.wrapUp,codeSections:study.sections.filter(s=>!!s.codeSnippet).length,sectionCount:study.sections.length},timestamp:Date.now()})}).catch(()=>{});
  }
  // #endregion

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

      <Container maxWidth="md" sx={{ py: { xs: 4, md: 6 } }}>
        <Typography
          component={Link}
          href="/blog"
          className="mono"
          sx={{
            display: "inline-block",
            fontSize: "12px",
            fontWeight: 700,
            color: "var(--tech-color)",
            mb: 3,
            textDecoration: "none",
            "&:hover": { color: "var(--accent-orange)" },
          }}
        >
          ← Work
        </Typography>

        <Typography
          variant="h3"
          component="h1"
          gutterBottom
          sx={{
            fontSize: { xs: "2rem", sm: "2.75rem" },
            fontWeight: 800,
            letterSpacing: "-0.02em",
            color: "var(--foreground)",
          }}
        >
          {study.title}
        </Typography>

        <Typography
          sx={{
            fontSize: "15px",
            color: "var(--tech-color)",
            lineHeight: 1.7,
            mb: study.heroImage ? 3 : 4,
            maxWidth: 640,
          }}
        >
          {study.description}
        </Typography>

        {study.heroImage && (
          <Box
            sx={{
              position: "relative",
              width: "100%",
              aspectRatio: "16 / 9",
              mb: 4,
              overflow: "hidden",
              background: "var(--grid-color)",
              border: "1px solid var(--border-color)",
            }}
          >
            <Image
              src={study.heroImage.src}
              alt={study.heroImage.alt}
              fill
              priority
              style={{ objectFit: "cover" }}
            />
          </Box>
        )}

        {study.sections.map((section, i) => (
          <FadeIn key={section.id} delay={Math.min(i * 120, 360)}>
            <Paper
              elevation={0}
              sx={{
                py: 3,
                px: { xs: 2, sm: 4 },
                mb: 3,
                background: "var(--background)",
                color: "var(--foreground)",
                border: "1px solid var(--border-color)",
                borderRadius: 0,
              }}
            >
              <Typography
                variant="h5"
                sx={{ color: "var(--card-color)", mb: 1, fontWeight: 800 }}
              >
                {section.title}
              </Typography>

              {section.content && (
                <Typography sx={{ color: "var(--tech-color)", mb: 2, lineHeight: 1.7 }}>
                  {formatInline(section.content)}
                </Typography>
              )}

              {section.codeSnippet && (
                <Box
                  component="pre"
                  className="mono"
                  sx={{
                    p: 2,
                    mb: 2,
                    overflow: "auto",
                    fontSize: "12px",
                    lineHeight: 1.55,
                    background: "var(--code-bg)",
                    border: "1px solid var(--border-color)",
                    color: "var(--foreground)",
                  }}
                >
                  <code>{section.codeSnippet}</code>
                </Box>
              )}

              {section.listItems && (
                <List>
                  {section.listItems.map((item) => (
                    <ListItem
                      key={item}
                      sx={{
                        display: "list-item",
                        color: "var(--card-color)",
                        py: 0.5,
                        listStyleType: "disc",
                        ml: 2.5,
                      }}
                    >
                      {formatInline(item)}
                    </ListItem>
                  ))}
                </List>
              )}

              {section.images && <SectionImageGrid images={section.images} />}
            </Paper>
          </FadeIn>
        ))}

        {study.wrapUp && (
          <FadeIn delay={400}>
            <Paper
              elevation={0}
              sx={{
                py: 3,
                px: { xs: 2, sm: 4 },
                mb: 3,
                background: "var(--background)",
                color: "var(--foreground)",
                border: "1px solid var(--border-color)",
                borderRadius: 0,
              }}
            >
              <Typography
                variant="h5"
                sx={{ color: "var(--card-color)", mb: 1, fontWeight: 800 }}
              >
                {study.wrapUp.title}
              </Typography>
              <Typography sx={{ color: "var(--tech-color)", lineHeight: 1.7 }}>
                {study.wrapUp.content}
              </Typography>
            </Paper>
          </FadeIn>
        )}

        {study.footerNote && (
          <Typography
            sx={{
              mt: 2,
              fontStyle: "italic",
              color: "var(--tech-color)",
              fontSize: "14px",
            }}
          >
            {study.footerNote}
          </Typography>
        )}
      </Container>
    </>
  );
}
