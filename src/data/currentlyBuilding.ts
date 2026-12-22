import { BuildingProject } from '../types';

export const currentlyBuilding: BuildingProject[] = [
  {
    title: 'Folium Leaf Screening',
    subtitle: 'Colour and Lighting Robustness Experiments',
    description:
      'Testing which training changes make a tomato-leaf classifier robust to the light and colour shifts of real phone photographs. Combining six augmentations at once reduced accuracy; analysis showed white-balance variation was the one change that improved robustness. A single-variable follow-up with pre-registered decision rules is prepared.',
    status: 'RESEARCH',
    statusLabel: 'Experimentation',
  },
  {
    title: 'Notant',
    subtitle: 'Examination Marking from Phone Photographs',
    description:
      'Bringing written scripts and answers marked on the question paper into the same workflow as answer sheets, all from ordinary phone photographs, and moving to hosted infrastructure. Reading accuracy has been measured only on synthetic photographs; the evaluation tool needs hand-checked real sheets next.',
    status: 'IN PROGRESS',
  },
  {
    title: 'Kelnode Platform',
    subtitle: 'Modular Education & Tech Foundation',
    description:
      'A modular Next.js foundation with brand design tokens, strict TypeScript and Vitest suites for Kelnode’s technical programmes.',
    status: 'BUILT',
  },
];

export const currentlyLearning = [
  'Image Formation & Camera Pipelines',
  'Model Calibration & Uncertainty',
  'Out-of-Distribution Detection',
  'Efficient Inference for Edge Devices',
  'Experimental Design for Machine Learning',
  'Distributed Systems Fundamentals',
];
