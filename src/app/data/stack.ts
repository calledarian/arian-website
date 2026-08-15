import type { IconType } from "react-icons";
import {
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiNestjs,
  SiLaravel,
  SiExpo,
  SiPython,
  SiPhp,
  SiMui,
  SiPostgresql,
  SiSqlite,
  SiContentful,
  SiCloudflare,
  SiVercel,
  SiDocker,
  SiGithub,
  SiTelegram,
  SiRevenuecat,
  SiMailchimp,
} from "react-icons/si";

export interface StackItem {
  name: string;
  icon: IconType;
  /** Official brand hex from Simple Icons when available */
  color?: string;
}

export interface StackGroup {
  id: string;
  title: string;
  items: StackItem[];
}

export interface SkillDomain {
  name: string;
  color?: string;
}

/** What the typewriter cycles through — product domains */
export const SKILL_DOMAINS: SkillDomain[] = [
  { name: "CMS platforms", color: "#26547c" },
  { name: "Booking systems", color: "#ff5e29" },
  { name: "Management dashboards", color: "#7fb685" },
  { name: "Automation workflows", color: "#ff8257" },
  { name: "E-commerce solutions", color: "#26547c" },
  { name: "API integrations", color: "#5b7a94" },
];

/**
 * Keep what differentiates you. Drop table-stakes (HTML/CSS/JS/Git/npm)
 * and implementation details (FTS5, Gradle, Expo Router).
 */
export const CORE_STACK_GROUPS: StackGroup[] = [
  {
    id: "languages",
    title: "Languages",
    items: [
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "Python", icon: SiPython, color: "#3776AB" },
      { name: "PHP", icon: SiPhp, color: "#777BB4" },
    ],
  },
  {
    id: "frontend-mobile",
    title: "Frontend & Mobile",
    items: [
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "#000000" },
      { name: "React Native", icon: SiReact, color: "#61DAFB" },
      { name: "Expo", icon: SiExpo, color: "#000020" },
      { name: "MUI", icon: SiMui, color: "#007FFF" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    items: [
      { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
      { name: "NestJS", icon: SiNestjs, color: "#E0234E" },
      { name: "Laravel", icon: SiLaravel, color: "#FF2D20" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    items: [
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
      { name: "SQLite", icon: SiSqlite, color: "#003B57" },
    ],
  },
  {
    id: "cloud-devops",
    title: "Cloud & DevOps",
    items: [
      { name: "Cloudflare", icon: SiCloudflare, color: "#F38020" },
      { name: "Vercel", icon: SiVercel, color: "#000000" },
      { name: "Docker", icon: SiDocker, color: "#2496ED" },
      { name: "GitHub", icon: SiGithub, color: "#181717" },
    ],
  },
  {
    id: "services",
    title: "Services & Platforms",
    items: [
      { name: "Contentful", icon: SiContentful, color: "#2478CC" },
      { name: "RevenueCat", icon: SiRevenuecat, color: "#F25A5A" },
      { name: "Mailchimp", icon: SiMailchimp, color: "#FFE01B" },
      { name: "Telegram", icon: SiTelegram, color: "#26A5E4" },
    ],
  },
];
