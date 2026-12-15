import { about } from "../../data/content";
import SectionShell from "@/components/ui/SectionShell";
import TagPill from "@/components/minimal/TagPill";

const BACKEND_TITLES = new Set(["Languages", "Backend", "Databases", "Cloud"]);
const FRONTEND_TITLES = new Set(["Frontend and mobile", "Services"]);

function pillsForTitles(titles: Set<string>) {
  return about.stackGroups
    .filter((g) => titles.has(g.title))
    .flatMap((g) => g.items.split(",").map((s) => s.trim()))
    .filter(Boolean);
}

export default function TechStackSection() {
  const backend = pillsForTitles(BACKEND_TITLES);
  const frontend = pillsForTitles(FRONTEND_TITLES);

  return (
    <SectionShell id="stack" title="Tech stack">
      <div className="grid gap-8 md:grid-cols-2 md:gap-12">
        <StackColumn label="Backend" items={backend} />
        <StackColumn label="Frontend" items={frontend} />
      </div>
    </SectionShell>
  );
}

function StackColumn({ label, items }: { label: string; items: string[] }) {
  return (
    <div>
      <p className="text-sm font-medium text-muted-foreground">{label}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {items.map((item) => (
          <TagPill key={item}>{item}</TagPill>
        ))}
      </div>
    </div>
  );
}