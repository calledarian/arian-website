"use client";

import { useActionState } from "react";
import PageSection from "../ui/PageSection";
import { ButtonSubmit } from "../ui/Button";
import { contact } from "../../data/content";
import { submitContact, type ContactFormState } from "../../actions/contact";

const initial: ContactFormState = { ok: false, message: "" };

const fieldStyle: React.CSSProperties = {
  width: "100%",
  padding: "0.75rem",
  border: "1px solid var(--border)",
  borderRadius: "var(--radius-sm)",
  fontFamily: "var(--font-body)",
  fontSize: "1rem",
  background: "var(--bg)",
  color: "var(--ink)",
};

export default function ContactSection() {
  const [state, action, pending] = useActionState(submitContact, initial);

  const bookingHref = contact.bookingUrl || "/#contact";
  const emailHref = `mailto:${contact.email}`;

  return (
    <PageSection id="contact" ariaLabelledby="contact-heading">
      <h2 id="contact-heading" className="section-heading">
        {contact.heading}
      </h2>
      <p className="lede" style={{ marginBottom: "var(--space-6)" }}>
        {contact.intro}
      </p>

      <div className="contact-layout" style={{ display: "grid", gap: "var(--space-8)" }}>
        <style>{`
          @media (min-width: 768px) {
            .contact-layout { grid-template-columns: 1.2fr 0.8fr; align-items: start; }
          }
        `}</style>
        <form action={action}>
          {state.message && (
            <p
              role="status"
              style={{
                padding: "var(--space-3)",
                marginBottom: "var(--space-4)",
                border: `1px solid ${state.ok ? "var(--border)" : "var(--accent)"}`,
                background: state.ok ? "transparent" : "rgba(194, 65, 12, 0.08)",
              }}
            >
              {state.message}
            </p>
          )}
          <label style={{ display: "block", marginBottom: "var(--space-4)" }}>
            <span style={{ display: "block", marginBottom: "var(--space-2)", fontWeight: 500 }}>
              Name
            </span>
            <input name="name" type="text" required autoComplete="name" style={fieldStyle} />
          </label>
          <label style={{ display: "block", marginBottom: "var(--space-4)" }}>
            <span style={{ display: "block", marginBottom: "var(--space-2)", fontWeight: 500 }}>
              Email
            </span>
            <input name="email" type="email" required autoComplete="email" style={fieldStyle} />
          </label>
          <label style={{ display: "block", marginBottom: "var(--space-4)" }}>
            <span style={{ display: "block", marginBottom: "var(--space-2)", fontWeight: 500 }}>
              What do you need?
            </span>
            <textarea name="need" required rows={5} style={{ ...fieldStyle, resize: "vertical" }} />
          </label>
          <label style={{ display: "block", marginBottom: "var(--space-5)" }}>
            <span style={{ display: "block", marginBottom: "var(--space-2)", fontWeight: 500 }}>
              Budget
            </span>
            <select name="budget" defaultValue={contact.budgetOptions[0]} style={fieldStyle}>
              {contact.budgetOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </label>
          <ButtonSubmit disabled={pending}>{pending ? "Sending…" : "Send message"}</ButtonSubmit>
        </form>

        <aside>
          <h3 style={{ fontSize: "1.125rem", marginBottom: "var(--space-4)" }}>Other ways to reach me</h3>
          <ul style={{ listStyle: "none", margin: 0, padding: 0, lineHeight: 2 }}>
            <li>
              <a href={bookingHref} className="inline-link">
                {contact.bookingLabel}
              </a>
            </li>
            <li>
              <a href={emailHref} className="inline-link">
                {contact.email}
              </a>
            </li>
            <li>
              <a
                href={contact.telegram.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                {contact.telegram.label}
              </a>
            </li>
            <li>
              <a
                href={contact.github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                {contact.github.label}
              </a>
            </li>
            <li>
              <a
                href={contact.linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                {contact.linkedin.label}
              </a>
            </li>
          </ul>
        </aside>
      </div>
    </PageSection>
  );
}