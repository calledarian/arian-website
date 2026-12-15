import Link from "next/link";

import { services } from "../../data/content";
import SectionShell from "@/components/ui/SectionShell";
import { getServiceSlugForTitle } from "@/data/service-pages";

export default function ServicesNumbered() {
  return (
    <SectionShell id="specialties" title="Specialties">
      <ol className="max-w-3xl list-none space-y-0 p-0">
        {services.map((item) => {
          const slug = getServiceSlugForTitle(item.title);
          return (
            <li key={item.num} className="border-t border-border py-6 first:border-t-0 first:pt-0">
              <h3 className="text-base font-medium leading-snug">
                <span className="mr-2 font-mono-label font-normal">{item.num}</span>
                <Link href={`/services/${slug}`} className="inline-link">
                  {item.title}
                </Link>
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{item.description}</p>
            </li>
          );
        })}
      </ol>
    </SectionShell>
  );
}