export default function TagPill({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-sm border border-border bg-card px-2.5 py-1 text-sm text-foreground ${className}`.trim()}
    >
      {children}
    </span>
  );
}