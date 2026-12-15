import HeroSection from "./components/home/HeroSection";
import ServicesNumbered from "./components/home/ServicesNumbered";
import SelectedWork from "./components/home/SelectedWork";
import ProcessSection from "./components/home/ProcessSection";
import PricingSection from "./components/home/PricingSection";
import AboutSection from "./components/home/AboutSection";
import TestimonialsSection from "./components/home/TestimonialsSection";
import FaqSection from "./components/home/FaqSection";
import ContactSection from "./components/home/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesNumbered />
      <SelectedWork />
      <ProcessSection />
      <PricingSection />
      <AboutSection />
      <TestimonialsSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}