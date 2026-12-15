export default function SiteContainer({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1100px] px-5 md:px-8 ${className}`.trim()}>
      {children}
    </div>
  );
}