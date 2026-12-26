import type { ServiceGroupId } from './services';

export type Faq = { question: string; answer: string };

export const generalFaqs: Faq[] = [
  {
    question: 'What does SETU Design Concepts do?',
    answer:
      'SETU Design Concepts is an integrated architecture, interior design and project management consultancy (PMC) practice in India. The studio covers site feasibility, architectural and interior design, good-for-construction (GFC) drawings, mechanical, electrical and plumbing (MEP) coordination, tendering, turnkey interior fit-outs and site supervision through to testing, commissioning and handover.',
  },
  {
    question: 'Can I hire SETU for just one service?',
    answer:
      'Yes, you can engage SETU Design Concepts for a single service or for the complete scope from design to handover. Projects can be structured around individual needs, such as architecture, interior design documentation, mechanical, electrical and plumbing (MEP) coordination, or project management consultancy (PMC), or combined under one team for single-point responsibility.',
  },
  {
    question: 'What is the difference between an architect, an interior designer and a PMC?',
    answer:
      'An architect designs the building and its relationship to the site, an interior designer shapes the indoor spaces, and a project management consultant (PMC) manages execution on site. Architecture covers feasibility, building form, submission drawings and working sets, interior design covers space planning, finishes and joinery, and the PMC oversees scheduling, cost control, quality, safety and handover.',
  },
  {
    question: 'How does a project with SETU work, step by step?',
    answer:
      'A project with SETU Design Concepts follows six stages from brief and feasibility through concept, design development, coordinated documentation, execution and handover. Work starts with site and requirement analysis, moves into space planning and three-dimensional (3D) views, then progresses through statutory submission drawings, good-for-construction (GFC) sets, tendering, site supervision and final testing, commissioning and handover.',
  },
  {
    question: 'How much will my project cost?',
    answer:
      'Project cost depends on the scope of services, area, material specifications and site conditions. Once the design is developed, a bill of quantities (BOQ) measured from the good-for-construction (GFC) drawings, along with rate analysis and technical specifications, establishes an item-wise cost estimate before any work is tendered or awarded.',
  },
  {
    question: 'How do I start a project with SETU?',
    answer:
      'You can start a project by choosing “Let’s talk” in the menu, where you can send a message or request a meeting, or by calling one of the principal designers. Sharing details about the space, its location and what you have in mind allows the studio to review your requirements, clarify the scope and discuss the initial feasibility or planning stage.',
  },
];

export const homeFaqs: Faq[] = [
  {
    question: "Where is SETU Design Concepts based?",
    answer:
      "SETU Design Concepts is based in Kothrud, Pune, Maharashtra. The studio is located at S. No. 91/1, A Sahakarvrind Gruhasanstha Maryadit, 2, Malhar, Plot No. 76 A, Lane Number 14, Sahakar Vrinda Society, Ramkrishna Paramhans Nagar, Kothrud, Pune, Maharashtra 411038, India. Clients can contact the studio to discuss architecture, interior design and project management consultancy (PMC) requirements.",
  },
  {
    question: "Which areas does SETU serve?",
    answer:
      "SETU Design Concepts serves clients across India from its studio in Pune. The studio offers architecture, interior design, mechanical, electrical and plumbing (MEP) coordination, and project management consultancy (PMC). The services required and the arrangements for design discussions, site visits and execution can be discussed for each project.",
  },
  {
    question: "What types of projects does SETU work on?",
    answer:
      "SETU Design Concepts works on offices, commercial interiors, homes and education-related projects. Its services range from site feasibility and space planning to technical documentation, coordination and project management consultancy (PMC). Clients can discuss the requirements of their space and choose the services relevant to their project.",
  },
  {
    question: "Can one team handle both design and execution?",
    answer:
      "Yes, SETU Design Concepts offers design and execution through its turnkey interior fit-out service. This can bring space planning, detailed drawings, material selection, procurement, civil and interior works, service coordination and furniture installation under one team, followed by snagging and handover. The scope is agreed for each project.",
  },
  {
    question: "What are SETU's opening hours, and how can I visit?",
    answer:
      "SETU Design Concepts is open Monday to Sunday, from 10 am to 6 pm. To arrange a visit to the studio at Malhar, Lane Number 14, Kothrud, Pune, call Bhairavi Shevade on +91 93079 28110 or use the meeting request option on the website to discuss a suitable time.",
  },
  {
    question: "How do I choose between design-only, turnkey and PMC services?",
    answer:
      "Choose design-only when you need plans and technical documentation, turnkey when you want design and site execution together, or project management consultancy (PMC) when you need oversight of contractors. The choice depends on your existing team, the scope of work and how you wish to manage procurement and construction.",
  },
];

export const aboutFaqs: Faq[] = [
  {
    question: "Who leads SETU Design Concepts?",
    answer:
      "SETU Design Concepts is led by Bhairavi Shevade and Prajakta Kulkarni, both Principal Interior Designers. Clients can contact either designer to discuss their project requirements. The studio brings architecture, interior design and project management consultancy (PMC) together, with design, documentation, coordination and execution services available according to the project's scope.",
  },
  {
    question: "What kind of practice is SETU Design Concepts?",
    answer:
      "SETU Design Concepts is an architecture, interior design and project management consultancy (PMC) studio in Pune. Its work covers site studies, concept and detailed design, mechanical, electrical and plumbing (MEP) coordination, tendering, turnkey interiors and site supervision, with services tailored to the requirements and scope of each project.",
  },
  {
    question: "Where is the SETU Design Concepts office?",
    answer:
      "The SETU Design Concepts office is at S. No. 91/1, A Sahakarvrind Gruhasanstha Maryadit, 2, Malhar, Plot No. 76 A, Lane Number 14, Sahakar Vrinda Society, Ramkrishna Paramhans Nagar, Kothrud, Pune, Maharashtra 411038, India. The studio is open Monday to Sunday, from 10 am to 6 pm, and can be reached on +91 93079 28110 to arrange a visit.",
  },
  {
    question: "What happens in the first conversation with SETU?",
    answer:
      "The first conversation with SETU focuses on the space, the client's requirements and the intended scope of work. Share the project location, available drawings or site details and what you have in mind. The studio can then discuss suitable services, initial feasibility, planning and the next steps.",
  },
];

export const serviceFaqs: Record<ServiceGroupId, Faq[]> = {
  architecture: [
    {
      question: "What should I prepare before starting building design?",
      answer:
        "Prepare the site location, any available survey or plot drawings, your space requirements and the intended use of the building. Information about existing services, access and applicable site constraints helps establish feasibility. The design team can use these inputs to discuss layout options, approvals and the documentation needed for the project.",
    },
    {
      question: "Why are technical drawings needed before construction?",
      answer:
        "Technical drawings explain how a building is to be constructed, including dimensions, levels, materials and details that contractors need on site. Coordinating plans, sections, elevations and relevant service layouts before work begins also helps establish quantities, compare tenders and reduce misunderstandings about the intended design and scope of work.",
    },
    {
      question: 'What is included in a site feasibility study?',
      answer:
        'A site feasibility study reviews your brief alongside the physical site conditions, local climate and applicable development control rules to establish what the plot allows. It covers a survey of approach roads, trees and utilities, solar and wind studies, permissible floor space index (FSI), setbacks and height limits, and concludes with an area statement, design options and a preliminary cost estimate.',
    },
    {
      question: 'What are GFC drawings?',
      answer:
        'Good-for-construction (GFC) drawings are the complete, coordinated technical drawings issued to contractors to build the project accurately on site. An architectural GFC set includes centre-line and working plans, sections, elevations, staircase, lift core, toilet and terrace details, façade and landscape layouts, plus door, window, finishes and hardware schedules managed through a controlled drawing register.',
    },
    {
      question: 'Does SETU help with building approvals in India?',
      answer:
        'Yes, SETU Design Concepts prepares submission drawings and provides liaison support for building approvals in India, though approval decisions and processing times rest solely with the relevant authority. Support covers municipal or planning authority drawings, area statements, compliance documents and liaison for building permission, commencement certificates, fire no-objection certificates (NOC) and occupancy certificates (OC) as required.',
    },
    {
      question: 'What is FSI, and why does it matter?',
      answer:
        'Floor space index (FSI) is the ratio of total permissible built-up area to plot area, and it matters because it governs how much floor space can legally be built on a site. Also known as floor area ratio (FAR) under Indian development control regulations and building bye-laws, permissible FSI shapes project feasibility, building height, ground coverage, setbacks and parking requirements.',
    },
  ],
  interiors: [
    {
      question: "What affects the cost of office interiors in Pune?",
      answer:
        "The cost of office interiors in Pune depends on the size and condition of the space, the layout, material and finish selections, furniture, and changes to building services. Technical specifications and a bill of quantities help establish the scope and compare contractor quotations against the same set of requirements.",
    },
    {
      question: "How long does an office fit-out take?",
      answer:
        "An office fit-out programme depends on the size and condition of the premises, design approvals, procurement lead times, the complexity of building services and how the work is sequenced. Site access and coordination between contractors also affect the programme. A project-specific schedule can be developed once the scope has been established.",
    },
    {
      question: 'What does turnkey interior design mean?',
      answer:
        'Turnkey interior design means one team handles design, procurement and site execution under a single contract and schedule from start to handover. With SETU Design Concepts, this covers space planning, working drawings, civil and interior finishes, mechanical, electrical and plumbing (MEP) modifications, modular furniture installation, snagging, deep cleaning and as-built handover drawings.',
    },
    {
      question: 'What is a BOQ in interior design?',
      answer:
        'A bill of quantities (BOQ) is an itemised schedule of materials, finishes and work quantities measured directly from interior working drawings to establish cost and scope before tendering. Paired with technical specifications listing makes and workmanship standards, a BOQ lets contractors quote on the same scope, supporting consistent bid comparison, rate analysis and cost control.',
    },
    {
      question: 'Will I see 3D views before work starts?',
      answer:
        'Yes, SETU Design Concepts prepares three-dimensional (3D) views during the concept design stage so you can review and approve the look of key spaces before detailed drawings or site work begin. These views sit alongside space plans, mood boards and colour palettes, helping you confirm layout, proportions and material choices early in the project.',
    },
    {
      question: 'What is a reflected ceiling plan?',
      answer:
        'A reflected ceiling plan (RCP) is a drawing that shows the ceiling layout as if looking up at a mirror on the floor, mapping every element mounted on or recessed into the ceiling. In an interior package, the RCP defines false ceiling materials such as gypsum, grid or aluminium composite panels (ACP), alongside lighting fixtures, air-conditioning diffusers, grilles, sprinklers and detectors.',
    },
  ],
  coordination: [
    {
      question: "When should MEP coordination start?",
      answer:
        "MEP coordination should start during design development, before technical drawings are finalised and construction begins. Early review of service routes, equipment requirements, ceiling heights and structural constraints gives the design team time to resolve conflicts. The coordinated layouts can then inform procurement, site installation and the final construction drawings.",
    },
    {
      question: "Why coordinate services before closing a false ceiling?",
      answer:
        "Services should be coordinated before closing a false ceiling so ducts, electrical routes, sprinklers and other concealed installations have the space and access they need. Checking layouts, installation and relevant testing requirements before closure helps avoid opening finished ceilings later to resolve conflicts or carry out missed work.",
    },
    {
      question: 'What is MEP coordination?',
      answer:
        'Mechanical, electrical and plumbing (MEP) coordination aligns a building\'s technical services with the architectural and structural design so pipes, ducts, cable trays and equipment fit without conflict. It brings together heating, ventilation and air conditioning (HVAC), power, extra-low-voltage (ELV) systems, water supply, drainage and fire safety layouts before construction begins, reducing rework and delays on site.',
    },
    {
      question: 'What is a combined services drawing (CSD)?',
      answer:
        'A combined services drawing (CSD) overlays all building service layouts onto the architectural and structural drawings in one coordinated sheet. It shows heating, ventilation and air conditioning (HVAC) ducting, electrical cable trays, plumbing, drainage and fire-fighting lines together in plan and section, letting consultants check clearances, ceiling heights and shaft space before good-for-construction (GFC) drawings are released.',
    },
    {
      question: 'What is clash detection in building design?',
      answer:
        'Clash detection is the process of checking drawings or models across disciplines to find and resolve physical interferences before construction starts. It focuses on congested areas such as ceiling voids, shafts and risers, using building information modelling (BIM) where the project adopts it, and tracks unresolved conflicts through requests for information (RFI) and coordination reviews until closed.',
    },
    {
      question: 'Which building services does SETU coordinate?',
      answer:
        'SETU Design Concepts coordinates heating, ventilation and air conditioning (HVAC), electrical distribution, extra-low-voltage (ELV) systems, plumbing and drainage, fire safety and waterproofing. Scope covers heat load reviews, lighting and uninterruptible power supply (UPS) points, data networking, closed-circuit television (CCTV), access control, rainwater disposal, sprinklers under the National Building Code (NBC) 2016, and wet-area waterproofing.',
    },
  ],
  pmc: [
    {
      question: "How are PMC fees usually worked out in India?",
      answer:
        "PMC fees in India may be calculated as a percentage of the project cost, a lump sum for an agreed scope, or a monthly fee for the duration of the engagement. The basis depends on responsibilities, staffing, site involvement and project complexity. The scope and payment terms are normally agreed before appointment.",
    },
    {
      question: "When should I appoint a project management consultant?",
      answer:
        "A project management consultant can be appointed during planning, before tenders are issued or contractors are selected, so scope, schedules and reporting requirements can be established early. Appointment during execution is also possible, with responsibilities defined around the existing contracts, current site conditions, remaining scope and coordination requirements.",
    },
    {
      question: 'What does a project management consultant (PMC) do?',
      answer:
        'A project management consultant (PMC) acts as the client\'s representative on site to plan, control and deliver a construction or fit-out project against agreed time, cost, quality and safety targets. Services include baseline scheduling, contract administration, running account (RA) bill certification, quality assurance and quality control (QA/QC) inspections, site safety audits, progress reporting and testing, commissioning and handover.',
    },
    {
      question: 'What is the difference between a PMC and a contractor?',
      answer:
        'A project management consultant (PMC) oversees the project on the client\'s behalf, whereas a contractor supplies the materials, labour and equipment to carry out the physical building work. The PMC manages baseline schedules, supervises quality and site safety, certifies running account (RA) bills, reviews variation claims and tracks snag closure so the contractor delivers the agreed scope.',
    },
    {
      question: 'What progress reports will I receive?',
      answer:
        'You receive structured daily progress reports (DPR), weekly progress reports (WPR) and monthly progress reports (MPR) tracking time, cost, quality, safety and risk. Reports cover planned against actual progress, floor-wise physical status, project health ratings, delay analysis, recovery schedules when needed and the active risk register, giving you a clear view of site performance throughout execution.',
    },
    {
      question: 'What happens at testing, commissioning and handover?',
      answer:
        'At testing, commissioning and handover, building systems are tested under operating conditions, defects are closed through snagging and complete close-out documentation is handed over. This includes pressure testing of plumbing and fire lines, insulation resistance (IR) checks, heating, ventilation and air conditioning (HVAC) balancing, snag clearance, as-built drawings, operation and maintenance (O&M) manuals, warranties, test certificates and defects liability period (DLP) follow-up.',
    },
  ],
};
