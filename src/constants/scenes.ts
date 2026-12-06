export type SceneCallout = { id: string; text: string };

export type SceneContent = {
  id: 'spaces' | 'design' | 'coordination' | 'delivery';
  number: string;
  eyebrow: string;
  title: string;
  emphasis: string;
  intro: string;
  callouts: SceneCallout[];
  points: string[];
};

export const scenes: SceneContent[] = [
  {
    id: 'spaces',
    number: '01',
    eyebrow: '01 — SPACES',
    title: 'Spaces planned around site and climate',
    emphasis: 'site and climate',
    intro:
      'Before drawing begins, we study the site, climate and development controls. Space planning then aligns workflows, daylight and access with how people work.',
    callouts: [
      { id: 'context', text: 'Context' },
      { id: 'access', text: 'Access' },
      { id: 'east-morning-sun', text: 'East morning sun' },
      { id: 'west-evening-sun', text: 'West evening sun' },
      { id: 'prevailing-wind', text: 'Prevailing wind' },
      { id: 'green-surroundings', text: 'Green surroundings' },
    ],
    points: [
      'Site context, access roads, existing trees and surrounding land use reviewed.',
      'Solar path, prevailing wind, drainage and views mapped for passive design.',
      'Development controls, setbacks, height limits and parking norms checked early.',
      'Test fits and adjacency plans built around workflow, headcount and growth.',
    ],
  },
  {
    id: 'design',
    number: '02',
    eyebrow: '02 — DESIGN',
    title: 'From early concept to buildable design',
    emphasis: 'buildable design',
    intro:
      'We turn the brief into massing options and 3D visualisations for approval. Design development then finalises materials, statutory drawings and working details ready for execution.',
    callouts: [
      { id: 'terrace', text: 'Terrace' },
      { id: 'upper-floors', text: 'Upper floors' },
      { id: 'amenity-level', text: 'Amenity level' },
      { id: 'active-ground-floor', text: 'Active ground floor' },
      { id: 'concept-sketch', text: 'Concept sketch' },
      { id: 'design-development', text: 'Design development' },
      { id: 'final-execution', text: 'Final execution' },
    ],
    points: [
      'Functional zoning, core planning, cross ventilation and green terraces shaped early.',
      '3D visualisation, mood boards and material schedules prepared for client approval.',
      'Submission drawings and liaison support for building permission, fire NOC and occupancy.',
      'Complete GFC drawings, joinery details, BOQs and value engineering before tendering.',
    ],
  },
  {
    id: 'coordination',
    number: '03',
    eyebrow: '03 — COORDINATION',
    title: 'Every discipline coordinated before site',
    emphasis: 'coordinated',
    intro:
      'Architectural, structural and MEP drawings are overlaid into combined services sets before release. Clashes in ceiling voids, shafts and risers are resolved early to reduce site rework.',
    callouts: [
      { id: 'hvac', text: 'HVAC' },
      { id: 'electrical', text: 'Electrical' },
      { id: 'plumbing', text: 'Plumbing' },
      { id: 'fire-fighting', text: 'Fire fighting' },
      { id: 'structure', text: 'Structure' },
      { id: 'clash-resolved', text: 'Clash resolved' },
    ],
    points: [
      'Combined services drawings overlay HVAC, electrical, plumbing and fire-fighting lines.',
      'Clash detection clears ceiling voids, shafts and risers, using BIM where needed.',
      'RFIs logged to closure and consultant scopes set in a responsibility matrix.',
      'Fire safety aligned to the National Building Code alongside ELV and waterproofing.',
    ],
  },
  {
    id: 'delivery',
    number: '04',
    eyebrow: '04 — DELIVERY',
    title: 'One team accountable through to handover',
    emphasis: 'accountable',
    intro:
      'Baseline schedules, cost control and site quality inspections keep execution on track. Testing, commissioning, snagging and complete handover records close each project properly.',
    callouts: [
      { id: 'plan', text: 'Plan' },
      { id: 'coordinate', text: 'Coordinate' },
      { id: 'monitor', text: 'Monitor' },
      { id: 'deliver', text: 'Deliver' },
      { id: 'gfc-drawings', text: 'GFC drawings' },
      { id: 'procurement', text: 'Procurement' },
      { id: 'handover', text: 'Handover' },
    ],
    points: [
      'Baseline schedules, critical-path tracking and procurement plans for long-lead items.',
      'Budget control, bill certification, variation checks and regular site safety audits.',
      'Daily, weekly and monthly progress reports with delay analysis and recovery plans.',
      'System testing, commissioning, snag closure, as-built drawings, manuals and defect follow-up.',
    ],
  },
];
