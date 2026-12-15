import { notFound } from "next/navigation";
import type { Metadata } from "next";
import CaseStudyView from "@/app/components/CaseStudyView";
import {
  getAllCaseStudySlugs,
  getCaseStudy,
} from "@/app/data/caseStudies";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllCaseStudySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return { title: "Work" };

  return {
    title: study.title,
    description: study.description,
    alternates: { canonical: `/blog/${study.slug}` },
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  return <CaseStudyView study={study} />;
}
