import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { CaseStudiesPage } from '@/components/pages/CaseStudyPage';
import { caseStudies, caseStudyImagePath } from '@/constants/caseStudies';
import { siteName } from '@/constants/site';
import { breadcrumbs, caseStudyCollection } from '@/lib/structuredData';

const title = 'Case studies | SETU Design Concepts';
const description = 'Explore SETU’s office case studies for Ador, Jabil and an advocates’ office, covering project management consultancy, interior design and build.';
const image = caseStudyImagePath(caseStudies[0], caseStudies[0].images[0]);

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/case-studies' },
  openGraph: { title, description, url: '/case-studies', siteName, type: 'website', locale: 'en_IN', images: [image] },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
};

export default function CaseStudiesRoute() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Case studies', path: '/case-studies' }])} />
      <JsonLd data={caseStudyCollection(title, description)} />
      <CaseStudiesPage />
    </>
  );
}
