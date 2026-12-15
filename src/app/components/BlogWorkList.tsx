import SelectedWorkShowcase from "./work/SelectedWorkShowcase";
import { pageIntros } from "../data/content";
import PageHeader from "@/components/layout/PageHeader";
import SiteContainer from "@/components/layout/SiteContainer";

export default function BlogWorkList() {
  return (
    <>
      <PageHeader
        titleId="blog-work-heading"
        title="Selected work"
        description={pageIntros.work}
      />
      <section id="work" aria-labelledby="blog-work-heading" className="py-16 md:py-20">
        <SiteContainer>
          <SelectedWorkShowcase />
        </SiteContainer>
      </section>
    </>
  );
}