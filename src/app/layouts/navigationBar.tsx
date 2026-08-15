"use client";

import { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Container,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Avatar,
} from "@mui/material";
import { Menu as MenuIcon } from "@mui/icons-material";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS, isNavActive } from "../data/nav";
import ThemeToggle from "../components/ThemeToggle";

export default function NavigationBar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

  const linkSx = (active: boolean) => ({
    color: active ? "var(--accent-orange)" : "var(--tech-color)",
    fontSize: "14px",
    fontWeight: active ? 700 : 500,
    minWidth: "auto",
    "&:hover": { color: "var(--accent-orange)" },
  });

  return (
    <Box component="nav">
      <AppBar
        position="sticky"
        color="transparent"
        elevation={0}
        sx={{
          borderBottom: "1px solid var(--border-color)",
          backdropFilter: "blur(10px)",
          background: "var(--nav-bg)",
        }}
      >
        <Container maxWidth="lg" sx={{ px: { xs: 3, md: 4 } }}>
          <Toolbar
            disableGutters
            sx={{ display: "flex", justifyContent: "space-between", minHeight: "64px", gap: 2 }}
          >
            <Link href="/" style={{ textDecoration: "none" }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, cursor: "pointer" }}>
                <Avatar
                  src="/arian/arian-khademolghorani.webp"
                  alt="Arian Khademolghorani"
                  sx={{ width: 40, height: 40 }}
                />
                <Typography
                  variant="h6"
                  component="div"
                  className="mono"
                  sx={{
                    color: "var(--deep-blue)",
                    fontWeight: 800,
                    letterSpacing: "-0.02em",
                    fontSize: { xs: "0.95rem", sm: "1.1rem" },
                  }}
                >
                  Arian Khademolghorani
                </Typography>
              </Box>
            </Link>

            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <Box sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", gap: 1 }}>
                {NAV_LINKS.map(({ label, href }) => {
                  const active = isNavActive(pathname, href);
                  return (
                    <Button
                      key={href}
                      className="mono"
                      component={Link}
                      href={href}
                      sx={linkSx(active)}
                    >
                      {label}
                    </Button>
                  );
                })}
              </Box>

              <ThemeToggle />

              <IconButton
                sx={{ display: { xs: "flex", md: "none" }, color: "var(--deep-blue)" }}
                edge="end"
                onClick={handleDrawerToggle}
                aria-label="Open navigation menu"
              >
                <MenuIcon />
              </IconButton>
            </Box>
          </Toolbar>
        </Container>

        <Drawer anchor="right" open={mobileOpen} onClose={handleDrawerToggle}>
          <Box
            sx={{ width: 250, p: 2, bgcolor: "var(--background)", height: "100%" }}
            role="presentation"
          >
            <List>
              {NAV_LINKS.map(({ label, href }) => {
                const active = isNavActive(pathname, href);
                return (
                  <ListItem key={href} disablePadding>
                    <ListItemButton
                      component={Link}
                      href={href}
                      onClick={handleDrawerToggle}
                    >
                      <ListItemText
                        primary={label}
                        slotProps={{
                          primary: {
                            className: "mono",
                            sx: {
                              fontSize: "14px",
                              fontWeight: active ? 700 : 500,
                              color: active ? "var(--accent-orange)" : "var(--deep-blue)",
                            },
                          },
                        }}
                      />
                    </ListItemButton>
                  </ListItem>
                );
              })}
            </List>
          </Box>
        </Drawer>
      </AppBar>
    </Box>
  );
}
