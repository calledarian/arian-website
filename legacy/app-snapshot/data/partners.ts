export interface Partner {
  id: string;
  name: string;
  /** Logo path under /public — falls back to text mark if missing */
  logo?: string;
  href?: string;
  kind: "company" | "client";
  /** Invert logo colors for contrast on a white background (e.g. light-colored marks). */
  invertLogo?: boolean;
}

/**
 * Employers / studios and client work.
 * Official SVGs preferred under /public/partners/
 */
export const PARTNERS: Partner[] = [
  {
    id: "cheddybytes",
    name: "CheddyBytes",
    logo: "/partners/cheddybytes.svg",
    href: "https://cheddybytes.com/",
    kind: "company",
  },
  {
    id: "web-essentials",
    name: "Web Essentials Co., Ltd.",
    logo: "/partners/web-essentials.svg",
    href: "https://web-essentials.co/",
    kind: "company",
    invertLogo: true,
  },
  {
    id: "podiatry",
    name: "Podiatry and Manual Therapy",
    logo: "/partners/podiatry-and-manual-therapy.png",
    href: "https://www.podiatryandmanualtherapy.com.au/",
    kind: "client",
  },
  {
    id: "bec",
    name: "Cambodia Bible Education Centre",
    logo: "/partners/cambodia-bible-education-centre.png",
    href: "https://bec.arian.my/",
    kind: "client",
  },
];

export const TRUST_SUMMARY =
  "Shipping software with experience at CheddyBytes and Web Essentials, and projects delivered for organizations in healthcare and education.";
