import { ExperienceItem } from '../types';

export const experience: ExperienceItem[] = [
  {
    company: 'Northern Ghana Innovation Hackathon 2026',
    programme: 'KelNode Labs · Climate-Smart Agriculture & Food Systems',
    role: 'Product / Tech Lead',
    period: '30 November – 2 December 2026',
    location: 'Tamale, Ghana',
    description:
      'Led product direction, technical architecture and system integration for Folium in a five-member team (KelNode Labs). Translated smallholder farming problems into technical requirements and coordinated the React PWA, FastAPI backend, tomato-leaf screening pipeline, FAO-56 irrigation engine and Wokwi ESP32 simulation for the live demonstration. Individually, wrote most of the leaf-screening training and evaluation code; the prototype, pitch and field research were team work.',
    meta: 'University for Development Studies (UDS), School of Business · EU–Ghana Pact for Skills in partnership with UNCDF · 115 participants selected from 361 applicants.',
    technologies: ['React', 'TypeScript', 'Python', 'FastAPI', 'PyTorch', 'FAO-56', 'ESP32 (Wokwi)'],
    project: {
      name: 'Folium',
      url: 'https://folium-mu.vercel.app',
      evidencePath: '/case-study/folium',
    },
  },
  {
    company: 'Coach Prosper’s World',
    role: 'Software & Technology Lead',
    description: 'Lead engineer for the organization’s production platform: Next.js and PostgreSQL architecture, private applicant document storage, Paystack donations with verified webhooks, and automated SMS. The platform is live at coachprospersworld.org.',
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Paystack', 'Arkesel SMS'],
  },
  {
    company: 'UNICEF StartUp Lab',
    programme: 'AI for Nurturing Care Hackathon 2026',
    role: 'Full-stack and design',
    description: 'Built the CHPS Progressive Web App and interface for MABIA AI, an offline-first voice outreach, maternal emergency response and nutrition coordination platform for community healthcare in Northern Ghana, in a team of three.',
    technologies: ['React', 'Vite', 'PWA', 'IndexedDB'],
    project: {
      name: 'MABIA AI',
      url: 'https://mabia-ai.vercel.app/login',
      evidencePath: '/case-study/mabia-ai',
    },
  },
  {
    company: 'Codveda Technologies',
    role: 'Full-Stack Development Intern',
    description: 'Practical full-stack development experience working with modern web technologies and application development.',
    technologies: ['MERN'],
  },
];
