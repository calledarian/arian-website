import Section from "../components/Section";
import AboutContent from "../components/AboutContent";

export const metadata = {
  title: "About",
  description:
    "About Arian Khademolghorani — full-stack engineer building web and mobile software, with experience, education, and certifications.",
};

export default function AboutPage() {
  return (
    <Section id="about" maxWidth="lg" noBorder>
      <AboutContent />
    </Section>
  );
}
