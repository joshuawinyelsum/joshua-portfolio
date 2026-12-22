import { ResearchArea, ResearchSource } from '../types';

/**
 * Research topics, each with its honest stage. "Active investigation" means
 * work is happening in a named project; nothing here is published.
 */
export const researchAreas: ResearchArea[] = [
  {
    title: 'Robust visual recognition',
    description:
      'How image classifiers degrade under shifts in light, colour and capture device, and which training changes actually help.',
    stage: 'Experimentation',
    evidence: 'Folium leaf-screening experiments',
  },
  {
    title: 'Vision under uncontrolled capture',
    description:
      'Detecting blur, glare, poor framing and unfamiliar inputs before a model answers, and abstaining when the checks fail.',
    stage: 'Active investigation',
    evidence: 'Folium screening gates; Notant page checks',
  },
  {
    title: 'Document understanding & examination assessment',
    description:
      'Reading answer sheets and question papers from ordinary phone photographs, with every uncertain reading decided by a person.',
    stage: 'Active investigation',
    evidence: 'Notant',
  },
  {
    title: 'Agricultural visual intelligence',
    description:
      'Transfer learning on field photographs of Ghanaian crops, and the gap between laboratory leaf images and real field conditions.',
    stage: 'Experimentation',
    evidence: 'Folium',
  },
  {
    title: 'Dataset quality & evaluation',
    description:
      'Auditing datasets for provenance and domain bias; quarantined test sets, out-of-distribution benchmarks and calibration.',
    stage: 'Active investigation',
    evidence: 'Folium dataset audits; GhanaAgriChem',
  },
  {
    title: 'Edge AI & efficient inference',
    description: 'Models small and fast enough to run on phones and low-cost devices without a connection.',
    stage: 'Research interest',
  },
  {
    title: 'Offline-capable intelligent systems',
    description:
      'Bringing the offline-first engineering of my field and health apps to systems that also need a model to answer.',
    stage: 'Problem exploration',
    evidence: 'CFSS, MABIA AI and Folium offline clients',
  },
];

/** How an investigation is run, from question to documented limits. */
export const researchMethod = [
  'Question',
  'Controlled experiment',
  'Held-out & out-of-distribution evaluation',
  'Calibration & abstention',
  'Documented limits',
];

/** Sources investigated in the agricultural-chemical data research. */
export const researchSources: ResearchSource[] = [
  { name: 'Environmental Protection Agency', abbreviation: 'EPA Ghana' },
  { name: 'Plant Protection and Regulatory Services Directorate', abbreviation: 'PPRSD' },
  { name: 'Ministry of Food and Agriculture', abbreviation: 'MoFA' },
  { name: 'Ghana Cocoa Board', abbreviation: 'COCOBOD' },
  { name: 'Cocoa Research Institute of Ghana', abbreviation: 'CRIG' },
  { name: 'Food and Drugs Authority', abbreviation: 'FDA Ghana' },
  { name: 'Ghana Statistical Service', abbreviation: 'GSS' },
  { name: 'Ghana Revenue Authority / ICUMS', abbreviation: 'GRA / ICUMS' },
  { name: 'Ghana Standards Authority', abbreviation: 'GSA' },
];
