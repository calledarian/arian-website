import { pageIntros, site } from "@/app/data/content";
import PageHeader from "@/components/layout/PageHeader";
import SiteContainer from "@/components/layout/SiteContainer";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy",
  description: `Privacy policy for ${site.name} — how contact form and site analytics data is handled.`,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHeader title="Privacy policy" description={pageIntros.privacy} />
      <section className="pb-20 pt-10">
        <SiteContainer>
          <article className="panel max-w-2xl p-6 text-sm leading-relaxed text-muted-foreground">
            <p>
              This site is operated by {site.name}. If you email me, I use your message to respond to
              your inquiry.
            </p>
            <p className="mt-4">
              If Google Analytics is enabled, anonymous usage data may be collected through cookies
              managed by Google.
            </p>
            <p className="mt-4">
              I do not sell your personal information. To request access or deletion of data, email{" "}
              <a href="mailto:arian@cheddybytes.com" className="inline-link text-foreground">
                arian@cheddybytes.com
              </a>
              .
            </p>
          </article>
        </SiteContainer>
      </section>
    </>
  );
}