import SiteContainer from "./SiteContainer";

export default function PageHeader({
  title,
  description,
  descriptionLines,
  align = "left",
  titleId,
}: {
  title: string;
  description?: string;
  descriptionLines?: string[];
  align?: "center" | "left";
  titleId?: string;
}) {
  const alignClass = align === "center" ? "text-center" : "text-left";
  const descClass = align === "center" ? "mx-auto max-w-xl" : "max-w-2xl";
  const lines = (descriptionLines ?? (description ? [description] : [])).filter(
    Boolean,
  );

  return (
    <div className="border-b border-border py-12 md:py-14">
      <SiteContainer>
        <header className={alignClass}>
          <h1
            id={titleId}
            className="text-[clamp(1.75rem,3vw,2.25rem)] font-medium tracking-tight text-foreground"
          >
            {title}
          </h1>
          {lines.length > 0 && (
            <div className={`mt-4 space-y-2 ${descClass}`}>
              {lines.map((line) => (
                <p
                  key={line}
                  className="text-base leading-relaxed text-muted-foreground md:text-lg"
                >
                  {line}
                </p>
              ))}
            </div>
          )}
        </header>
      </SiteContainer>
    </div>
  );
}