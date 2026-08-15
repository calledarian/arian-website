"use client";

import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Container,
  Fade,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { styled, keyframes } from "@mui/material/styles";
import { CORE_STACK_GROUPS, SKILL_DOMAINS } from "../data/stack";
import StackChip from "./StackChip";

const blink = keyframes`
  0%, 50% { opacity: 0; }
  51%, 100% { opacity: 1; }
`;

const TypewriterBox = styled(Box)({
  display: "inline-block",
  position: "relative",
  minHeight: "1.2em",

  "& .cursor": {
    display: "inline-block",
    width: "2px",
    height: "1em",
    backgroundColor: "var(--foreground)",
    marginLeft: "3px",
    animation: `${blink} 1s infinite`,
    verticalAlign: "middle",
  },
});

export default function Header() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const skills = SKILL_DOMAINS.map((s) => s.name);

  const [currentSkillIndex, setCurrentSkillIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [showGreeting, setShowGreeting] = useState(false);

  useEffect(() => {
    const greetingTimer = setTimeout(() => setShowGreeting(true), 100);
    return () => clearTimeout(greetingTimer);
  }, []);

  useEffect(() => {
    const currentSkill = skills[currentSkillIndex];
    let timeout: NodeJS.Timeout;

    if (!isDeleting) {
      if (displayText.length < currentSkill.length) {
        timeout = setTimeout(() => {
          setDisplayText(currentSkill.slice(0, displayText.length + 1));
        }, 50);
      } else {
        timeout = setTimeout(() => setIsDeleting(true), 2000);
      }
    } else {
      if (displayText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1));
        }, 30);
      } else {
        setIsDeleting(false);
        setCurrentSkillIndex((prev) => (prev + 1) % skills.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentSkillIndex, skills]);

  const activeDomain = SKILL_DOMAINS[currentSkillIndex];

  return (
    <Box
      sx={{
        minHeight: "60vh",
        display: "flex",
        alignItems: "center",
        background: "transparent",
      }}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 3, md: 4 }, py: { xs: 6, md: 8 } }}>
        <Fade in={showGreeting} timeout={1000}>
          <Box sx={{ maxWidth: 960 }}>
            <Typography
              variant={isMobile ? "h5" : "h3"}
              sx={{
                color: "var(--foreground)",
                fontWeight: 500,
                mb: 3,
                lineHeight: 1.25,
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: 1.5,
              }}
            >
              <span>I build</span>
              <TypewriterBox sx={{ color: activeDomain.color }}>
                <span style={{ fontWeight: 700 }}>{displayText}</span>
                <span className="cursor" />
              </TypewriterBox>
            </Typography>

            <Typography
              variant={isMobile ? "body1" : "h6"}
              sx={{
                color: "var(--tech-color)",
                fontWeight: 400,
                maxWidth: 680,
                lineHeight: 1.7,
                mb: 4,
              }}
            >
              Software engineer focused on backend systems, distributed architecture, and
              building tools that handle operational complexity.
            </Typography>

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
              {"//"} Core stack
            </Typography>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                columnGap: { xs: 2, md: 4 },
                rowGap: { xs: 2, md: 2.5 },
              }}
            >
              {CORE_STACK_GROUPS.map((group) => (
                <Box key={group.id}>
                  <Typography
                    className="mono"
                    sx={{
                      fontSize: "10px",
                      fontWeight: 700,
                      color: "var(--tech-color)",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      mb: 1,
                    }}
                  >
                    {group.title}
                  </Typography>
                  <Box sx={{ display: "flex", gap: 0.85, flexWrap: "wrap" }}>
                    {group.items.map((tech) => (
                      <StackChip key={tech.name} item={tech} />
                    ))}
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
        </Fade>
      </Container>
    </Box>
  );
}
