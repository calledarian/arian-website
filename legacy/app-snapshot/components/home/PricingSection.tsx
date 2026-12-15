import PageSection from "../ui/PageSection";
import { pricing } from "../../data/content";
import { displayText } from "../../utils/contentDisplay";

const PRICE_FALLBACK: Record<string, string> = {
  "Consultation session": "Single session — price on request",
  "Fixed-price project": "Quoted after discovery",
  "Monthly support": "Optional — quoted per system",
};

export default function PricingSection() {
  return (
    <PageSection id="pricing" ariaLabelledby="pricing-heading">
      <h2 id="pricing-heading" className="section-heading">
        Pricing
      </h2>
      <table className="pricing-table">
        <tbody>
          {pricing.rows.map((row) => (
            <tr key={row.label}>
              <th scope="row">{row.label}</th>
              <td>{displayText(row.value, PRICE_FALLBACK[row.label] ?? "On request")}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p style={{ marginTop: "var(--space-5)", color: "var(--ink-muted)", maxWidth: "var(--max-text)" }}>
        {pricing.note}
      </p>
    </PageSection>
  );
}