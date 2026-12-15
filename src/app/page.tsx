import { site } from "./data/content";
import { pageMetadata } from "@/lib/seo";

import HeroSection from "./components/home/HeroSection";
import ServicesNumbered from "./components/home/ServicesNumbered";
import SelectedWork from "./components/home/SelectedWork";

export const metadata = {
  ...pageMetadata({
    title: site.name,
    description: site.description,
    path: "/",
  }),
  title: { absolute: site.title },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesNumbered />
      <SelectedWork />
    </>
  );
}