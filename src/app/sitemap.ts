import type { MetadataRoute } from 'next';
import { caseStudies, caseStudyPath } from '@/constants/caseStudies';
import { servicePages, servicePath } from '@/constants/servicePages';
import { siteUrl } from '@/constants/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl },
    { url: `${siteUrl}/about-us` },
    { url: `${siteUrl}/services` },
    { url: `${siteUrl}/case-studies` },
    ...caseStudies.map(study => ({ url: `${siteUrl}${caseStudyPath(study.slug)}` })),
    ...servicePages.map((page) => ({ url: `${siteUrl}${servicePath(page.groupId)}` })),
  ];
}
