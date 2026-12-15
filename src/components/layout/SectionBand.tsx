import SectionTitle from "@/components/minimal/SectionTitle";

type SectionBandProps = {
  heading: string;
  headingId?: string;
  railExtra?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
};

export default function SectionBand({
  heading,
  headingId,
  railExtra,
  children,
  className = "",
}: SectionBandProps) {
  return (
    <div
      className={`grid grid-cols-1 gap-6 lg:grid-cols-[minmax(9rem,11rem)_1fr] lg:gap-x-10 lg:gap-y-6 lg:items-start ${className}`.trim()}
    >
      <div>
        <SectionTitle id={headingId} align="left" showRule={false}>
          {heading}
        </SectionTitle>
        {railExtra ? <div className="mt-3">{railExtra}</div> : null}
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}