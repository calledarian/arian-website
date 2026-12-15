import Link from "next/link";
import Container from "../components/ui/Container";
import { footer, site } from "../data/content";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="site-footer"
      style={{
        paddingTop: "var(--space-8)",
        paddingBottom: "var(--space-8)",
        borderTop: "1px solid var(--border)",
      }}
    >
      <Container>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "var(--space-5)",
          }}
        >
          <p style={{ margin: 0, fontWeight: 500 }}>
            {site.name}
          </p>
          <nav aria-label="Footer">
            <ul
              style={{
                listStyle: "none",
                margin: 0,
                padding: 0,
                display: "flex",
                flexWrap: "wrap",
                gap: "var(--space-5)",
              }}
            >
              {footer.links.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="mono"
                    style={{ fontSize: "0.8125rem", color: "var(--ink-muted)", textDecoration: "none" }}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p
          className="mono"
          style={{ marginTop: "var(--space-6)", fontSize: "0.75rem", color: "var(--ink-muted)" }}
        >
          © {year} {site.name}
        </p>
      </Container>
    </footer>
  );
}