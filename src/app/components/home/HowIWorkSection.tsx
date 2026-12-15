import { processSteps } from "../../data/content";
import SectionShell from "@/components/ui/SectionShell";

export default function HowIWorkSection() {
  return (
    <SectionShell id="process" title="How projects run">
      <ol className="grid list-none grid-cols-1 gap-x-10 gap-y-6 p-0 sm:grid-cols-2">
        {processSteps.map((step) => (
          <li key={step.step}>
            <span className="font-mono-label text-muted-foreground">
              {String(step.step).padStart(2, "0")}
            </span>
            <h3 className="mt-2 text-base font-medium">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
          </li>
        ))}
      </ol>
    </SectionShell>
  );
}