import AboutSection from "../components/home/AboutSection";
import { site } from "../data/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About",
  description: `About ${site.name} — full-stack engineer building web and mobile software for small businesses.`,
  path: "/about",
});

export default function AboutPage() {
  return <AboutSection showPageHeading />;
}