import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import CaseStudyPage from '@/components/pages/CaseStudyPage';
import { caseStudies, caseStudyImagePath, caseStudyPath, getCaseStudy } from '@/constants/caseStudies';
import { siteName } from '@/constants/site';
import { breadcrumbs, caseStudyWork } from '@/lib/structuredData';

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map(study => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const title = `${study.title} | SETU`;
  const { description } = study;
  const path = caseStudyPath(slug);
  const image = study.images[0];
  const images = [{ url: caseStudyImagePath(study, image), width: image.width, height: image.height, alt: image.alt }];

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName, type: 'article', locale: 'en_IN', images },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}

export default async function CaseStudyRoute({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  return (
    <>
      <JsonLd data={breadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'Case studies', path: '/case-studies' },
        { name: study.title, path: caseStudyPath(slug) },
      ])} />
      <JsonLd data={caseStudyWork(study)} />
      <CaseStudyPage study={study} />
    </>
  );
}
