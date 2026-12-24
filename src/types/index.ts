export type ProjectStatus = 'LIVE' | 'BUILT' | 'IN PROGRESS' | 'RESEARCH' | 'PLANNED';

/** Flat categories for the project collection. A project can sit in several. */
export type ProjectCategory = 'Software' | 'AI' | 'ML' | 'Data' | 'IoT';

/** A screen shown inside a device mockup. Always a real capture, only resized. */
export interface DeviceScreen {
  /** Base path without the width suffix, e.g. /images/projects/folium/device/water */
  src: string;
  /** Available widths of `${src}-${width}.webp`, smallest first. */
  widths: number[];
  /** Pixel size of the largest file, for layout before load. */
  width: number;
  height: number;
  alt: string;
}

/** A project's real interface, shown flat in a browser window or a phone frame. */
export interface ProjectPreview {
  /** Browser window for desktop software, phone frame for mobile-first apps. */
  frame: 'browser' | 'phone';
  /** The screen on the Featured Projects card. */
  screen: DeviceScreen;
  /** More real screens for the project page, in order. */
  gallery?: DeviceScreen[];
  /** What the screens are, where they come from, and when they were captured. */
  caption: string;
}

/** Structured detail used by the project drawer and the generic project page. */
export interface ProjectDetail {
  /** Why the system exists, in one or two sentences. */
  purpose: string;
  /** What it does, as short capability statements. */
  does: string[];
  /** My part, kept apart from the team's. */
  contribution: string[];
  /** One line from input to output. */
  architecture: string;
  decisions: string[];
  limitations: string[];
  /** Verified results only, each traceable to the project's own records. */
  evidence: string[];
}

export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  /** One concise sentence for project cards. */
  summary: string;
  problem?: string;
  system?: string;
  technologies: string[];
  capabilities?: string[];
  scaleStatement?: string;
  cta: string;
  ctaLink: string;
  status: ProjectStatus;
  /** Plain-words status shown on the tag, e.g. "Public prototype". */
  statusLabel?: string;
  featured: boolean;
  liveUrl?: string;
  /** Public source repository. */
  repoUrl?: string;
  isPrivateRepo?: boolean;
  /**
   * False when there is no case-study page for the project; its action then
   * opens the deployed application instead.
   */
  hasCaseStudy?: boolean;
  /** Collection categories (Software, AI, ML, Data, IoT). */
  categories: ProjectCategory[];
  /** My role, in the words used across the site, where it is documented. */
  role?: string;
  /** Short problem line. */
  problemShort?: string;
  /** Technical specialisation line for the Featured Projects cards. */
  specialization?: string;
  /** Built by a team; structured data credits me as a contributor. */
  teamProject?: boolean;
  /** Who it was built with or for, when that matters. */
  context?: string;
  detail?: ProjectDetail;
  preview?: ProjectPreview;
  /** Name on the Featured Projects card, when shorter than the title. */
  cardTitle?: string;
  /** Subtle category on the card. */
  cardCategory?: string;
  /** The problem, in one line, on the card. */
  cardProblem?: string;
  /** What it does, in one or two lines, on the card. */
  cardLine?: string;
  /** One verified figure and what it measures, for cards and archive rows. */
  headline?: { value: string; label: string };
  /** Up to three technologies named on the Featured Projects card. */
  keyTech?: string[];
}

export interface ProjectMedia {
  /** Path under /public. Only genuine screenshots of the running product. */
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

/**
 * Evidence for a team project: every statement here comes from a named
 * source (the project README or the deployed application).
 */
export interface ProjectEvidence {
  organization: string;
  programme: string;
  /** The project's own one-line description. */
  tagline: string;
  overview: string[];
  /** The role as documented, kept apart from what the team built. */
  role: {
    title: string;
    scope: string;
  };
  /** Capabilities of the whole product, credited to the team. */
  teamCapabilities: string[];
  team: {
    name: string;
    role: string;
    isSelf?: boolean;
  }[];
  stack: {
    layer: string;
    items: string[];
  }[];
  /** Optional layered architecture breakdown for systems projects. */
  architecture?: {
    layer: string;
    desc: string;
  }[];
  /** Optional end-to-end data/control flows for architecture visualization. */
  flows?: {
    title: string;
    steps: string[];
  }[];
  /** Optional language implementation status breakdown. */
  languageStatus?: {
    language: string;
    status: string;
  }[];
  /** Optional external resource links (e.g. model/language spaces). */
  resources?: {
    label: string;
    url: string;
  }[];
  /** Where the facts on the page come from (when public). */
  source?: {
    label: string;
    url: string;
  };
}

export interface SkillUse {
  /** Project id from projects.ts. */
  id: string;
  /** What the technology did in that project. */
  use: string;
}

export interface Skill {
  name: string;
  category: string;
  /** How I have used it, in one or two sentences. */
  summary: string;
  /** Projects where it was used, with its responsibility in each. */
  usedIn: SkillUse[];
}

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
  detail?: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  description: string;
  technologies: string[];
  /** Programme or event the role was part of. */
  programme?: string;
  /** Event or tenure dates. */
  period?: string;
  /** City / country where the work took place. */
  location?: string;
  /** Organiser, partnership, or selection context. */
  meta?: string;
  /** The product worked on, linked to its real deployment. */
  project?: {
    name: string;
    url: string;
    /** In-site page presenting the evidence for this work. */
    evidencePath?: string;
  };
}

export interface EducationItem {
  institution: string;
  degree: string;
  location: string;
  status: string;
  currentLevel?: string;
  gpa?: string;
  coursework?: string[];
}

export interface Credential {
  issuer: string;
  title: string;
  /** Kind of credential, e.g. "Verified certification". */
  type: string;
  /** Result, e.g. "Passed". */
  status?: string;
  /** Grade or distinction, e.g. "94.52%". */
  score?: string;
  /** Human-readable achievement date. Only set when the date is known. */
  date?: string;
  /** Machine-readable form of `date` (YYYY-MM-DD). */
  dateISO?: string;
  year?: string;
  /** Scholarship or programme the credential was earned through. */
  program?: string;
  /** Credential identifier exactly as printed on the certificate. */
  credentialId?: string;
  /** Public verification page. Only ever a real issuer URL. */
  verifyUrl?: string;
  /** The actual certificate image, as supplied (under /public). */
  image?: ProjectMedia;
  /** The certificate PDF, as supplied: a /public path or the issuer's URL. */
  pdfUrl?: string;
}

export interface SocialLink {
  platform: string;
  handle: string;
  url: string;
}

export interface BuildingProject {
  title: string;
  subtitle: string;
  description: string;
  status: ProjectStatus;
  statusLabel?: string;
}

export type ResearchStage =
  | 'Research interest'
  | 'Problem exploration'
  | 'Active investigation'
  | 'Experimentation'
  | 'Completed research'
  | 'Publication';

export interface ResearchArea {
  title: string;
  description: string;
  stage: ResearchStage;
  /** Where the work is happening, if anywhere yet. */
  evidence?: string;
}

export interface ResearchSource {
  name: string;
  abbreviation?: string;
}

export interface LeadershipEntryType {
  id: string;
  area: 'community' | 'campus' | 'collaboration';
  areaLabel: string;
  organization: {
    name: string;
    badge?: string;
    badgeTone?: 'lavender' | 'cream' | 'onyx';
    institution?: string;
    programme?: string;
    website?: string;
  };
  role: string;
  appointmentStatus?: string;
  description: string;
  focusAreas?: string[];
  team?: {
    name: string;
    role: string;
    isSelf?: boolean;
  }[];
  links?: {
    label: string;
    url: string;
    isExternal?: boolean;
  }[];
}

export interface CreativePracticeType {
  id: string;
  instrument: string;
  role: string;
  description: string;
  attributes: string[];
}

