import type { Metadata } from 'next';
import HomePage from '@/components/pages/HomePage';
import JsonLd from '@/components/JsonLd';
import { homeFaqs } from '@/constants/faqs';
import { homeDescription, homeTitle } from '@/constants/site';
import { faqPage } from '@/lib/structuredData';

export const metadata: Metadata = {
  title: homeTitle,
  description: homeDescription,
  alternates: {
    canonical: '/',
  },
};

export default function Home() {
  return (
    <>
      <JsonLd data={faqPage(homeFaqs, '/')} />
      <HomePage />
    </>
  );
}
