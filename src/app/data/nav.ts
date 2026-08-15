export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/blog" },
  { label: "About", href: "/about" },
] as const;

export function isNavActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
