import type { Metadata } from "next";

import { site } from "@/app/data/content";

export const SITE_URL = site.url;

export function canonicalPath(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (normalized === "/") return SITE_URL;
  return `${SITE_URL}${normalized}`.replace(/\/$/, "") || SITE_URL;
}

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  ogType?: "website" | "article";
};

export function pageMetadata({
  title,
  description,
  path,
  ogType = "website",
}: PageMetadataInput): Metadata {
  const canonical = path.startsWith("http") ? path : canonicalPath(path);
  const canonicalPathOnly = path.startsWith("http")
    ? new URL(path).pathname
    : path;

  return {
    title,
    description,
    alternates: { canonical: canonicalPathOnly },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: site.name,
      locale: "en_KH",
      type: ogType,
      images: [
        {
          url: `${SITE_URL}/arian/arian-khademolghorani.webp`,
          width: 1200,
          height: 630,
          alt: site.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE_URL}/arian/arian-khademolghorani.webp`],
    },
  };
}