type TwoColumnProps = {
  first: React.ReactNode;
  second: React.ReactNode;
  reverse?: boolean;
  className?: string;
  breakpoint?: "md" | "lg";
};

export default function TwoColumn({
  first,
  second,
  reverse = false,
  className = "",
  breakpoint = "md",
}: TwoColumnProps) {
  const bp = breakpoint === "lg" ? "lg" : "md";

  return (
    <div
      className={`grid grid-cols-1 items-start gap-6 ${bp}:grid-cols-2 ${bp}:gap-8 ${className}`.trim()}
    >
      <div className={reverse ? `${bp}:order-2` : undefined}>{first}</div>
      <div className={reverse ? `${bp}:order-1` : undefined}>{second}</div>
    </div>
  );
}