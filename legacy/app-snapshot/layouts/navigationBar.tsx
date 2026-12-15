"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Container from "../components/ui/Container";
import { ButtonLink } from "../components/ui/Button";
import { nav } from "../data/content";

function isNavLinkActive(
  label: string,
  href: string,
  pathname: string,
  hash: string
): boolean {
  if (label === "Work") {
    return pathname.startsWith("/blog");
  }
  if (label === "About") {
    return pathname === "/about" || (pathname === "/" && hash === "#about");
  }
  if (href.startsWith("/#")) {
    return pathname === "/" && hash === href.slice(1);
  }
  return pathname === href;
}

function navLinkClass(active: boolean) {
  return active ? "nav-link nav-link--active" : "nav-link";
}

export default function NavigationBar() {
  const [open, setOpen] = useState(false);
  const [hash, setHash] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    const syncHash = () => setHash(window.location.hash);
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  useEffect(() => {
    setHash(window.location.hash);
  }, [pathname]);

  return (
    <header
      className="site-nav"
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        borderBottom: "1px solid var(--border)",
        background: "var(--bg)",
      }}
    >
      <Container>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            minHeight: 56,
            gap: "var(--space-4)",
          }}
        >
          <Link
            href="/"
            className="nav-link"
            style={{ fontSize: "1rem", color: "var(--ink)" }}
          >
            <span className="nav-short">{nav.wordmark.split(" ")[0]}</span>
            <span className="nav-full">{nav.wordmark}</span>
          </Link>
          <style>{`
            .nav-short { display: inline; }
            .nav-full { display: none; }
            @media (min-width: 640px) {
              .nav-short { display: none; }
              .nav-full { display: inline; }
            }
          `}</style>

          <nav
            aria-label="Primary"
            style={{ display: "flex", alignItems: "center", gap: "var(--space-4)" }}
          >
            <div className="nav-desktop" style={{ display: "none", alignItems: "center", gap: "var(--space-5)" }}>
              <style>{`
                @media (min-width: 900px) {
                  .nav-desktop { display: flex !important; }
                  .nav-menu-btn { display: none !important; }
                }
              `}</style>
              {nav.links.map(({ label, href }) => {
                const active = isNavLinkActive(label, href, pathname, hash);
                return (
                  <Link key={href} href={href} className={navLinkClass(active)}>
                    {label}
                  </Link>
                );
              })}
              <ButtonLink
                href={nav.bookCallHref}
                variant="secondary"
                className="nav-cta"
              >
                {nav.bookCallLabel}
              </ButtonLink>
            </div>
            <button
              type="button"
              className="nav-menu-btn"
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen(!open)}
              style={{
                background: "none",
                border: "1px solid var(--border)",
                padding: "0.4rem 0.65rem",
                cursor: "pointer",
                fontFamily: "var(--font-body)",
              }}
            >
              Menu
            </button>
          </nav>
        </div>
      </Container>

      {open && (
        <div
          id="mobile-nav"
          style={{
            borderTop: "1px solid var(--border)",
            padding: "var(--space-4) var(--space-5)",
          }}
        >
          <Container>
            <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {nav.links.map(({ label, href }) => {
                const active = isNavLinkActive(label, href, pathname, hash);
                return (
                  <li key={href} style={{ marginBottom: "var(--space-3)" }}>
                    <Link
                      href={href}
                      onClick={() => setOpen(false)}
                      className={navLinkClass(active)}
                    >
                      {label}
                    </Link>
                  </li>
                );
              })}
              <li style={{ marginTop: "var(--space-4)" }}>
                <ButtonLink href={nav.bookCallHref} variant="secondary" className="nav-cta">
                  {nav.bookCallLabel}
                </ButtonLink>
              </li>
            </ul>
          </Container>
        </div>
      )}
    </header>
  );
}