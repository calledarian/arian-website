import Image from "next/image";
import Link from "next/link";
import PageSection from "../ui/PageSection";
import TrustLogoStrip from "../TrustLogoStrip";
import { selectedWork } from "../../data/content";
import { isDraftMarker } from "../../utils/contentDisplay";

export default function SelectedWork() {
  return (
    <PageSection id="work" ariaLabelledby="work-heading">
      <h2 id="work-heading" className="section-heading">
        Selected work
      </h2>
      <div>
        {selectedWork.map((item, index) => {
          const imageFirst = index % 2 === 0;
          const summary = `${item.problem} ${item.built}`;

          const imageBlock = item.external ? (
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="work-shot"
              aria-label={item.name}
            >
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                priority={index < 2}
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: "cover" }}
              />
            </a>
          ) : (
            <Link href={item.href} className="work-shot" aria-label={item.name}>
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                priority={index < 2}
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: "cover" }}
              />
            </Link>
          );

          return (
            <article
              key={item.id}
              className={`work-row${imageFirst ? "" : " work-row--reverse"}`}
            >
              {imageBlock}
              <div>
                <h3 className="work-title">{item.name}</h3>
                <p className="work-summary">{summary}</p>
                <p className="work-tech mono">{item.tech.join(" · ")}</p>
                {item.relatedNote && item.relatedHref && (
                  <p className="work-summary" style={{ fontSize: "0.875rem" }}>
                    {item.relatedNote} —{" "}
                    <a
                      href={item.relatedHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-link"
                    >
                      {item.relatedHref.replace(/^https:\/\//, "").replace(/\/$/, "")}
                    </a>
                  </p>
                )}
                {!isDraftMarker(item.result) && (
                  <p style={{ fontSize: "0.875rem", margin: "0 0 var(--space-4)", color: "var(--ink-muted)" }}>
                    {item.result}
                  </p>
                )}
                <p style={{ margin: 0 }}>
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-link"
                    >
                      Visit site
                    </a>
                  ) : (
                    <Link href={item.href} className="inline-link">
                      Case study
                    </Link>
                  )}
                  {item.github && !isDraftMarker(item.github) && (
                    <>
                      {" · "}
                      <a
                        href={item.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-link"
                      >
                        GitHub
                      </a>
                    </>
                  )}
                </p>
              </div>
            </article>
          );
        })}
      </div>
      <div style={{ marginTop: "var(--space-8)" }}>
        <TrustLogoStrip />
      </div>
    </PageSection>
  );
}