import { services } from "@/app/data/content";

const slugMap: Record<string, string> = {
  "Software consultation": "software-consultation",
  "Websites with a CMS": "websites-with-cms",
  "Custom web apps and admin dashboards": "custom-web-apps",
  "Mobile apps": "mobile-apps",
  "Booking and ordering systems": "booking-ordering-systems",
  "Automation and API integrations": "automation-api-integrations",
  "Support after launch": "support-after-launch",
};

export type ServicePage = {
  slug: string;
  title: string;
  description: string;
  audience: string;
  timeline: string;
  body: string;
};

function serviceBody(description: string, audience: string, timeline: string): string {
  return `${description}\n\nTypical fit: ${audience}\nTiming: ${timeline}`;
}

export const servicePages: ServicePage[] = services.map((s) => {
  const slug = slugMap[s.title] ?? s.title.toLowerCase().replace(/\s+/g, "-");
  return {
    slug,
    title: s.title,
    description: s.description,
    audience: s.audience,
    timeline: s.timeline,
    body: serviceBody(s.description, s.audience, s.timeline),
  };
});

export function getServiceSlugForTitle(title: string): string {
  return slugMap[title] ?? title.toLowerCase().replace(/\s+/g, "-");
}

export function getServiceBySlug(slug: string): ServicePage | undefined {
  return servicePages.find((p) => p.slug === slug);
}

export function getAllServiceSlugs(): string[] {
  return servicePages.map((p) => p.slug);
}