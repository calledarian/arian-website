export type ShowcaseMediaKind = "logo" | "screenshot" | "appIcon";

export interface ShowcaseItem {
  id: string;
  title: string;
  description: string;
  tag: string;
  href: string;
  image: string;
  mediaKind: ShowcaseMediaKind;
  external?: boolean;
}

/** Selected work grid on home and /work */
export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: "cheddybytes",
    title: "CheddyBytes",
    description: "Product studio in Phnom Penh. I work here as a software engineer.",
    tag: "Company",
    href: "https://cheddybytes.com/",
    image: "/partners/cheddybytes.svg",
    mediaKind: "logo",
    external: true,
  },
  {
    id: "web-essentials",
    title: "Web Essentials Co., Ltd.",
    description: "Cambodia-based agency where I started in a production app team.",
    tag: "Company",
    href: "https://web-essentials.co/",
    image: "/partners/web-essentials-on-light.svg",
    mediaKind: "logo",
    external: true,
  },
  {
    id: "podiatry",
    title: "Podiatry and Manual Therapy",
    description: "Content-managed clinic site in Perth the staff update themselves.",
    tag: "Client",
    href: "https://www.podiatryandmanualtherapy.com.au/",
    image: "/work/podiatry-manual-therapy.jpg",
    mediaKind: "screenshot",
    external: true,
  },
  {
    id: "bec",
    title: "Cambodia Bible Education Centre",
    description: "Public site at bec.cheddybytes.com with a Contentful-backed CMS.",
    tag: "Client",
    href: "https://bec.cheddybytes.com/",
    image: "/work/bec-home.jpg",
    mediaKind: "screenshot",
    external: true,
  },
  {
    id: "biblia",
    title: "Biblia: Bible Study & Reader",
    description:
      "Offline Bible app from CheddyBytes: parallel translations, Strong's, reading plans, commentaries.",
    tag: "App",
    href: "https://biblia.cheddybytes.com/",
    image: "/work/biblia-icon.png",
    mediaKind: "appIcon",
    external: true,
  },
  {
    id: "cms-platform",
    title: "CMS Platform for Educational Organization",
    description:
      "Contentful model and admin for pages, articles, events, and resources on bec.cheddybytes.com.",
    tag: "CMS",
    href: "/work/cms-platform",
    image: "/work/contentful-bec.png",
    mediaKind: "screenshot",
  },
  {
    id: "tour-system",
    title: "Tour Booking Management System",
    description: "Bookings, packages, and admin for a tour operator replacing manual tracking.",
    tag: "Booking",
    href: "/work/tour-system",
    image: "/BMS/booking-management-system-4.png",
    mediaKind: "screenshot",
  },
  {
    id: "food-ordering-webapp",
    title: "Restaurant Ordering System (Telegram Mini App)",
    description: "Customers order in Telegram; a NestJS bot handles routing for staff.",
    tag: "Telegram",
    href: "/work/food-ordering-webapp",
    image: "/SHW/menu.png",
    mediaKind: "screenshot",
  },
  {
    id: "expo-audio-waveform",
    title: "Expo Audio Waveform Visualizer",
    description:
      "Technical write-up on building a responsive voice recorder UI with live metering — useful when your product needs in-app audio capture.",
    tag: "Audio",
    href: "/work/expo-audio-waveform",
    image: "/work/expo-audio-waveform.png",
    mediaKind: "screenshot",
  },
];