import type { ServiceGroupId } from './services';

export type CaseStudyImage = {
  file: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

export type CaseStudy = {
  slug: string;
  title: string;
  description: string;
  summary: string;
  client: string;
  type: string;
  role: string;
  scope: string[];
  brief: string;
  work: string;
  delivered: string;
  service: ServiceGroupId;
  images: CaseStudyImage[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'ador-office-fit-out-pmc',
    title: 'Ador Power House office fit-out',
    description: 'SETU provided project management consultancy for Ador’s two-floor office fit-out, coordinating civil, interior and building services works.',
    summary: 'SETU Design Concepts provided project management consultancy for the Ador Power House office fit-out across two floors. Its role covered civil and interior execution, quality control, building services coordination, vendor management and progress reporting.',
    client: 'Ador',
    type: 'Office fit-out across two floors',
    role: 'Project management consultancy (PMC)',
    scope: [
      'Civil and interior execution and quality control',
      'HVAC coordination and installation supervision',
      'Electrical planning and coordination',
      'Fire-fighting system coordination',
      'Windows vendor management',
      'Waterproofing execution monitoring',
      'Modular furniture manufacturing and installation',
    ],
    brief: 'The office fit-out required coordination of civil and interior works, technical services and vendors across two floors.',
    work: 'SETU tracked progress by floor and by trade, coordinated the work of the service disciplines and monitored execution quality. The team recorded fire-fighting hydro tests, electrical continuity tests and HVAC pressure tests.',
    delivered: 'SETU produced regular progress reports covering floor-wise and trade-wise progress, recorded tests and set out priorities and milestones for the work.',
    service: 'pmc',
    images: [
      { file: 'site.webp', width: 400, height: 187, alt: 'Office site with metal partition framing, timber panels and exposed overhead ductwork', caption: 'From SETU’s project board: partition framing and overhead building services' },
      { file: 'partition-framing.webp', width: 105, height: 125, alt: 'Metal wall framing with timber panels and overhead pipework', caption: 'Partition framing' },
      { file: 'flooring.webp', width: 112, height: 125, alt: 'Worker laying floor tiles in an open office space', caption: 'Flooring installation' },
      { file: 'column-framing.webp', width: 113, height: 125, alt: 'Metal framing around a column beside a window', caption: 'Column framing and services' },
      { file: 'mep.webp', width: 112, height: 125, alt: 'Yellow insulation panels behind a metal frame with exposed services above', caption: 'MEP and electrical coordination' },
    ],
  },
  {
    slug: 'jabil-office-interior-design',
    title: 'Jabil office interiors',
    description: 'SETU developed space plans, interior design views, material selections and technical drawings for Jabil’s office interiors.',
    summary: 'SETU Design Concepts provided interior design and technical documentation for Jabil’s office interiors. The design covered workstations, reception, meeting and discussion rooms, with a brand-led feature wall and coordinated material selections.',
    client: 'Jabil',
    type: 'Office interiors',
    role: 'Interior design and technical documentation',
    scope: [
      'Space planning for workstations, reception, meeting and discussion rooms',
      'Brand-led feature wall and material and finish selection',
      'Floor plan, reflected ceiling plan, elevations and section',
      'Workstation, glass partition, ceiling and pantry cabinet detail drawings',
    ],
    brief: 'The design brief included work and meeting spaces, a reception area and a feature wall reflecting the client’s brand identity.',
    work: 'SETU developed the space plans and design views, selecting brand blue wall paint, wood laminate or veneer, vitrified tile flooring, ACP and gypsum ceiling finishes, linear lighting and downlights, grey furniture fabric and planting.',
    delivered: 'The technical documentation included a floor plan, reflected ceiling plan, elevations and section, along with detail drawings for the workstations, glass partitions, ceiling and pantry cabinet.',
    service: 'interiors',
    images: [
      { file: 'workstations.webp', width: 561, height: 294, alt: 'Design view of Jabil workstations with timber desks, blue wall panels and a branded feature wall', caption: 'Design view: workstation area' },
      { file: 'reception.webp', width: 130, height: 114, alt: 'Design view of a timber and white reception counter with Jabil branding', caption: 'Design view: reception' },
      { file: 'floor-plan.webp', width: 275, height: 169, alt: 'Floor plan showing workstations, reception, meeting and discussion rooms', caption: 'Floor plan' },
      { file: 'ceiling-plan.webp', width: 200, height: 155, alt: 'Reflected ceiling plan showing lighting and air-conditioning positions', caption: 'Reflected ceiling plan' },
      { file: 'feature-wall.webp', width: 229, height: 69, alt: 'Elevation drawing of a branded wall with blue panels and timber detailing', caption: 'Feature wall elevation' },
      { file: 'section.webp', width: 263, height: 172, alt: 'Section drawing through the workstation, false ceiling and air-conditioning duct', caption: 'Interior section' },
    ],
  },
  {
    slug: 'advocates-office-interior-design-build',
    title: "Advocates' office, designed and built",
    description: 'SETU designed and built an advocates’ office, including reception, workstations, timber and glass partitions, cabins and library storage.',
    summary: 'SETU Design Concepts designed and built an advocates’ office, from space planning and technical documentation through on-site execution and handover. The interiors include reception and waiting areas, open workstations, cabins and library storage.',
    client: "Advocates' office (name withheld)",
    type: 'Office interiors',
    role: 'Interior design and build',
    scope: [
      'Space planning and 3D design views',
      'Technical drawings and bill of quantities (BOQ)',
      'Material and finish selection',
      'On-site execution and handover',
    ],
    brief: 'The office called for reception and waiting areas, open workstations with overhead storage, cabins and library storage.',
    work: 'SETU developed the space plan, 3D design views, technical drawings and BOQ. The material selections included wood veneer panelling, laminate cabinets, blue fabric panels, vitrified tile flooring, aqua sofa fabric and black metal details.',
    delivered: 'SETU executed and handed over the interiors, including the reception and waiting area, open workstations with overhead storage, timber and glass partition with hanging planters, cabins and library storage.',
    service: 'interiors',
    images: [
      { file: 'partition.webp', width: 960, height: 1280, alt: 'Timber and glass partition with hanging planters beside office workstations and an aqua sofa', caption: 'Timber and glass partition with hanging planters' },
      { file: 'reception.webp', width: 960, height: 1280, alt: 'Timber reception counter beside a planted corner and wood panelling', caption: 'Reception counter' },
      { file: 'waiting.webp', width: 720, height: 1280, alt: 'Aqua upholstered sofa against wood veneer wall panelling beneath a staircase', caption: 'Waiting area' },
      { file: 'cabin.webp', width: 1254, height: 1254, alt: 'Private office cabin with a large desk, timber panelling and an illuminated display niche', caption: 'Office cabin' },
      { file: 'meeting.webp', width: 960, height: 1280, alt: 'Office cabin with white desk, task chairs and wooden wall panelling', caption: 'Cabin seating and finishes' },
      { file: 'library.webp', width: 960, height: 1280, alt: 'Glazed timber library cabinets with books beside a white table and chairs', caption: 'Library storage' },
      { file: 'layout-plan.webp', width: 243, height: 268, alt: 'Layout plan showing workstations, storage and waiting seats', caption: 'Layout plan' },
      { file: 'partition-detail.webp', width: 136, height: 163, alt: 'Section detail of the timber-framed glass partition with laminate and storage', caption: 'Partition detail drawing' },
    ],
  },
];

export function caseStudyPath(slug: string): string {
  return `/case-studies/${slug}`;
}

export function caseStudyImagePath(study: CaseStudy, image: CaseStudyImage): string {
  return `/images/case-studies/${study.slug}/${image.file}`;
}

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find(study => study.slug === slug);
}
