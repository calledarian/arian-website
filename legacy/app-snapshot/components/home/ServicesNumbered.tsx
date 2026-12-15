import PageSection from "../ui/PageSection";
import { services } from "../../data/content";

export default function ServicesNumbered() {
  return (
    <PageSection id="services" ariaLabelledby="services-heading">
      <h2 id="services-heading" className="section-heading">
        What I build for businesses
      </h2>
      <ol style={{ listStyle: "none", margin: 0, padding: 0 }}>
        {services.map((item) => (
          <li key={item.num} className="service-row">
            <span className="service-row__num mono">{item.num}</span>
            <div>
              <h3 className="service-row__title">{item.title}</h3>
              <p className="service-row__desc">{item.description}</p>
              <p className="service-row__meta">
                For {item.audience.toLowerCase()} · {item.timeline}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </PageSection>
  );
}