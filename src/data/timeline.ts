import { TimelineItem } from '../types';

export const timeline: TimelineItem[] = [
  {
    year: '2020',
    title: 'Learning to Build Software',
    description: 'During the COVID-19 lockdowns, Joshua began teaching himself programming.',
    detail:
      'No formal Computer Science instruction yet. Small programs first, then the habit that stayed: reading how something works until it can be rebuilt from first principles.',
  },
  {
    year: 'UNIVERSITY',
    title: 'Computer Science at UDS',
    description:
      'Self-taught practice met formal foundations: a BSc in Computer Science at the University for Development Studies, with database systems, systems analysis and programming coursework.',
  },
  {
    year: 'ENGINEERING',
    title: 'Systems Other People Rely On',
    description:
      'From exercises to working systems: a live platform for Coach Prosper’s World with verified payments and private applicant records, and an offline-first field survey system for university fieldwork. Tests, data integrity and honest status became the standard.',
  },
  {
    year: 'THE PROBLEMS',
    title: 'Problems That Need Machines to See',
    description:
      'Two problems kept pointing to computer vision. Farmers choosing crop treatments from informal advice, often without a connection to check anything. And examiners marking papers by hand, because automated marking usually needs special sheets, pencils and scanners.',
    detail:
      'Folium, an AI-assisted crop screening platform, and Notant, which reads examination sheets from ordinary phone photographs, are the engineering responses.',
  },
  {
    year: 'TODAY',
    title: 'Engineering and Research, Together',
    description:
      'Building software systems and investigating how machines interpret the visual world: recognition that stays reliable with poor images, uncontrolled conditions, limited data and limited compute, and systems that say when they are not sure.',
  },
];
