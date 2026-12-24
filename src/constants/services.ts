export type ServicePoint = { label: string; text: string };

export type Service = {
  number: string;
  title: string;
  summary: string;
  points: ServicePoint[];
};

export type ServiceGroupId = 'architecture' | 'interiors' | 'coordination' | 'pmc';

export type ServiceGroup = {
  id: ServiceGroupId;
  letter: 'A' | 'B' | 'C' | 'D';
  title: string;
  shortTitle: string;
  intro: string;
  deliverables: string[];
  image: string;
  imageAlt: string;
  services: Service[];
};

export type ProcessStage = {
  number: string;
  title: string;
  text: string;
  services: string[];
};

export const servicesIntro: string =
  'SETU Design Concepts is an integrated architecture, interior design and project management consultancy (PMC) practice. We take a project from site analysis and concept design through good-for-construction (GFC) drawings, tendering and execution to testing, commissioning and handover, with one team accountable at every stage.';

export const servicesBenefits: ServicePoint[] = [
  {
    label: 'Single-point responsibility',
    text: 'design, MEP coordination and site execution are managed under one contract, removing gaps between consultants and contractors.',
  },
  {
    label: 'Coordinated GFC drawings',
    text: 'architectural, interior and MEP drawings are cross-checked through combined services drawings (CSD) before release to site.',
  },
  {
    label: 'Buildability and value engineering',
    text: 'designs are reviewed for constructability, cost and programme before tendering.',
  },
  {
    label: 'Time, cost and quality control',
    text: 'baseline schedules, budget tracking, QA/QC inspections and regular progress reports keep the project on track.',
  },
  {
    label: 'Transparent reporting',
    text: 'daily, weekly and monthly progress reports (DPR, WPR, MPR), with delay analysis and recovery plans when needed.',
  },
];

export const serviceGroups: ServiceGroup[] = [
  {
    id: 'architecture',
    letter: 'A',
    title: 'Architecture',
    shortTitle: 'Architecture',
    intro:
      'Buildings shaped by their site, climate and the people who use them, from the first feasibility study to a complete set of good-for-construction drawings.',
    deliverables: [
      'Feasibility report',
      'Concept presentation and 3D views',
      'Submission drawings for approval',
      'Architectural GFC drawing set',
      'Façade and landscape drawings',
    ],
    image: '/images/services/architecture.webp',
    imageAlt: 'Pencil and watercolour sketch of a terraced building with its site and sun path',
    services: [
      {
        number: '01',
        title: 'Site analysis and feasibility study',
        summary: 'The pre-design stage: what the site allows and what the project needs.',
        points: [
          {
            label: 'Brief and requirements',
            text: 'client brief, space programme, area requirements, budget and timeline.',
          },
          {
            label: 'Site survey and analysis',
            text: 'topographical survey review, site context, access and approach roads, surrounding land use, existing trees and services.',
          },
          {
            label: 'Climate study',
            text: 'solar path analysis (east morning sun, harsh west sun), prevailing wind direction, rainfall and drainage, and views.',
          },
          {
            label: 'Development control check',
            text: 'permissible FSI/FAR, ground coverage, setbacks, height limits and parking norms under the applicable development control regulations (DCPR) and building bye-laws.',
          },
          {
            label: 'Feasibility report',
            text: 'area statement, built-up and carpet area yield, design options and a preliminary cost estimate.',
          },
        ],
      },
      {
        number: '02',
        title: 'Concept and schematic design',
        summary: 'Turns the brief into a design direction the client can approve.',
        points: [
          {
            label: 'Zoning and planning',
            text: 'functional zoning, adjacency diagrams, circulation and core planning.',
          },
          {
            label: 'Massing studies',
            text: 'building form, orientation and 3D massing options.',
          },
          {
            label: 'Passive design',
            text: 'orientation, cross ventilation, daylighting, shading devices and green terraces to reduce heat gain and energy use.',
          },
          {
            label: 'Concept presentation',
            text: 'concept plans, sections, elevations, mood boards and 3D views.',
          },
          {
            label: 'Landscape concept',
            text: 'softscape and hardscape zoning, open spaces and the street-facing active ground floor.',
          },
        ],
      },
      {
        number: '03',
        title: 'Design development and statutory approvals',
        summary: 'Fixes the design and prepares it for authority approval.',
        points: [
          {
            label: 'Design development (DD)',
            text: 'developed plans, sections, elevations and façade design with materials and finishes.',
          },
          {
            label: 'Consultant inputs',
            text: 'structural grid, shaft locations and MEP requirements integrated into the architectural design.',
          },
          {
            label: 'Submission drawings',
            text: 'municipal / planning authority submission drawings, area statements and compliance documents.',
          },
          {
            label: 'Approvals support',
            text: 'liaison support for building permission, commencement certificate, fire NOC and occupancy certificate (OC), as required for the project.',
          },
          {
            label: 'Outline specifications',
            text: 'material and finish specifications for costing.',
          },
        ],
      },
      {
        number: '04',
        title: 'Working drawings (GFC drawings)',
        summary: 'Complete good-for-construction drawings for the contractor.',
        points: [
          {
            label: 'Architectural GFC set',
            text: 'centre-line and working plans, sections, elevations, staircase and lift core details, toilet details and terrace details.',
          },
          {
            label: 'Schedules',
            text: 'door and window schedule, finishes schedule and hardware schedule.',
          },
          {
            label: 'Façade and external details',
            text: 'wall sections, cladding, glazing, railings, waterproofing and parapet details.',
          },
          {
            label: 'Landscape drawings',
            text: 'hardscape and softscape layouts, paving, planters and external levels.',
          },
          {
            label: 'Drawing management',
            text: 'drawing register, revision control and transmittals to the site team.',
          },
        ],
      },
    ],
  },
  {
    id: 'interiors',
    letter: 'B',
    title: 'Interior design',
    shortTitle: 'Interiors',
    intro:
      'Workplaces and interiors planned around how people work, documented in full detail, and delivered turnkey when you want one contract from design to handover.',
    deliverables: [
      'Space plan and 3D visualisation',
      'Interior GFC drawings and ceiling plans',
      'Material, finish and FF&E selection',
      'BOQ and tender documents',
      'Turnkey fit-out and handover',
    ],
    image: '/images/services/interiors.webp',
    imageAlt: 'Watercolour drawing of a warm office lounge with timber, arches and upholstered seating',
    services: [
      {
        number: '05',
        title: 'Space planning and concept design',
        summary: 'Plans the space around how the client works.',
        points: [
          {
            label: 'Requirement study',
            text: 'headcount, departments, growth projections, workflow and adjacency analysis.',
          },
          {
            label: 'Space planning',
            text: 'test fits and layout options for workstations, cabins, meeting rooms, reception, pantry, storage and support spaces.',
          },
          {
            label: 'Concept design',
            text: 'design theme, brand identity integration, mood boards and colour palettes.',
          },
          {
            label: '3D visualisation',
            text: 'photorealistic 3D renders of key areas for client approval before detailing.',
          },
        ],
      },
      {
        number: '06',
        title: 'Detailed interior design and documentation',
        summary: 'The full drawing and specification set for interior execution.',
        points: [
          {
            label: 'Interior GFC drawings',
            text: 'furniture layout, partition layout, flooring pattern, wall elevations and sections.',
          },
          {
            label: 'Reflected ceiling plan (RCP)',
            text: 'false ceiling layout (gypsum, grid or ACP), lighting layout, AC diffusers and grilles, sprinkler and detector positions.',
          },
          {
            label: 'Services layouts',
            text: 'electrical, power and data point layout, lighting circuits and switching, HVAC and plumbing layouts for interiors.',
          },
          {
            label: 'Joinery and custom details',
            text: 'workstations, modesty and screen panels, glass partitions, pantry cabinets, storage units, reception desk and wall panelling.',
          },
          {
            label: 'Material and finish selection',
            text: 'laminates, veneers, paints, vitrified tiles, carpets, fabrics and hardware, with a material board and finish schedule.',
          },
          {
            label: 'FF&E',
            text: 'furniture, fixtures and equipment schedule, including loose furniture, light fittings, signage and accessories.',
          },
        ],
      },
      {
        number: '07',
        title: 'BOQ, specifications and tendering',
        summary: 'Defines cost and scope before any work is awarded.',
        points: [
          {
            label: 'Bill of quantities (BOQ)',
            text: 'item-wise quantities measured from the GFC drawings.',
          },
          {
            label: 'Technical specifications',
            text: 'material, make, workmanship and testing requirements for each trade.',
          },
          {
            label: 'Cost estimate and rate analysis',
            text: 'budget estimate, rate analysis and cost plan by package.',
          },
          {
            label: 'Tender documentation',
            text: 'tender drawings, BOQ, specifications and commercial terms.',
          },
          {
            label: 'Bid evaluation',
            text: 'vendor pre-qualification, comparative statement, technical and commercial evaluation, negotiation support and award recommendation.',
          },
          {
            label: 'Value engineering',
            text: 'alternative materials and methods that reduce cost without compromising design intent or quality.',
          },
        ],
      },
      {
        number: '08',
        title: 'Interior design and build (turnkey)',
        summary: 'One contract from design to handover.',
        points: [
          {
            label: 'Single-point delivery',
            text: 'design, procurement and execution under one contract and one schedule.',
          },
          {
            label: 'Civil and interior works',
            text: 'partitions, false ceilings, flooring, painting, joinery and finishes.',
          },
          {
            label: 'MEP works',
            text: 'electrical, lighting, data cabling, HVAC, plumbing and fire-fighting modifications for the interior scope.',
          },
          {
            label: 'Modular furniture',
            text: 'manufacturing, supply and installation of workstations, storage and cabinets.',
          },
          {
            label: 'Handover',
            text: 'snagging, deep cleaning, as-built drawings and handover to the client.',
          },
        ],
      },
    ],
  },
  {
    id: 'coordination',
    letter: 'C',
    title: 'MEP and multi-discipline coordination',
    shortTitle: 'Coordination',
    intro:
      'Architecture, structure and every building service checked together, so clashes are solved on the drawing board, not on site.',
    deliverables: [
      'Combined services drawings (CSD)',
      'Clash detection and RFI log',
      'Responsibility matrix',
      'Coordinated HVAC, electrical and ELV layouts',
      'Coordinated plumbing, fire and waterproofing',
    ],
    image: '/images/services/coordination.webp',
    imageAlt: 'Isometric drawing of a ceiling void with ducts, cable trays, pipes and sprinkler lines neatly routed',
    services: [
      {
        number: '09',
        title: 'Design coordination and clash resolution',
        summary: 'Makes sure every discipline\'s drawings work together before they reach site.',
        points: [
          {
            label: 'Consultant management',
            text: 'coordination with structural, MEP, façade, landscape and specialist consultants.',
          },
          {
            label: 'Combined services drawings (CSD)',
            text: 'HVAC ducting, electrical trays, plumbing, drainage and fire-fighting lines overlaid on the architectural and structural drawings.',
          },
          {
            label: 'Clash detection',
            text: 'identification and resolution of clashes in ceiling voids, shafts and risers, with BIM-based coordination where the project uses it.',
          },
          {
            label: 'RFI management',
            text: 'requests for information logged, answered and tracked to closure.',
          },
          {
            label: 'Responsibility matrix',
            text: 'scope, interfaces and accountability for each consultant and contractor defined in a responsibility (RACI) matrix.',
          },
          {
            label: 'Coordination meetings',
            text: 'regular design review meetings with minutes of meeting (MOM) and action tracking.',
          },
        ],
      },
      {
        number: '10',
        title: 'Building services we coordinate',
        summary: 'The MEP systems integrated into our design and execution.',
        points: [
          {
            label: 'HVAC',
            text: 'heat load review, VRF/VRV, ducted and cassette systems, fresh air and ventilation, and installation supervision.',
          },
          {
            label: 'Electrical',
            text: 'load requirement, distribution boards and single-line diagrams (SLD), lighting design to required lux levels, power and UPS points.',
          },
          {
            label: 'ELV systems',
            text: 'data and networking, CCTV, access control, public address and fire alarm interfaces.',
          },
          {
            label: 'Plumbing and drainage',
            text: 'water supply, drainage, sanitary fixtures and rainwater disposal.',
          },
          {
            label: 'Fire fighting and fire safety',
            text: 'sprinklers, hydrants, fire detection and alarm, and fire extinguishers, coordinated to the National Building Code (NBC) 2016 and local fire authority norms.',
          },
          {
            label: 'Waterproofing',
            text: 'system selection, application method and execution monitoring for terraces, toilets, basements and wet areas.',
          },
        ],
      },
    ],
  },
  {
    id: 'pmc',
    letter: 'D',
    title: 'Project management consultancy (PMC)',
    shortTitle: 'PMC',
    intro:
      'One accountable team managing time, cost, quality and safety on site, through testing and commissioning to a clean handover.',
    deliverables: [
      'Project execution plan and baseline schedule',
      'Budget control and bill certification',
      'QA/QC inspections and safety audits',
      'Daily, weekly and monthly progress reports',
      'Testing, commissioning and handover documents',
    ],
    image: '/images/services/pmc.webp',
    imageAlt: 'Watercolour drawing of a building under construction with the site team reviewing drawings',
    services: [
      {
        number: '11',
        title: 'Project planning and scheduling',
        summary: 'Sets the plan that the whole project is measured against.',
        points: [
          {
            label: 'Project execution plan',
            text: 'project organisation, communication protocol, approval process and reporting structure.',
          },
          {
            label: 'Work breakdown structure (WBS)',
            text: 'the project broken into packages, activities and milestones.',
          },
          {
            label: 'Baseline schedule',
            text: 'detailed programme in MS Project or Primavera P6, with the critical path identified.',
          },
          {
            label: 'Procurement schedule',
            text: 'lead times for long-lead items such as windows, HVAC equipment and modular furniture.',
          },
          {
            label: 'Look-ahead planning',
            text: 'two- to four-week look-ahead schedules agreed with contractors.',
          },
        ],
      },
      {
        number: '12',
        title: 'Contract and cost management',
        summary: 'Keeps the project within the approved budget.',
        points: [
          {
            label: 'Contract administration',
            text: 'work orders, contract conditions, scope definition and contractor mobilisation.',
          },
          {
            label: 'Budget control',
            text: 'approved budget, committed cost, cost-to-complete and cash flow forecasts.',
          },
          {
            label: 'Bill certification',
            text: 'joint measurement and certification of contractors\' running account (RA) bills and final bills.',
          },
          {
            label: 'Variation management',
            text: 'change requests evaluated for cost and time impact before approval of variation orders.',
          },
          {
            label: 'Claims and closure',
            text: 'review of contractor claims, reconciliation of materials and final account closure.',
          },
        ],
      },
      {
        number: '13',
        title: 'Site supervision and quality control (QA/QC)',
        summary: 'Makes sure the work on site matches the drawings and specifications.',
        points: [
          {
            label: 'Quality assurance plan (QAP)',
            text: 'inspection and test plans (ITP) and checklists for each trade.',
          },
          {
            label: 'Material approvals',
            text: 'submittals, samples, approved makes and mock-ups approved before procurement.',
          },
          {
            label: 'Stage inspections',
            text: 'checks at key stages: layout, reinforcement, concealed services before closure, ceilings and finishes.',
          },
          {
            label: 'Non-conformance',
            text: 'non-conformance reports (NCR), corrective action and re-inspection.',
          },
          {
            label: 'Workmanship standards',
            text: 'line, level, finish and tolerance checks against specifications.',
          },
        ],
      },
      {
        number: '14',
        title: 'Health, safety and environment (HSE)',
        summary: 'Safe working conditions for everyone on site.',
        points: [
          {
            label: 'Site safety plan',
            text: 'safety requirements built into contractor work orders.',
          },
          {
            label: 'Daily safety practices',
            text: 'PPE compliance, toolbox talks, housekeeping and barricading.',
          },
          {
            label: 'Permits to work',
            text: 'work at height, hot work and electrical work controlled through permits.',
          },
          {
            label: 'Safety audits',
            text: 'periodic site safety inspections, with observations tracked to closure.',
          },
        ],
      },
      {
        number: '15',
        title: 'Progress monitoring and reporting',
        summary: 'Gives the client a clear view of time, cost, quality and risk.',
        points: [
          {
            label: 'Progress reports',
            text: 'daily progress report (DPR), weekly progress report (WPR) and monthly progress report (MPR).',
          },
          {
            label: 'Progress dashboard',
            text: 'overall and floor-wise physical progress, planned against actual, and S-curve tracking.',
          },
          {
            label: 'Project health',
            text: 'quality, safety, progress, schedule and client risk rated in one view.',
          },
          {
            label: 'Delay analysis',
            text: 'causes of delay identified, such as pending vendor work, incomplete MEP first fix, trade overlaps or monsoon impact.',
          },
          {
            label: 'Recovery schedule',
            text: 'catch-up plan with re-sequenced activities, added resources and revised milestone forecasts.',
          },
          {
            label: 'Risk register',
            text: 'project risks, owners and mitigation actions reviewed at every progress meeting.',
          },
        ],
      },
      {
        number: '16',
        title: 'Testing, commissioning and handover',
        summary: 'Closes the project properly so the client can move in with confidence.',
        points: [
          {
            label: 'Testing and commissioning (T&C)',
            text: 'hydro and pressure testing of fire-fighting and plumbing lines, insulation resistance (IR) testing, HVAC testing and balancing, and system trial runs.',
          },
          {
            label: 'Snagging',
            text: 'snag list and punch list inspections, with defects closed before handover.',
          },
          {
            label: 'Handover documents',
            text: 'as-built drawings, operation and maintenance (O&M) manuals, warranties, guarantees and test certificates.',
          },
          {
            label: 'Statutory close-out',
            text: 'support for completion and occupancy documentation, where required.',
          },
          {
            label: 'Defects liability period (DLP)',
            text: 'follow-up of defects reported during the DLP until the contractor resolves them.',
          },
        ],
      },
    ],
  },
];

export const whySetu: {
  title: string;
  summary: string;
  points: ServicePoint[];
} = {
  title: 'What makes SETU different',
  summary: 'We bridge the gap between design intent and on-site reality.',
  points: [
    {
      label: 'Context driven',
      text: 'every design starts from the site, its climate and the people who will use it.',
    },
    {
      label: 'Design led',
      text: 'functional, aesthetic and buildable solutions.',
    },
    {
      label: 'Integrated approach',
      text: 'architecture, interiors and PMC under one vision and one point of contact.',
    },
    {
      label: 'Collaborative',
      text: 'consultants, vendors and the site team aligned through structured coordination.',
    },
    {
      label: 'Buildable and cost-efficient',
      text: 'value-engineered, clash-free drawings that reduce rework and variations.',
    },
    {
      label: 'People and nature',
      text: 'daylight, ventilation and green spaces that support well-being.',
    },
  ],
};

export const processStages: { number: string; title: string; text: string; services: string[] }[] = [
  { number: '01', title: 'Understand', text: 'Brief, site survey, climate study and feasibility.', services: ['01', '05'] },
  { number: '02', title: 'Concept', text: 'Zoning, massing, space planning and 3D views.', services: ['02', '05'] },
  { number: '03', title: 'Develop and approve', text: 'Design development, consultant inputs and statutory approvals.', services: ['03'] },
  { number: '04', title: 'Document and coordinate', text: 'GFC drawings, interior details and clash-free services drawings.', services: ['04', '06', '09', '10'] },
  { number: '05', title: 'Tender and build', text: 'BOQ and tendering, then planned, supervised and safe execution.', services: ['07', '08', '11', '12', '13', '14', '15'] },
  { number: '06', title: 'Test and hand over', text: 'Testing, commissioning, snagging and handover documents.', services: ['16'] },
];
