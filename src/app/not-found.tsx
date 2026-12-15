import Link from "next/link";

import PageHeader from "@/components/layout/PageHeader";
import SiteContainer from "@/components/layout/SiteContainer";

export default function NotFound() {
  return (
    <>
      <PageHeader title="Page not found" description="Try home, work, or contact." />
      <SiteContainer className="pb-16 pt-4">
        <p className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
          <Link href="/" className="inline-link">
            Home
          </Link>
          <Link href="/work" className="inline-link">
            Work
          </Link>
          <Link href="/contact" className="inline-link">
            Contact
          </Link>
        </p>
      </SiteContainer>
    </>
  );
}