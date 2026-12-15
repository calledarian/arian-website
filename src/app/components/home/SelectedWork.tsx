import SelectedWorkShowcase from "../work/SelectedWorkShowcase";
import SectionShell from "@/components/ui/SectionShell";

export default function SelectedWork() {
  return (
    <SectionShell id="work" title="Selected work">
      <SelectedWorkShowcase />
    </SectionShell>
  );
}