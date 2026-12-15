import { ReactNode } from "react";
import Container from "./Container";

type Props = {
  id?: string;
  children: ReactNode;
  className?: string;
  ariaLabelledby?: string;
  variant?: "default" | "hero";
};

export default function PageSection({
  id,
  children,
  className = "",
  ariaLabelledby,
  variant = "default",
}: Props) {
  const sectionClass =
    variant === "hero" ? "page-section page-section--hero" : "page-section";

  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledby}
      className={`${sectionClass} ${className}`.trim()}
    >
      <Container>{children}</Container>
    </section>
  );
}