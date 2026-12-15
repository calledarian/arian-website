"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { nav } from "@/app/data/content";
import SiteContainer from "@/components/layout/SiteContainer";

function linkClass(active: boolean) {
  return active
    ? "text-foreground underline underline-offset-4"
    : "text-muted-foreground hover:text-foreground";
}

function isActive(label: string, href: string, pathname: string) {
  if (label === "Work") return pathname.startsWith("/work") || pathname.startsWith("/blog");
  if (label === "Services") return pathname.startsWith("/services");
  if (label === "About") return pathname === "/about";
  if (label === "Contact") return pathname === "/contact";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <SiteContainer>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3">
          <Link href="/" className="text-sm font-medium text-foreground">
            {nav.wordmark.split(" ")[0]}
          </Link>
          <nav className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm" aria-label="Primary">
            {nav.links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={linkClass(isActive(link.label, link.href, pathname))}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </SiteContainer>
    </header>
  );
}