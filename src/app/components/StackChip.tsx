"use client";

import { Box, Typography } from "@mui/material";
import type { StackItem } from "../data/stack";

interface StackChipProps {
  item: StackItem;
  size?: "sm" | "md";
}

export default function StackChip({ item, size = "sm" }: StackChipProps) {
  const Icon = item.icon;
  const isMd = size === "md";

  return (
    <Box
      className="mono"
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: isMd ? 1.25 : 0.75,
        px: isMd ? 1.75 : 1.1,
        py: isMd ? 1 : 0.45,
        border: "1px solid var(--border-color)",
        background: "var(--background)",
        fontSize: isMd ? "0.85rem" : "0.72rem",
        fontWeight: 600,
        color: "var(--deep-blue)",
        letterSpacing: "0.01em",
        transition: "border-color 0.2s ease, background 0.2s ease, transform 0.2s ease",
        "&:hover": {
          borderColor: item.color ?? "var(--accent-orange)",
          background: "var(--grid-color)",
          transform: "translateY(-1px)",
          "& .stack-icon": {
            color: item.color ?? "var(--accent-orange)",
            opacity: 1,
          },
        },
      }}
    >
      <Box
        component="span"
        className="stack-icon"
        sx={{
          display: "inline-flex",
          color: item.color ?? "var(--tech-color)",
          opacity: 0.9,
          transition: "color 0.2s ease, opacity 0.2s ease",
          lineHeight: 0,
        }}
      >
        <Icon size={isMd ? 18 : 15} aria-hidden />
      </Box>
      {item.name}
    </Box>
  );
}
