import type { Metadata } from 'next';
import AboutPage from '@/components/pages/AboutPage';
import JsonLd from '@/components/JsonLd';
import { siteName } from '@/constants/site';
import { breadcrumbs, webPage } from '@/lib/structuredData';

const title = 'About SETU Design Concepts | Architecture & Interiors Studio';
const description =
  'Meet the studio behind SETU Design Concepts, bringing architecture, interior design and project management together with one accountable team.';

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
      <AboutPage />
    </>
  );
}
