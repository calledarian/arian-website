export const site = {
  url: "https://arian.cheddybytes.com",
  name: "Arian Khademolghorani",
  title: "Arian Khademolghorani | Full-stack developer for small businesses",
  description:
    "I build web apps, mobile apps, and automation for small businesses, from first brief to launch.",
  pitch:
    "I build web apps, mobile apps, and automation for small businesses, from first brief to launch.",
};

/** Site theme tokens — injected on `<html>`; keep in sync with globals.css fallbacks */
export const design = {
  accent: "#0f5132",
  background: "#ffffff",
  foreground: "#0a0a0a",
  card: "#ffffff",
  muted: "#eef2f0",
  mutedForeground: "#3a4541",
  border: "#d6ddd9",
  primary: "#0a0a0a",
  primaryForeground: "#ffffff",
  ring: "#0f5132",
  accentForeground: "#ffffff",
} as const;

export function designCssVars(): Record<string, string> {
  return {
    "--accent": design.accent,
    "--accent-foreground": design.accentForeground,
    "--background": design.background,
    "--foreground": design.foreground,
    "--card": design.card,
    "--card-foreground": design.foreground,
    "--muted": design.muted,
    "--muted-foreground": design.mutedForeground,
    "--border": design.border,
    "--primary": design.primary,
    "--primary-foreground": design.primaryForeground,
    "--ring": design.ring,
  };
}

export const nav = {
  wordmark: "Arian Khademolghorani",
  links: [
    { label: "Work", href: "/work" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
};

export const hero = {
  caption: "me, Arian",
  eyebrow: "Full-stack developer, Phnom Penh, Cambodia",
  h1: "Web, mobile, and automation for small businesses.",
  subline:
    "I am a full-stack engineer in Phnom Penh. You work with me directly from the first brief through launch, not a hand-off to someone else.",
  ctaPrimary: "Book a free 30-minute call",
  ctaPrimaryHref: "/contact",
  ctaSecondary: "See my work",
  ctaSecondaryHref: "/work",
  proof: "Recent clients include clinics, schools, and tour operators. Software engineer at CheddyBytes.",
  photo: { src: "/arian/portrait.png", alt: "Arian Khademolghorani" },
};

export interface NumberedService {
  num: string;
  title: string;
  description: string;
  audience: string;
  timeline: string;
}

export const services: NumberedService[] = [
  {
    num: "01",
    title: "Software consultation",
    description:
      "A paid 90-minute session, usually within a few days. We look at your idea or what you already have running; you leave knowing the plan, the risks, and what to do next. Founders and managers use this before a build or when something is stuck.",
    audience: "Founders and managers planning a build or fix",
    timeline: "90-minute session, scheduled within a few days",
  },
  {
    num: "02",
    title: "Websites with a CMS",
    description:
      "A public site your team edits—services, products, news, events—without opening a ticket for every text change. Clinics, schools, and local shops tend to fit here. First version is often two to six weeks.",
    audience: "Clinics, schools, and local businesses",
    timeline: "Often 2–6 weeks for a first launch",
  },
  {
    num: "03",
    title: "Custom web apps and admin dashboards",
    description:
      "Software for your own staff: records, bookings, content, alerts—not a marketing site. I build it when spreadsheets and shared drives stop scaling. Count on roughly four to twelve weeks for a usable v1.",
    audience: "Teams outgrowing spreadsheets",
    timeline: "Typically 4–12 weeks for v1",
  },
  {
    num: "04",
    title: "Mobile apps",
    description:
      "One React Native / Expo codebase for iOS and Android, with a NestJS or Laravel backend when you need accounts, data, or admin tools. Six to sixteen weeks is an honest range depending on how much is in v1.",
    audience: "Businesses that need a branded app",
    timeline: "Typically 6–16 weeks depending on scope",
  },
  {
    num: "05",
    title: "Booking and ordering systems",
    description:
      "Take reservations or orders online, including Telegram Mini Apps if that is where your customers already are. Tour operators, restaurants, and similar businesses. Many projects ship in four to ten weeks.",
    audience: "Restaurants, tour operators, and service businesses",
    timeline: "Often 4–10 weeks",
  },
  {
    num: "06",
    title: "Automation and API integrations",
    description:
      "Payments, email, CMS, spreadsheets—hook the tools you already pay for so people stop moving data by hand. Small jobs take days; messier stacks can run a few weeks.",
    audience: "Anyone juggling too many manual steps",
    timeline: "From a few days to several weeks",
  },
  {
    num: "07",
    title: "Support after launch",
    description:
      "Fixes, small updates, and hosting for software that is already live. Monthly retainer; you are not buying hours you will not use, but you have someone who knows the repo.",
    audience: "Clients with live systems that need ongoing care",
    timeline: "Monthly retainer, renews each month",
  },
];

export interface SelectedWorkItem {
  id: string;
  name: string;
  problem: string;
  built: string;
  tech: string[];
  href: string;
  external?: boolean;
  image: string;
  imageAlt: string;
  imageFit?: "cover" | "contain";
  relatedNote?: string;
  relatedHref?: string;
  result: string;
  github?: string;
}

export const selectedWork: SelectedWorkItem[] = [
  {
    id: "cms",
    name: "CMS platform for an educational organization",
    problem:
      "Staff relied on manual updates and scattered files to publish events and announcements.",
    built:
      "A full-stack CMS with a secure admin dashboard for content, events, and internal updates.",
    tech: ["Next.js", "NestJS", "PostgreSQL", "TypeScript"],
    href: "/work/cms-platform",
    image: "/work/cms-platform.png",
    imageAlt: "CMS platform for educational organizations — case study promo",
    relatedNote: "Live site: Cambodia Bible Education Centre",
    relatedHref: "https://bec.cheddybytes.com/",
    result: "In production for day-to-day publishing by non-technical staff.",
  },
  {
    id: "tour",
    name: "Tour booking management system",
    problem: "Tour bookings were handled manually with little visibility for admins.",
    built:
      "Automated reservations, package management, and admin control for approvals and status.",
    tech: ["Next.js", "NestJS", "SQLite", "TypeScript"],
    href: "/work/tour-system",
    image: "/work/tour-system.png",
    imageAlt: "Tour booking management system — case study promo",
    result: "Replaced manual booking tracking with one admin workflow.",
  },
  {
    id: "telegram",
    name: "Restaurant ordering (Telegram Mini App)",
    problem: "Orders needed to flow from customers into a clear staff workflow.",
    built:
      "A Telegram Mini App for ordering plus a bot that routes and automates order handling.",
    tech: ["Next.js", "NestJS", "Telegram Bot API", "SQLite"],
    href: "/work/food-ordering-webapp",
    image: "/work/food-ordering-webapp.png",
    imageAlt: "Restaurant ordering Telegram Mini App — case study promo",
    result: "Customers order in Telegram; staff see and fulfil orders in one place.",
  },
  {
    id: "podiatry",
    name: "Podiatry and Manual Therapy (Perth, AU)",
    problem: "The clinic needed to update services, products, and articles without a developer.",
    built: "A content-managed site the clinic staff edit themselves.",
    tech: ["CMS-driven site"],
    href: "https://www.podiatryandmanualtherapy.com.au/",
    external: true,
    image: "/work/podiatry-manual-therapy.png",
    imageAlt: "Podiatry and Manual Therapy clinic site — client case study promo",
    result: "Client team updates content without developer help.",
  },
];

export const processSteps = [
  {
    step: 1,
    title: "Discovery call",
    description: "Free, 30 minutes. We clarify goals, constraints, and whether I am a good fit.",
  },
  {
    step: 2,
    title: "Written proposal",
    description: "Scope, price, and timeline within three business days of the call.",
  },
  {
    step: 3,
    title: "Build",
    description: "Weekly check-ins and a shared view of progress while we build.",
  },
  {
    step: 4,
    title: "Launch",
    description: "Handover docs and 30 days of bug fixes after go-live.",
  },
];

export const pricing = {
  rows: [
    { label: "Consultation session", value: "From $120 USD (90 minutes)" },
    { label: "Fixed-price project", value: "From ~$3,500 USD — quoted after discovery" },
    { label: "Monthly support", value: "From $400 USD/month when you need ongoing care" },
  ],
  note: "Every project is quoted individually. The first call is free.",
};

export interface ExperienceItem {
  title: string;
  org: string;
  year: string;
  description: string;
}

export const about = {
  photo: hero.photo,
  paragraphs: [
    "I build web and mobile software: CMS tools, booking systems, automation, and apps. I like taking a project from a messy first brief through the API and UI to a live launch.",
    "I learned mostly on my own, then through Harvard's CS50 and work at Web Essentials and CheddyBytes. Recent work is mostly Expo apps and NestJS or Laravel backends.",
    "I'm studying cybersecurity (CS50 Cybersecurity) and applied AI (TAFE), so what I build is designed with security in mind.",
  ],
  experience: [
    {
      title: "Software Engineer",
      org: "CheddyBytes",
      year: "2026–present",
      description:
        "Production software across platforms — architecture, delivery, and systems that solve operational problems.",
    },
    {
      title: "Cross-platform developer intern",
      org: "Web Essentials Co., Ltd.",
      year: "2025–2026",
      description:
        "Cross-platform apps and backends in a production team: client work, reviews, and release cadence.",
    },
    {
      title: "Developer",
      org: "Self-taught projects",
      year: "2024–2025",
      description:
        "Full-stack apps with React, NestJS, and PostgreSQL — from requirements through deployment.",
    },
  ],
  stackGroups: [
    { title: "Languages", items: "TypeScript, Python, PHP" },
    {
      title: "Frontend and mobile",
      items: "React, Next.js, React Native, Expo",
    },
    { title: "Backend", items: "Node.js, NestJS, Laravel" },
    { title: "Databases", items: "PostgreSQL, SQLite" },
    { title: "Cloud", items: "Cloudflare, Vercel, Docker, GitHub" },
    { title: "Services", items: "Contentful, RevenueCat, Mailchimp, Telegram" },
  ],
  credentials: [
    {
      title: "CS50: Introduction to Computer Science",
      org: "Harvard",
      year: "2025",
      proof: { src: "/arian/cs50.png", alt: "CS50 Certificate" },
    },
    {
      title: "Postman API Fundamentals Student Expert",
      org: "Postman",
      year: "2025",
      proof: { src: "/arian/postman-api.png", alt: "Postman Certificate" },
    },
    {
      title: "AI Introduction",
      org: "TAFE",
      year: "2025",
      proof: { src: "/arian/tafe-ai.jpg", alt: "TAFE AI Certificate" },
    },
    {
      title: "JavaScript & the Web",
      org: "Khan Academy",
      year: "2024–2025",
    },
    {
      title: "CS50: Cybersecurity",
      org: "Harvard",
      year: "In progress",
    },
    {
      title: "AI Applied",
      org: "TAFE",
      year: "In progress",
    },
  ],
  agencyLine:
    "You talk to the person writing the code, and you get one point of contact from brief to launch.",
};

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  quote: string;
}

export const testimonials: Testimonial[] = [];

export const faq = [
  {
    q: "How much does a project cost?",
    a: "Quoted after a free call. See Services for typical ranges.",
  },
  {
    q: "How long does it take?",
    a: "A small CMS site might be a few weeks; a full web or mobile product is often a few months. I will give a range in the proposal.",
  },
  {
    q: "Do I need to be technical?",
    a: "No. I explain choices in plain language.",
  },
  {
    q: "Who owns the code?",
    a: "You do, on final payment.",
  },
  {
    q: "What happens after launch?",
    a: "Handover documentation, 30 days of included bug fixes, and optional monthly support if you want it.",
  },
  {
    q: "Do you sign an NDA?",
    a: "Yes, on request.",
  },
];

export const contact = {
  heading: "Contact",
  intro: "Tell me what you need. I usually reply within one business day.",
  email: "arian@cheddybytes.com",
  telegram: { label: "Telegram", href: "https://t.me/calledarian" },
  github: { label: "GitHub", href: "https://github.com/calledarian" },
  linkedin: {
    label: "LinkedIn",
    href: "https://linkedin.com/in/arian-khademolghorani",
  },
};

export const footer = {
  links: [
    { label: "Services", href: "/services" },
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Privacy", href: "/privacy" },
  ],
};

/** One lede paragraph under each main page title (PageHeader). */
export const pageIntros = {
  work: "Case studies and shipped work for small businesses. Web, mobile, and automation from first brief to launch.",
  services:
    "Software consultation, web and mobile apps, and automation for teams in Cambodia and beyond. Scoped and quoted in USD after a discovery call.",
  about:
    "You talk to the person writing the code, and you get one point of contact from brief to launch.",
  contact:
    "Tell me what you need. I usually reply within one business day. Pricing is quoted in USD after a discovery call.",
  privacy:
    "How I handle information when you contact me, and what optional analytics on this site may collect.",
  articles: "Notes on building and shipping software for small businesses.",
} as const;
