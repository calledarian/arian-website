export type WorkTagColor = "blue" | "teal" | "purple" | "orange";

export interface WorkItem {
  id: number;
  title: string;
  thumbnail: string;
  description: string;
  href: string;
  tag: string;
  tagColor: WorkTagColor;
}

export const WORK_ITEMS: WorkItem[] = [
  {
    id: 1,
    title: "CMS Platform for Educational Organization",
    thumbnail: "/work/cms-platform.png",
    description:
      "Built a centralized system allowing an educational organization to manage content, events, and internal updates through a secure admin dashboard.",
    href: "/blog/cms-platform",
    tag: "CMS",
    tagColor: "blue",
  },
  {
    id: 2,
    title: "Tour Booking Management System",
    thumbnail: "/work/tour-system.png",
    description:
      "A booking system for tour operations enabling automated reservations, package management, and admin control.",
    href: "/blog/tour-system",
    tag: "Booking",
    tagColor: "teal",
  },
  {
    id: 3,
    title: "Restaurant Ordering System (Telegram Mini App)",
    thumbnail: "/work/food-ordering-webapp.png",
    description:
      "Telegram-based ordering system where users place orders and backend bot manages workflow automation.",
    href: "/blog/food-ordering-webapp",
    tag: "Telegram",
    tagColor: "purple",
  },
  {
    id: 4,
    title: "Expo Audio Waveform Visualizer",
    thumbnail: "/work/expo-audio-waveform.png",
    description:
      "Technical write-up on building a responsive voice recorder UI with live metering — useful when your product needs in-app audio capture.",
    href: "/blog/expo-audio-waveform",
    tag: "Audio",
    tagColor: "orange",
  },
];

const NEUTRAL_TAG = {
  bg: "var(--tag-chip-bg)",
  color: "var(--tag-chip-text)",
};

export const TAG_STYLES: Record<WorkTagColor, { bg: string; color: string }> = {
  blue: NEUTRAL_TAG,
  teal: NEUTRAL_TAG,
  purple: NEUTRAL_TAG,
  orange: NEUTRAL_TAG,
};