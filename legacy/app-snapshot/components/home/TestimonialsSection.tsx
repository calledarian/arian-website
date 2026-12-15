import PageSection from "../ui/PageSection";
import { testimonials } from "../../data/content";

export default function TestimonialsSection() {
  if (testimonials.length === 0) return null;

  return (
    <PageSection id="testimonials" ariaLabelledby="testimonials-heading">
      <h2
        id="testimonials-heading"
        style={{ fontSize: "clamp(2rem, 4vw, 2.75rem)", marginBottom: "var(--space-6)" }}
      >
        Testimonials
      </h2>
      <div
        style={{
          display: "grid",
          gap: "var(--space-5)",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
        }}
      >
        {testimonials.map((t) => (
          <blockquote
            key={t.name}
            style={{
              margin: 0,
              padding: "var(--space-5)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-sm)",
            }}
          >
            <p style={{ margin: "0 0 var(--space-4)", fontStyle: "italic" }}>
              &ldquo;{t.quote}&rdquo;
            </p>
            <footer>
              <strong>{t.name}</strong>
              <span style={{ color: "var(--ink-muted)" }}>
                {" "}
                — {t.role}, {t.company}
              </span>
            </footer>
          </blockquote>
        ))}
      </div>
    </PageSection>
  );
}