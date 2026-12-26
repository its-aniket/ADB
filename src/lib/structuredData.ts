import { caseStudies, caseStudyImagePath, caseStudyPath, type CaseStudy } from '@/constants/caseStudies';
import type { Faq } from '@/constants/faqs';
import { servicePages, servicePath, type ServicePage } from '@/constants/servicePages';
import { serviceGroups, type ServiceGroup } from '@/constants/services';
import { address, mainPhone, openingHours, secondaryPhone, siteName, siteUrl, socialLinks } from '@/constants/site';

const context = 'https://schema.org';
const organizationId = `${siteUrl}/#organization`;
const websiteId = `${siteUrl}/#website`;
const phones = [mainPhone, secondaryPhone];

export function siteGraph() {
  return {
    '@context': context,
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': organizationId,
        name: siteName,
        url: siteUrl,
        image: `${siteUrl}/opengraph-image`,
        logo: `${siteUrl}/apple-icon`,
        description: 'Architecture, interior design and project management consultancy studio in Kothrud, Pune, serving clients across India.',
        address: { '@type': 'PostalAddress', ...address },
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: openingHours.days.map(day => `${context}/${day}`),
          opens: openingHours.opens,
          closes: openingHours.closes,
        },
        telephone: mainPhone,
        areaServed: [
          { '@type': 'City', name: 'Pune' },
          { '@type': 'Country', name: 'India' },
        ],
        ...(socialLinks.length > 0 ? { sameAs: socialLinks } : {}),
        contactPoint: phones.map(telephone => ({
          '@type': 'ContactPoint',
          telephone,
          contactType: 'customer enquiries',
        })),
        employee: ['Prajakta Kulkarni', 'Bhairavi Shevade'].map(name => ({
          '@type': 'Person',
          '@id': `${siteUrl}/#${name.toLowerCase().replace(/ /g, '-')}`,
          name,
          jobTitle: 'Principal Interior Designer',
        })),
        knowsAbout: serviceGroups.flatMap(group => group.services.map(item => item.title)),
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          '@id': `${siteUrl}/#service-catalog`,
          name: 'Services',
          itemListElement: servicePages.map(page => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              '@id': `${siteUrl}${servicePath(page.groupId)}#service`,
              name: serviceGroups.find(group => group.id === page.groupId)?.title ?? page.title,
              description: page.description,
              url: `${siteUrl}${servicePath(page.groupId)}`,
            },
          })),
        },
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        name: siteName,
        url: siteUrl,
        publisher: { '@id': organizationId },
        inLanguage: 'en-IN',
      },
    ],
  };
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    '@context': context,
    '@type': 'BreadcrumbList',
    '@id': `${siteUrl}${items[items.length - 1].path}#breadcrumbs`,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}

export function faqPage(faqs: Faq[], path = '/services') {
  return {
    '@context': context,
    '@type': 'FAQPage',
    '@id': `${siteUrl}${path}#faq`,
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function service(page: ServicePage, group: ServiceGroup) {
  const url = `${siteUrl}${servicePath(page.groupId)}`;

  return {
    '@context': context,
    '@type': 'Service',
    '@id': `${url}#service`,
    name: group.title,
    description: page.description,
    url,
    provider: { '@id': organizationId },
    areaServed: { '@type': 'Country', name: 'India' },
    serviceType: group.title,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      '@id': `${url}#service-catalog`,
      name: group.title,
      itemListElement: group.services.map(item => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          '@id': `${url}#service-${item.number}`,
          name: item.title,
          description: item.summary,
        },
      })),
    },
  };
}

export function webPage(type: 'AboutPage', path: string, name: string, description: string) {
  const url = `${siteUrl}${path}`;

  return {
    '@context': context,
    '@type': type,
    '@id': `${url}#webpage`,
    url,
    name,
    description,
    isPartOf: { '@id': websiteId },
    about: { '@id': organizationId },
    inLanguage: 'en-IN',
  };
}

export function caseStudyWork(study: CaseStudy) {
  const url = `${siteUrl}${caseStudyPath(study.slug)}`;
  return {
    '@context': context,
    '@type': 'CreativeWork',
    '@id': `${url}#case-study`,
    url,
    name: study.title,
    description: study.summary,
    about: { '@id': organizationId },
    creator: { '@id': organizationId },
    inLanguage: 'en-IN',
    image: study.images.map(image => ({
      '@type': 'ImageObject',
      contentUrl: `${siteUrl}${caseStudyImagePath(study, image)}`,
      caption: image.caption,
      width: image.width,
      height: image.height,
    })),
  };
}

export function caseStudyCollection(name: string, description: string) {
  const url = `${siteUrl}/case-studies`;
  return {
    '@context': context,
    '@type': 'CollectionPage',
    '@id': `${url}#webpage`,
    url,
    name,
    description,
    isPartOf: { '@id': websiteId },
    about: { '@id': organizationId },
    inLanguage: 'en-IN',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: caseStudies.map((study, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: study.title,
        url: `${siteUrl}${caseStudyPath(study.slug)}`,
      })),
    },
  };
}
