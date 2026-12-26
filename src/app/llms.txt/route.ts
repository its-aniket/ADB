import { caseStudies, caseStudyPath } from '@/constants/caseStudies';
import { aboutFaqs, generalFaqs, homeFaqs } from '@/constants/faqs';
import { servicePages, servicePath } from '@/constants/servicePages';
import { serviceGroups, servicesIntro } from '@/constants/services';
import { mainPhone, oneLineAddress, openingHours, siteName, siteUrl } from '@/constants/site';

export const dynamic = 'force-static';

export function GET(): Response {
  const pages = [
    {
      label: 'Home',
      url: siteUrl,
      description:
        'Overview of SETU Design Concepts across architecture, interior design, MEP coordination and project management consultancy.',
    },
    {
      label: 'About us',
      url: `${siteUrl}/about-us`,
      description:
        'Practice overview bringing architecture, interior design and project management consultancy together under one team.',
    },
    {
      label: 'Services',
      url: `${siteUrl}/services`,
      description:
        'Sixteen services across architecture, interior design, MEP coordination and project management consultancy, with a six-stage process.',
    },
  ];

  const serviceSections = servicePages.flatMap((page) => {
    const group = serviceGroups.find((entry) => entry.id === page.groupId);
    if (!group) return [];
    const items = group.services.map((service) => `  - ${service.title}`).join('\n');
    return [`- [${group.title}](${siteUrl}${servicePath(page.groupId)}): ${group.intro}\n${items}`];
  });

  const faqSections = [...homeFaqs, ...aboutFaqs, ...generalFaqs]
    .map((faq) => `### ${faq.question}\n${faq.answer}`)
    .join('\n\n');

  const body = [
    `# ${siteName}`,
    '',
    `> ${servicesIntro}`,
    '',
    '## Location and contact',
    '',
    `- Address: ${oneLineAddress}`,
    `- Opening hours: ${openingHours.label}`,
    `- Main phone: ${mainPhone} (Bhairavi Shevade, Principal Interior Designer)`,
    '- Areas served: clients across India from Pune.',
    '',
    '## Pages',
    '',
    ...pages.map((page) => `- [${page.label}](${page.url}): ${page.description}`),
    '',
    '## Services',
    '',
    ...serviceSections,
    '',
    '## Case studies',
    '',
    `- [Case studies](${siteUrl}/case-studies): Office projects and the scope of SETU’s work.`,
    ...caseStudies.map(study => `- [${study.title}](${siteUrl}${caseStudyPath(study.slug)}): ${study.summary}`),
    '',
    '## Common questions',
    '',
    faqSections,
    '',
  ].join('\n');

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
