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
    title: 'Architecture Services in Pune | SETU Design Concepts',
    description:
      'Architecture services from Pune covering site feasibility, concept design, submission drawings, landscape layouts and good-for-construction drawings.',
    heading: 'Architecture services,',
    headingAccent: 'from site to drawings.',
  },
  {
    groupId: 'interiors',
    slug: 'interior-design',
    navLabel: 'Interior design',
    enquireLabel: 'Enquire about interior design',
    title: 'Interior Design & Turnkey Fit-Out in Pune | SETU',
    description:
      'Interior design from Pune covering space planning, 3D views, detailed drawings, material selection, bills of quantities, tendering and turnkey fit-out.',
    heading: 'Interior design,',
    headingAccent: 'planned and delivered.',
  },
  {
    groupId: 'coordination',
    slug: 'mep-coordination',
    navLabel: 'MEP coordination',
    enquireLabel: 'Enquire about MEP coordination',
    title: 'MEP Coordination Services in Pune | SETU Design Concepts',
    description:
      'MEP coordination from Pune using combined services drawings and clash detection to align HVAC, electrical, ELV, plumbing and fire safety.',
    heading: 'MEP coordination,',
    headingAccent: 'before it reaches site.',
  },
  {
    groupId: 'pmc',
    slug: 'project-management-consultancy',
    navLabel: 'Project management (PMC)',
    enquireLabel: 'Enquire about PMC',
    title: 'Project Management Consultancy (PMC) in Pune | SETU',
    description:
      'PMC services from Pune covering scheduling, budget control, quality inspections, site safety, progress reporting, testing and handover.',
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
