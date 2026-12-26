import type { Metadata } from 'next';
import ServicesPage from '@/components/pages/ServicesPage';
import JsonLd from '@/components/JsonLd';
import { generalFaqs } from '@/constants/faqs';
import { siteName } from '@/constants/site';
import { breadcrumbs, faqPage } from '@/lib/structuredData';

const title = 'Architecture, Interiors & PMC Services in Pune | SETU';
const description =
  'Explore architecture, interior design, MEP coordination and PMC services from SETU in Pune, with individual services or a combined design and build scope.';

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    title,
    description,
    url: '/services',
    siteName,
    type: 'website',
    locale: 'en_IN',
    images: ['/opengraph-image'],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/twitter-image'],
  },
};

export default function ServicesRoutePage() {
  return (
    <>
      <JsonLd data={breadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
      ])} />
      <JsonLd data={faqPage(generalFaqs)} />
      <ServicesPage />
    </>
  );
}
