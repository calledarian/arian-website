import { notFound } from "next/navigation";

import CaseStudyView from "@/app/components/CaseStudyView";
import {
  getAllCaseStudySlugs,
  getCaseStudy,
} from "@/app/data/caseStudies";
import { pageMetadata } from "@/lib/seo";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllCaseStudySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return { title: "Work" };

  return pageMetadata({
    title: study.title,
    description: study.description,
    path: `/blog/${study.slug}`,
    ogType: "article",
  });
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  return (
    <CaseStudyView
      study={study}
      listPath="/blog"
      schemaPath={`/blog/${study.slug}`}
    />
  );
}