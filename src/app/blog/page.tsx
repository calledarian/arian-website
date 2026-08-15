import Section from "../components/Section";
import WorkGrid from "../components/WorkGrid";

export const metadata = {
  title: "Work",
  description:
    "Selected work — CMS platforms, booking systems, automation workflows, and case studies by Arian Khademolghorani.",
};

export default function WorkPage() {
  return (
    <Section id="work" title="Selected Work" noBorder>
      <WorkGrid />
    </Section>
  );
}
