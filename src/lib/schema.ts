import { site } from "@/app/data/content";
import { business } from "@/data/business";
import { SITE_URL } from "@/lib/seo";

const cambodia = {
  "@type": "Country" as const,
  name: "Cambodia",
};

const phnomPenhCity = {
  "@type": "City" as const,
  name: "Phnom Penh",
  containedInPlace: cambodia,
};

export function organizationGraph() {
  const districts = business.serviceArea.suburbs.map((name) => ({
    "@type": "City" as const,
    name,
    containedInPlace: phnomPenhCity,
  }));

  const address = {
    "@type": "PostalAddress" as const,
    addressLocality: business.address.locality,
    addressCountry: business.address.country,
    ...(business.address.region ? { addressRegion: business.address.region } : {}),
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: site.name,
        url: SITE_URL,
        image: `${SITE_URL}/arian/arian-khademolghorani.webp`,
        jobTitle: business.jobTitle,
        description: site.description,
        sameAs: [
          "https://github.com/calledarian",
          "https://linkedin.com/in/arian-khademolghorani",
        ],
      },
      {
        "@type": "ProfessionalService",
        name: business.tradingName,
        url: SITE_URL,
        description: site.pitch,
        email: business.email,
        telephone: business.phone || undefined,
        areaServed: [cambodia, phnomPenhCity, ...districts],
        address,
        provider: { "@type": "Person", name: site.name },
      },
    ],
  };
}

function canonicalItem(path: string) {
  if (path.startsWith("http")) return path;
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

export function articleSchema(input: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    description: input.description,
    datePublished: input.datePublished,
    author: { "@type": "Person", name: site.name },
    mainEntityOfPage: canonicalItem(input.path),
  };
}