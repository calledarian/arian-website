import SiteContainer from "@/components/layout/SiteContainer";

type SectionShellProps = {
  id?: string;
  title: string;
  titleId?: string;
  children: React.ReactNode;
  className?: string;
  aside?: React.ReactNode;
  bordered?: boolean;
};

export default function SectionShell({
  id,
  title,
  titleId,
  children,
  className = "",
  aside,
  bordered = true,
}: SectionShellProps) {
  return (
    <section
      id={id}
      className={`py-16 md:py-20 ${bordered ? "border-t border-border" : ""} ${className}`.trim()}
    >
      <SiteContainer>
        <header className="mb-8 flex flex-wrap items-baseline justify-between gap-4 md:mb-10">
          <h2 id={titleId} className="text-[clamp(1.5rem,2.5vw,2rem)] font-medium">
            {title}
          </h2>
          {aside ? <div className="shrink-0 text-sm">{aside}</div> : null}
        </header>
        {children}
      </SiteContainer>
    </section>
  );
}