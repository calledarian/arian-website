export default function SectionTitle({
  children,
  className = "",
  align = "left",
  showRule = true,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  align?: "center" | "left";
  showRule?: boolean;
  id?: string;
}) {
  const alignClass = align === "center" ? "text-center" : "text-left";
  const ruleClass =
    align === "center" ? "mx-auto w-full max-w-md" : "w-full";

  return (
    <header className={`mb-6 lg:mb-0 ${alignClass} ${className}`.trim()}>
      <h2
        id={id}
        className="text-sm font-semibold uppercase tracking-[0.2em] text-accent"
      >
        {children}
      </h2>
      {showRule ? (
        <hr className={`mt-4 border-border ${ruleClass}`} />
      ) : null}
    </header>
  );
}