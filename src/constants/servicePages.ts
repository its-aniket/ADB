import type { ServiceGroupId } from './services';

export type ServicePage = {
  groupId: ServiceGroupId;
  slug: string;
  navLabel: string;
  enquireLabel: string;
  title: string;
  description: string;
  heading: string;
  headingAccent: string;
};

export const servicePages: ServicePage[] = [
  {
    groupId: 'architecture',
    slug: 'architecture',
    navLabel: 'Architecture',
    enquireLabel: 'Enquire about architecture',
    title: 'Architecture Services in India | SETU Design Concepts',
    description:
      'Architecture services covering site feasibility, concept design, submission drawings, landscape layouts and good-for-construction drawings.',
    heading: 'Architecture services,',
    headingAccent: 'from site to drawings.',
  },
  {
    groupId: 'interiors',
    slug: 'interior-design',
    navLabel: 'Interior design',
    enquireLabel: 'Enquire about interior design',
    title: 'Interior Design & Turnkey Fit-Out | SETU Design Concepts',
    description:
      'Interior design covering space planning, 3D visualisation, detailed drawings, material selection, bills of quantities, tendering and turnkey fit-out.',
    heading: 'Interior design,',
    headingAccent: 'planned and delivered.',
  },
  {
    groupId: 'coordination',
    slug: 'mep-coordination',
    navLabel: 'MEP coordination',
    enquireLabel: 'Enquire about MEP coordination',
    title: 'MEP Coordination Services | SETU Design Concepts',
    description:
      'MEP coordination using combined services drawings and clash detection to align HVAC, electrical, ELV, plumbing, fire safety and waterproofing.',
    heading: 'MEP coordination,',
    headingAccent: 'before it reaches site.',
  },
  {
    groupId: 'pmc',
    slug: 'project-management-consultancy',
    navLabel: 'Project management (PMC)',
    enquireLabel: 'Enquire about PMC',
    title: 'Project Management Consultancy (PMC) | SETU',
    description:
      'Project management consultancy covering scheduling, budget control, quality inspections, site safety, progress reporting, testing and handover.',
    heading: 'Project management consultancy,',
    headingAccent: 'through to handover.',
  },
];

export function getServicePage(slug: string): ServicePage | undefined {
  return servicePages.find((page) => page.slug === slug);
}

export function servicePath(groupId: ServiceGroupId): string {
  const page = servicePages.find((entry) => entry.groupId === groupId);
  return page ? `/services/${page.slug}` : '/services';
}
