import Image from "next/image";
import Link from "next/link";
import PageSection from "./ui/PageSection";
import { WORK_ITEMS } from "../data/work";

export default function BlogWorkList() {
  return (
    <PageSection id="work" ariaLabelledby="blog-work-heading">
      <h1 id="blog-work-heading" className="section-heading">
        Selected work
      </h1>
      <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
        {WORK_ITEMS.map((item) => (
          <li
            key={item.id}
            style={{
              borderTop: "1px solid var(--border)",
              padding: "var(--space-5) 0",
            }}
          >
            <Link
              href={item.href}
              className="blog-work-item"
              style={{
                display: "grid",
                gap: "var(--space-5)",
                textDecoration: "none",
                color: "inherit",
                gridTemplateColumns: "1fr",
              }}
            >
              <style>{`
                @media (min-width: 640px) {
                  .blog-work-item { grid-template-columns: minmax(200px, 280px) 1fr; align-items: start; }
                }
              `}</style>
              <span className="blog-work-shot">
                <Image
                  src={item.thumbnail}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, 280px"
                  style={{ objectFit: "cover" }}
                />
              </span>
              <div>
                <span className="mono" style={{ fontSize: "0.75rem", color: "var(--ink-muted)" }}>
                  {item.tag}
                </span>
                <h2 style={{ fontSize: "1.35rem", margin: "var(--space-2) 0", fontWeight: 500 }}>
                  {item.title}
                </h2>
                <p style={{ margin: 0, color: "var(--ink-muted)" }}>{item.description}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </PageSection>
  );
}