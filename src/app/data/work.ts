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
    thumbnail: "/CMS/cambodia-bible-education-centre-3.png",
    description:
      "Built a centralized system allowing an educational organization to manage content, events, and internal updates through a secure admin dashboard.",
    href: "/blog/cms-platform",
    tag: "CMS",
    tagColor: "blue",
  },
  {
    id: 2,
    title: "Tour Booking Management System",
    thumbnail: "/BMS/booking-management-system.png",
    description:
      "A booking system for tour operations enabling automated reservations, package management, and admin control.",
    href: "/blog/tour-system",
    tag: "Booking",
    tagColor: "teal",
  },
  {
    id: 3,
    title: "Restaurant Ordering System (Telegram Mini App)",
    thumbnail: "/SHW/new_order.jpg",
    description:
      "Telegram-based ordering system where users place orders and backend bot manages workflow automation.",
    href: "/blog/food-ordering-webapp",
    tag: "Telegram",
    tagColor: "purple",
  },
  {
    id: 4,
    title: "Expo Audio Waveform Visualizer",
    thumbnail: "/EXPO/waveform.jpg",
    description:
      "A visualizer for expo audio waveforms, showcasing real-time audio processing capabilities.",
    href: "/blog/expo-audio-waveform",
    tag: "Audio",
    tagColor: "orange",
  },
];

export const TAG_STYLES: Record<WorkTagColor, { bg: string; color: string }> = {
  blue: { bg: "var(--tag-blue-bg)", color: "var(--tag-blue-text)" },
  teal: { bg: "var(--tag-teal-bg)", color: "var(--tag-teal-text)" },
  purple: { bg: "var(--tag-purple-bg)", color: "var(--tag-purple-text)" },
  orange: { bg: "var(--tag-orange-bg)", color: "var(--tag-orange-text)" },
};
