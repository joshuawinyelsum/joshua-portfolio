import { ProjectMedia } from '../types';

/**
 * Genuine screenshots only. A project without an entry here is presented as
 * text; nothing is mocked up.
 *
 * To add one: save the capture under public/images/projects/<project-id>/
 * and list it here with its real pixel dimensions. The first item is the
 * cover used on the home page.
 */
export const projectMedia: Record<string, ProjectMedia[]> = {
  'coach-prospers-world': [
    {
      src: '/images/projects/coach-prospers-world.png',
      alt: 'Home page of the Coach Prosper’s World production website',
      width: 1280,
      height: 800,
      caption: 'Public site, live at coachprospersworld.org',
    },
  ],
  cfss: [
    {
      src: '/images/projects/cfss/screens/gis-leader-map-1440.webp',
      alt: 'CFSS group leader map workspace: a draft community boundary over satellite imagery of Bonwire, with its area, perimeter and the GIS register',
      width: 1440,
      height: 900,
      caption: 'Current build, fictional demo accounts (23 December 2026): the group leader’s map workspace with a draft boundary',
    },
  ],
  folium: [
    {
      src: '/images/projects/folium/cover.png',
      alt: 'Folium PWA showing the Home farm status, tomato leaf curl screening result, and Water advice screens',
      width: 1280,
      height: 800,
      caption: 'Folium PWA screens: Home farm status, tomato leaf screening result, and FAO-56 water advice',
    },
    {
      src: '/images/projects/folium/check-upload.jpg',
      alt: 'Folium Check my plant screen analyzing an uploaded tomato leaf photograph',
      width: 499,
      height: 1080,
      caption: 'Crop disease screening: uploading a tomato leaf photograph for analysis',
    },
    {
      src: '/images/projects/folium/check-result.png',
      alt: 'Folium screening result showing possible tomato leaf curl signs with extension officer guidance',
      width: 1170,
      height: 2532,
      caption: 'Screening result: reports possible leaf curl signs as screening guidance, not a confirmed diagnosis',
    },
    {
      src: '/images/projects/folium/water.png',
      alt: 'Folium Water tab showing FAO-56 irrigation advice and Open-Meteo weather forecast for Nyankpala farm',
      width: 1170,
      height: 2532,
      caption: 'Smart Water Intelligence: FAO-56 irrigation guidance with Open-Meteo forecast context',
    },
    {
      src: '/images/projects/folium/controller-zone.png',
      alt: 'Folium Zone 1 controller screen clearly badged as Simulated controller',
      width: 1170,
      height: 2532,
      caption: 'Two-zone irrigation controller view (readings explicitly badged as Simulated)',
    },
    {
      src: '/images/projects/folium/ask.png',
      alt: 'Ask Folium conversational interface answering a drip irrigation question with audio playback',
      width: 1170,
      height: 2532,
      caption: 'Ask Folium: rule-grounded and AI-assisted Q&A with audio playback',
    },
    {
      src: '/images/projects/folium/push-notification.jpg',
      alt: 'Mobile lock-screen Web Push notification from Folium triggered by simulated Wokwi ESP32 soil sensor',
      width: 591,
      height: 1280,
      caption: 'Mobile Web Push alert triggered by simulated Wokwi ESP32 soil telemetry',
    },
    {
      src: '/images/projects/folium/hardware-concept.jpg',
      alt: 'Conceptual hardware architecture diagram showing solar panel, smart controller, communication module, soil moisture sensor, rainfall sensor, and smart valve',
      width: 1280,
      height: 853,
      caption: 'Conceptual hardware architecture visualization (planned physical enclosure; prototype runs on Wokwi ESP32 simulation)',
    },
  ],
  'mabia-ai': [
    {
      src: '/images/projects/mabia-ai/login.png',
      alt: 'Sign-in screen of the MABIA AI Care Network CHPS worker system',
      width: 1280,
      height: 800,
      caption: 'Sign-in screen of the deployed application',
    },
  ],
};

export function getProjectCover(projectId: string): ProjectMedia | undefined {
  return projectMedia[projectId]?.[0];
}

export interface ProjectLive {
  /** Public deployment shown in the embedded preview. */
  url: string;
  /**
   * Whether the deployment permits being framed. Set from its response
   * headers (no X-Frame-Options, no CSP frame-ancestors restriction). If a
   * site later starts refusing frames, set this to false and the project
   * falls back to its screenshot plus a link.
   */
  embeddable: boolean;
  /** When the headers were last checked. */
  checked: string;
}

/**
 * Live embedded previews. Only projects with a working public deployment
 * belong here; a screenshot is never presented as live.
 */
export const projectLive: Record<string, ProjectLive> = {
  // Both send X-Frame-Options: DENY and frame-ancestors 'none', so they can
  // only be shown as screenshots with an Open link until their headers allow
  // this site to frame them.
  folium: {
    url: 'https://folium-mu.vercel.app',
    embeddable: false,
    checked: '2026-12-24',
  },
  notant: {
    url: 'https://notant.vercel.app',
    embeddable: false,
    checked: '2026-12-24',
  },
  'coach-prospers-world': {
    url: 'https://coachprospersworld.org',
    embeddable: true,
    checked: '2026-11-10',
  },
};
