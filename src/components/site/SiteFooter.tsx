import Link from "next/link";

import { footer, site } from "@/app/data/content";
import SiteContainer from "@/components/layout/SiteContainer";

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-6 md:py-8">
      <SiteContainer>
        <div className="flex flex-nowrap items-center justify-between gap-2 sm:gap-6">
          <nav aria-label="Footer" className="min-w-0">
            <ul className="m-0 flex list-none flex-nowrap gap-2 p-0 sm:gap-5">
              {footer.links.map(({ label, href }) => (
                <li key={href} className="shrink-0">
                  <Link
                    href={href}
                    className="font-mono text-[0.6875rem] text-muted-foreground no-underline hover:text-foreground sm:text-[0.8125rem]"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="m-0 shrink-0 whitespace-nowrap font-mono text-[0.6875rem] text-muted-foreground sm:text-xs">
            © {year} {site.name}
          </p>
        </div>
      </SiteContainer>
    </footer>
  );
}