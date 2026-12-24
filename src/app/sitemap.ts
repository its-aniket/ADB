import type { MetadataRoute } from 'next';
import { servicePages, servicePath } from '@/constants/servicePages';
import { siteUrl } from '@/constants/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl },
    { url: `${siteUrl}/about-us` },
    { url: `${siteUrl}/services` },
    ...servicePages.map((page) => ({ url: `${siteUrl}${servicePath(page.groupId)}` })),
    { url: `${siteUrl}/contact-us` },
  ];
}
