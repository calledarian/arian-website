import SiteContainer from "./SiteContainer";

type SectionProps = {
  id?: string;
  children: React.ReactNode;
  className?: string;
  ariaLabelledby?: string;
  variant?: "default" | "hero";
};

export default function Section({
  id,
  children,
  className = "",
  ariaLabelledby,
  variant = "default",
}: SectionProps) {
  const pad = variant === "hero" ? "py-12 md:py-16" : "py-16 md:py-20";

  return (
    <section id={id} aria-labelledby={ariaLabelledby} className={`${pad} ${className}`.trim()}>
      <SiteContainer>{children}</SiteContainer>
    </section>
  );
}