export default function NotebookBox({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`panel rounded-sm p-6 md:p-8 ${className}`.trim()}
    >
      {children}
    </div>
  );
}