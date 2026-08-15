"use client";

import { IconButton } from "@mui/material";
import { DarkModeOutlined, LightModeOutlined } from "@mui/icons-material";
import { useThemeMode } from "./ThemeModeProvider";

export default function ThemeToggle() {
  const { mode, toggle } = useThemeMode();
  const isDark = mode === "dark";

  return (
    <IconButton
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      sx={{
        color: "var(--foreground)",
        border: "1px solid var(--border-color)",
        borderRadius: 0,
        p: 0.85,
        "&:hover": {
          borderColor: "var(--accent-orange)",
          color: "var(--accent-orange)",
          background: "transparent",
        },
      }}
    >
      {isDark ? <LightModeOutlined fontSize="small" /> : <DarkModeOutlined fontSize="small" />}
    </IconButton>
  );
}
