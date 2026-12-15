import AboutSection from "../components/home/AboutSection";
import { site } from "../data/content";

export const metadata = {
  title: "About",
  description: `About ${site.name} — full-stack engineer building web and mobile software for small businesses.`,
};

export default function AboutPage() {
  return <AboutSection showPageHeading />;
}