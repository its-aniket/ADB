import { generalFaqs } from '@/constants/faqs';
import { servicePages, servicePath } from '@/constants/servicePages';
import { serviceGroups, servicesIntro } from '@/constants/services';
import { siteName, siteUrl } from '@/constants/site';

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
    {
      label: 'Contact us',
      url: `${siteUrl}/contact-us`,
      description:
        'Project enquiry form and phone numbers to share your space, location and what you have in mind.',
    },
  ];

  const serviceSections = servicePages.flatMap((page) => {
    const group = serviceGroups.find((entry) => entry.id === page.groupId);
    if (!group) return [];
    const items = group.services.map((service) => `  - ${service.title}`).join('\n');
    return [`- [${group.title}](${siteUrl}${servicePath(page.groupId)}): ${group.intro}\n${items}`];
  });

  const faqSections = generalFaqs
    .map((faq) => `### ${faq.question}\n${faq.answer}`)
    .join('\n\n');

  const body = [
    `# ${siteName}`,
    '',
    `> ${servicesIntro}`,
    '',
    '## Pages',
    '',
    ...pages.map((page) => `- [${page.label}](${page.url}): ${page.description}`),
    '',
    '## Services',
    '',
    ...serviceSections,
    '',
    '## Common questions',
    '',
    faqSections,
    '',
    '## Contact',
    '',
    `- [Contact us](${siteUrl}/contact-us): Submit a project enquiry with your space, location and what you have in mind.`,
    '- Phone: +91 98231 31050',
    '- Phone: +91 93079 28110',
    '',
  ].join('\n');

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
