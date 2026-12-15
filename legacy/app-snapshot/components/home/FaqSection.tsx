import PageSection from "../ui/PageSection";
import { faq } from "../../data/content";
import { displayText } from "../../utils/contentDisplay";

const FAQ_FALLBACK: Record<string, string> = {
  "How long does it take?":
    "Depends on scope — a small site is weeks; a full product is longer. I will give a range in the proposal.",
  "Who owns the code?": "You do, on final payment.",
  "What happens after launch?":
    "Documentation, handover, and optional ongoing support if you need it.",
};

export default function FaqSection() {
  return (
    <PageSection id="faq" ariaLabelledby="faq-heading">
      <h2 id="faq-heading" className="section-heading">
        Questions
      </h2>
      <div style={{ maxWidth: "var(--max-read)" }}>
        {faq.map((item) => (
          <details key={item.q} className="faq-item" name="faq">
            <summary>{item.q}</summary>
            <p>{displayText(item.a, FAQ_FALLBACK[item.q] ?? item.a)}</p>
          </details>
        ))}
      </div>
    </PageSection>
  );
}