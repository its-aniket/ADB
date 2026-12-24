import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import ServiceDetailPage from '@/components/pages/ServiceDetailPage';
import { serviceFaqs } from '@/constants/faqs';
import { getServicePage, servicePages, servicePath } from '@/constants/servicePages';
import { serviceGroups } from '@/constants/services';
import { siteName } from '@/constants/site';
import { breadcrumbs, faqPage, service } from '@/lib/structuredData';

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map(page => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getServicePage(slug);
  if (!page) notFound();

  const { title, description } = page;
  const path = servicePath(page.groupId);

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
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
}

export default async function ServiceRoutePage({ params }: PageProps) {
  const { slug } = await params;
  const page = getServicePage(slug);
  if (!page) notFound();

  const group = serviceGroups.find(item => item.id === page.groupId);
  if (!group) notFound();

  return (
    <>
      <JsonLd data={service(page, group)} />
      <JsonLd data={breadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
        { name: group.title, path: servicePath(group.id) },
      ])} />
      <JsonLd data={faqPage(serviceFaqs[group.id], servicePath(group.id))} />
      <ServiceDetailPage page={page} group={group} />
    </>
  );
}
