import type { Metadata } from 'next';
import AboutPage from '@/components/pages/AboutPage';
import JsonLd from '@/components/JsonLd';
import { siteName } from '@/constants/site';
import { aboutFaqs } from '@/constants/faqs';
import { breadcrumbs, faqPage, webPage } from '@/lib/structuredData';

const title = 'About SETU Design Concepts | Pune design studio';
const description =
  'Meet SETU Design Concepts, a Pune studio led by two Principal Interior Designers, providing architecture, interior design and PMC across India.';

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: '/about-us',
  },
  openGraph: {
    title,
    description,
    url: '/about-us',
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

export default function AboutUsPage() {
  return (
    <>
      <JsonLd data={webPage('AboutPage', '/about-us', title, description)} />
      <JsonLd data={breadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'About us', path: '/about-us' },
      ])} />
      <JsonLd data={faqPage(aboutFaqs, '/about-us')} />
      <AboutPage />
    </>
  );
}
