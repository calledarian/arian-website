"use client";

import React, { useState } from "react";
import { Box, Typography, Chip } from "@mui/material";
import FadeIn from "../utils/fadeIn";
import Link from "next/link";
import { WORK_ITEMS, TAG_STYLES, type WorkItem } from "../data/work";

function WorkCard({ item, index }: { item: WorkItem; index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const tagStyle = TAG_STYLES[item.tagColor];

  return (
    <Box
      component={Link}
      href={item.href}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      sx={{
        display: "block",
        textDecoration: "none",
        color: "inherit",
        borderRight: { xs: "none", md: "1px solid var(--border-color)" },
        borderBottom: "1px solid var(--border-color)",
        p: { xs: 3, md: 5 },
        transition: "background 0.3s ease",
        position: "relative",
        overflow: "hidden",
        "&:hover": {
          background: "var(--grid-color)",
        },
      }}
    >
      <FadeIn delay={index * 100}>
        <Box
          sx={{
            width: "100%",
            aspectRatio: "16 / 10",
            overflow: "hidden",
            mb: 3,
            border: "1px solid var(--border-color)",
            position: "relative",
          }}
        >
          <Box
            component="img"
            src={item.thumbnail}
            alt={item.title}
            sx={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transition: "transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
              transform: isHovered ? "scale(1.05)" : "scale(1)",
            }}
          />
        </Box>

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            mb: 2,
          }}
        >
          <Typography
            variant="h6"
            sx={{ fontSize: "18px", fontWeight: 800, lineHeight: 1.3, maxWidth: "75%" }}
          >
            {item.title}
          </Typography>
          <Chip
            label={item.tag}
            size="small"
            sx={{
              height: 22,
              fontSize: "10px",
              fontWeight: 700,
              borderRadius: "4px",
              bgcolor: tagStyle.bg,
              color: tagStyle.color,
            }}
          />
        </Box>

        <Typography sx={{ fontSize: "14px", color: "var(--tech-color)", lineHeight: 1.7, mb: 2 }}>
          {item.description}
        </Typography>
        <Typography
          className="mono"
          sx={{ fontSize: "12px", fontWeight: 700, color: "var(--foreground)" }}
        >
          Read Case Study →
        </Typography>
      </FadeIn>
    </Box>
  );
}

export default function WorkGrid() {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
        borderLeft: { xs: "none", md: "1px solid var(--border-color)" },
        borderTop: "1px solid var(--border-color)",
      }}
    >
      {WORK_ITEMS.map((item, index) => (
        <WorkCard key={item.id} item={item} index={index} />
      ))}
    </Box>
  );
}
