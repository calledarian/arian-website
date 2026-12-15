import PageSection from "../ui/PageSection";
import { processSteps } from "../../data/content";
import { displayText } from "../../utils/contentDisplay";

const FALLBACK: Record<number, string> = {
  2: "Scope, price, and timeline in writing after the discovery call.",
  3: "Regular check-ins and visible progress while we build.",
  4: "Handover documentation and a short post-launch fix window.",
};

export default function ProcessSection() {
  return (
    <PageSection id="process" ariaLabelledby="process-heading">
      <h2 id="process-heading" className="section-heading">
        How projects run
      </h2>
      <ol className="process-grid">
        {processSteps.map((step) => (
          <li key={step.step} className="process-step">
            <span className="mono" style={{ fontSize: "0.75rem", color: "var(--ink-muted)" }}>
              {String(step.step).padStart(2, "0")}
            </span>
            <h3>{step.title}</h3>
            <p>{displayText(step.description, FALLBACK[step.step] ?? step.description)}</p>
          </li>
        ))}
      </ol>
    </PageSection>
  );
}