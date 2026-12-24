import type { Metadata } from 'next';
import ContactPage from '@/components/pages/ContactPage';
import JsonLd from '@/components/JsonLd';
import { siteName } from '@/constants/site';
import { breadcrumbs, webPage } from '@/lib/structuredData';

const title = 'Contact SETU Design Concepts | Start Your Project';
const description = 'Talk to SETU Design Concepts about your architecture, interior design or project management needs. Send an enquiry or call the studio directly.';

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: '/contact-us',
  },
  openGraph: {
    title,
    description,
    url: '/contact-us',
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

export default function ContactUsPage() {
  return (
    <>
      <JsonLd data={webPage('ContactPage', '/contact-us', title, description)} />
      <JsonLd data={breadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'Contact us', path: '/contact-us' },
      ])} />
      <ContactPage />
    </>
  );
}
