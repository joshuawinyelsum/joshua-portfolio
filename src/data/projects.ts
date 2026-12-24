import { Project, ProjectCategory } from '../types';

/**
 * Every project on the site. Each statement is checked against the project's
 * own repository or deployment (see docs/CONTENT_AUDIT.md). Figures are only
 * quoted where a recorded run or measurement exists, with its date.
 */
export const projects: Project[] = [
  {
    id: 'cfss',
    number: '01',
    title: 'Community Field Survey System (CFSS)',
    subtitle: 'Offline-First Field Data Collection & GIS Platform',
    category: 'SYSTEMS & OFFLINE-FIRST ENGINEERING',
    context: 'Built for the University for Development Studies third-trimester field practical programme (TTFPP), run by DCROP',
    problemShort:
      'Students on university field practicals collect household surveys and community maps where there is often no signal, and coordinators have to check that work.',
    specialization: 'Offline-first systems · Geospatial data · Backend APIs',
    description:
      'A progressive web app and API for university field practicals. Students record household and facility surveys and trace community boundaries and roads without a connection; the data syncs when a signal returns, coordinators review it, and administrators manage rosters, cycles and attendance.',
    summary: 'Offline-first survey and GIS platform for university field practicals, with role-based review.',
    problem:
      'Field practical students collect structured survey and map data in rural communities with weak or no internet, and coordinators must review and verify what each group submits.',
    system:
      'A Next.js PWA with a Dexie (IndexedDB) outbox and a service worker, and a FastAPI service on Python 3.12 with SQLAlchemy 2 and Alembic over PostgreSQL. Redis holds shared rate limits and a Celery worker sends email. Maps use Leaflet drawing tools on a MapLibre basemap; Turf computes area, length and self-intersections in the browser, and the server checks them again.',
    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'FastAPI',
      'Python',
      'PostgreSQL',
      'SQLAlchemy',
      'Redis',
      'Leaflet',
      'MapLibre',
      'Turf',
      'Dexie / IndexedDB',
      'Playwright',
      'pytest',
    ],
    capabilities: [
      'Offline survey capture with a durable IndexedDB outbox, Web Locks and retry with backoff',
      'Boundary and road tracing by group leaders, with area, perimeter and self-intersection checks in the browser and on the server',
      'GPS capture with recorded accuracy, and boundary-checked attendance',
      'Separate workflows for students, group leaders, coordinators and administrators',
      'Coordinator review queue with verify or flag decisions, and an audit log',
      'PDF and PNG map reports, and spreadsheet exports for administrators',
      'Rate limits held in Redis and shared across API workers, failing closed',
      '608 backend tests passed (5 skipped) in the 9 November 2026 release-readiness run',
    ],
    scaleStatement:
      'Built and tested, and running on staging only. It has not been piloted with real students or coordinators.',
    cta: 'View Project',
    ctaLink: '/case-study/cfss',
    status: 'BUILT',
    statusLabel: 'Built, staging only',
    featured: true,
    isPrivateRepo: true,
    categories: ['Software', 'Data'],
    role: 'Builder & Engineering Contributor',
    detail: {
      purpose:
        'Field practicals send students into communities with little connectivity. CFSS lets them keep working offline and gives coordinators a single place to review what was collected.',
      does: [
        'Captures household and facility surveys offline and syncs them when a connection returns',
        'Lets group leaders trace community boundaries and roads, with area and perimeter computed automatically',
        'Gives coordinators a review queue to verify or flag submissions',
        'Gives administrators rosters, registration windows, academic cycles, attendance and exports',
      ],
      contribution: [
        'Designed and built the system: API, data model, offline sync, map tools and the role-based interfaces.',
        'Wrote the backend and browser test suites and the release-readiness and staging reports.',
        'No other contributors appear in the repository.',
      ],
      architecture:
        'PWA (Next.js, Dexie outbox, service worker) → FastAPI sync and role APIs → PostgreSQL, with Redis rate limits, a Celery email worker, and Leaflet, MapLibre and Turf for maps',
      decisions: [
        'Every field action is written to the local outbox first, so losing signal never loses work, and replaying a sync is idempotent.',
        'Only group leaders can submit boundary maps; the interface hides the tools and the API refuses the request.',
        'Geometry is computed in the browser for immediate feedback and checked again on the server before it is accepted.',
        'Rate limits live in Redis and fail closed, so several API workers enforce one shared limit.',
      ],
      limitations: [
        'Runs on staging only and is not released to production.',
        'Not yet piloted; it was not used in the 2026 field practical.',
        'Boundary areas are field estimates, not surveyed or statutory boundaries.',
        'In the last full browser run, 16 Playwright tests failed; the readiness report traces them to outdated specs and test-environment issues.',
      ],
      evidence: [
        '608 backend tests passed, 5 skipped, on the final tree (9 November 2026); 603 passed on PostgreSQL 16',
        '147 Playwright tests passed across 26 specifications in the same review',
        'Authorisation probe: 59 of 59 checks passed on PostgreSQL',
        'The service worker serves the app with the network disabled (precache spec: 3 passed)',
      ],
    },
    cardTitle: 'CFSS',
    cardCategory: 'Field data systems',
    cardProblem: 'Field practical students collect data where there is often no signal.',
    cardLine: 'Offline surveys and boundary mapping for the DCROP practicals at UDS, synced for review.',
    headline: { value: '608', label: 'backend tests passing (9 Nov 2026)' },
    keyTech: ['FastAPI', 'Leaflet', 'IndexedDB'],
    preview: {
      frame: 'browser',
      screen: {
        src: '/images/projects/cfss/screens/gis-leader-map',
        widths: [720, 1440],
        width: 1440,
        height: 900,
        alt: 'CFSS group leader map workspace: a draft community boundary over satellite imagery of Bonwire, with its area, perimeter and the GIS register',
      },
      caption: 'Current CFSS build, run locally with fictional demo accounts (23 December 2026): the group leader’s map workspace with a draft boundary.',
    },
  },
  {
    id: 'coach-prospers-world',
    number: '02',
    title: 'Coach Prosper’s World',
    subtitle: 'Production Platform & Operations Infrastructure',
    category: 'FULL-STACK / PLATFORM ENGINEERING',
    description: 'A full-stack production platform engineered for an international youth leadership and mentorship organization, featuring role-based administration, automated SMS notifications, and secure payment processing.',
    summary: 'Production platform for a youth leadership organization: admin roles, SMS alerts and verified payments.',
    problem: 'The organization needed a reliable digital platform to manage member applications, voluntary donations, event discovery, and multi-channel SMS communications while strictly isolating sensitive applicant documentation.',
    system: 'Engineered a modern Next.js App Router architecture backed by PostgreSQL and Prisma ORM, integrating NextAuth role-based authentication, dual-tier Vercel Blob storage for applicant confidentiality, Paystack payment webhooks, and Arkesel SMS gateway automation.',
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'NextAuth.js', 'Paystack', 'Arkesel SMS', 'Tailwind CSS', 'Vercel Blob'],
    capabilities: [
      'Role-based administration & security audit logging',
      'Dual-tier storage isolating private applicant files',
      'Cryptographically verified Paystack donation webhooks',
      'Automated applicant SMS alerts & bulk broadcast messaging',
      'Relational schema modeling with Prisma across 18 data models',
      'Structured SEO (Schema.org JSON-LD, dynamic sitemaps)',
      '167 automated security and integration test cases across 9 test files',
      'Accessible, mobile-first responsive design',
    ],
    scaleStatement: 'Active in production at coachprospersworld.org with automated payment verification, applicant privacy vaulting, and multi-channel SMS notifications.',
    cta: 'Explore Case Study',
    ctaLink: '/case-study/coach-prospers-world',
    status: 'LIVE',
    statusLabel: 'Live in production',
    featured: false,
    liveUrl: 'https://coachprospersworld.org',
    isPrivateRepo: true,
    categories: ['Software'],
    role: 'Software & Technology Lead',
    headline: { value: '167', label: 'security and integration tests' },
  },
  {
    id: 'mastery-os',
    number: '03',
    title: 'MasteryOS',
    subtitle: 'Active Recall & Spaced Repetition Learning Engine',
    category: 'APPLICATION ARCHITECTURE & DATA SYSTEMS',
    description: 'A personal learning system engineered around active retrieval, dependency bottleneck detection, and deterministic SM-2 spaced repetition scheduling.',
    summary: 'A learning engine built on active recall, prerequisite graphs and deterministic SM-2 spaced repetition.',
    problem: 'Traditional learning tools treat studying as passive note-taking or unstructured flashcard flipping, failing to diagnose conceptual prerequisite gaps, enforce genuine recall effort, or optimize long-term retention intervals.',
    system: 'Engineered with Next.js 15, React 19, TypeScript, and Prisma ORM on PostgreSQL. Implements an SM-2 spaced repetition algorithm, DAG prerequisite cycle detection using Depth-First Search, an active recall review session engine, and diagnostic failure tracking.',
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Vitest', 'React Flow', 'Tailwind CSS', 'Zod'],
    capabilities: [
      'Deterministic SM-2 spaced repetition scheduling algorithm',
      'Active retrieval enforcement (reference explanations strictly hidden during recall)',
      'Prerequisite dependency graph with DAG cycle detection via Depth-First Search',
      'Failure diagnostics tracking specific retrieval bottlenecks to prerequisite roots',
      'Append-only review history with transactional schedule state updates',
      'Relational schema modeling with Prisma across courses, concepts, dependencies, and reviews',
      'Vitest unit tests covering scheduling boundary values and DAG validation',
      'Responsive interface with React Flow graph visualizations and keyboard shortcuts',
    ],
    scaleStatement: 'Engineered with strict type safety, transactional review persistence, and verified scheduling and cycle-detection unit test suites.',
    cta: 'Explore Case Study',
    ctaLink: '/case-study/mastery-os',
    status: 'BUILT',
    statusLabel: 'Built, not deployed',
    featured: false,
    categories: ['Software', 'Data'],
  },
  {
    id: 'notant',
    number: '03',
    title: 'Notant',
    subtitle: 'Examination Marking from Phone Photographs',
    category: 'COMPUTER VISION · DOCUMENT UNDERSTANDING',
    problemShort:
      'Automated marking usually needs special answer sheets, pencils and scanners, so most examiners still mark by hand.',
    specialization: 'Document image processing · Assessment workflows · Backend systems',
    description:
      'An examination assessment system for lecturers and examiners. It reads multiple-choice answer sheets photographed on ordinary phones, marks them against versioned answer keys, and sends every uncertain reading to a person before results are published. Written scripts are photographed into the same workflow and marked by hand against a marking scheme.',
    summary: 'Marks multiple-choice answer sheets from ordinary phone photos and sends every uncertain reading to a person.',
    problem:
      'Optical marking usually needs special answer sheets, pencils and scanners, so most examiners still mark by hand. Reading sheets from phone photographs is harder: light, angle, blur and faint marks vary, and a silent misreading changes a candidate’s result.',
    system:
      'A Next.js PWA with in-browser camera capture, and a FastAPI service with SQLAlchemy 2 and Alembic on PostgreSQL. A Celery worker on Redis runs the reading engine: OpenCV registers each photo against the blank sheet, then every bubble is read as shaded, empty or uncertain. Question papers are read from PDF text or with Tesseract OCR, and nothing extracted is used until a person confirms it.',
    technologies: ['Python', 'FastAPI', 'OpenCV', 'NumPy', 'Tesseract OCR', 'PostgreSQL', 'SQLAlchemy', 'Celery', 'Redis', 'Next.js', 'Playwright'],
    capabilities: [
      'Page detection and perspective correction from phone photos, with blur, darkness, glare and framing checks that ask for a retake',
      'Bubble reading that never chooses between two marks or completes a partial candidate number',
      'Review of every uncertain reading on the uploaded photo, with audited corrections',
      'Versioned answer keys, entered in a grid, imported from CSV or Excel, or scanned from a marked sheet',
      'Hand marking of written scripts against versioned marking schemes, with submit, approve and finalise steps',
      'Results published (locked) by an authorised person and exported as CSV',
    ],
    scaleStatement:
      'Deployed for testing. Reading accuracy has been measured only on synthetic photographs; there is no accuracy figure for real examinations yet, and it is not used for real examination records.',
    cta: 'View Project',
    ctaLink: '/case-study/notant',
    status: 'IN PROGRESS',
    statusLabel: 'In development',
    featured: true,
    liveUrl: 'https://notant.vercel.app',
    isPrivateRepo: true,
    categories: ['Software', 'AI', 'Data'],
    role: 'Lead Engineer',
    detail: {
      purpose:
        'Examiners mark by hand because optical marking needs special sheets and scanners. Notant tests whether an ordinary phone photo can be read reliably enough, provided every doubtful reading is decided by a person.',
      does: [
        'Reads multiple-choice answer sheets and candidate numbers from phone photographs',
        'Checks each photo for blur, darkness, glare and framing, and asks for a retake when it fails',
        'Marks readings against a versioned answer key and sends uncertain ones to review',
        'Reads question papers and marking schemes from PDF text or OCR, for a person to confirm',
        'Supports hand marking of written scripts, then publishes and exports results',
      ],
      contribution: [
        'Designed and built the system: reading engine, API, data model, background worker, web app and test suites.',
        'Set the review rule the system is built around: the engine reports uncertainty instead of guessing, and a person decides.',
      ],
      architecture:
        'Phone camera (PWA) → FastAPI upload → Celery worker: photo checks, registration, bubble reading → review queue → marking against an answer-key version → published results',
      decisions: [
        'Marks are read by deterministic image processing, not a learned model, so every decision can be traced to pixels and thresholds.',
        'Each bubble is reported as shaded, empty or uncertain; the engine never picks between two marks.',
        'Reading and marking are separate steps, and every result records the answer-key version it was marked against.',
        'Text read from question papers is never applied until a person confirms it.',
      ],
      limitations: [
        'Accuracy is measured only on synthetic sheets. Of 52,000 synthetic answers, 82.8% were read correctly without review, 17.2% went to a person, and 1 was misread without a flag. Glare is the weakest condition.',
        'No real-sheet or multi-device evaluation yet; its own release gates require at least 100 real sheets and 3 devices.',
        'Written answers are marked by people. There is no automatic theory marking and no handwriting recognition.',
        'Deployed for testing only, not for real examination records.',
      ],
      evidence: [
        'Latest full backend run: 334 tests, 333 passed, 1 skipped (5 December 2026)',
        'Browser end-to-end: 24 of 24 tests passed in the same run',
        'Held-out synthetic benchmark (engine 2.0.0): 260 sheets across 13 capture conditions',
        'Regression run on the hosted deployment with synthetic sheets (21 December 2026)',
      ],
    },
    cardCategory: 'Document processing',
    cardProblem: 'Machine marking usually needs special sheets and scanners.',
    cardLine: 'Reads answer sheets from phone photos with OpenCV; a person decides every doubt.',
    headline: { value: '1 in 52,000', label: 'synthetic answers misread unflagged' },
    keyTech: ['OpenCV', 'FastAPI', 'Next.js'],
    preview: {
      frame: 'browser',
      screen: {
        src: '/images/projects/notant/screens/review-desktop',
        widths: [720, 1440],
        width: 1440,
        height: 900,
        alt: 'Notant review of a photographed answer sheet: the sheet with every reading outlined, 37 things for a person to check, and the answer grid',
      },
      gallery: [
        {
          src: '/images/projects/notant/screens/scan',
          widths: [390, 780],
          width: 780,
          height: 1688,
          alt: 'Notant scan screen with Take a photo and Upload photos or a PDF, and tips for a good photo',
        },
        {
          src: '/images/projects/notant/screens/result-provisional',
          widths: [390, 780],
          width: 780,
          height: 1688,
          alt: 'Notant provisional result: score so far 30 of 200, with 29 answers still to be checked by a person',
        },
        {
          src: '/images/projects/notant/screens/review-faint-mark',
          widths: [390, 780],
          width: 780,
          height: 1688,
          alt: 'Notant review screen zoomed on the photographed answer row, asking a person to decide a faint mark',
        },
      ],
      caption: 'Current Notant build, run locally (24 December 2026) with synthetic demonstration sheets and a demo account. Laptop: the review of a photographed sheet. Phone: scan, a provisional result and a faint mark.',
    },
  },
  {
    id: 'agrichem',
    number: '06',
    title: 'AgriChem Data Research',
    subtitle: 'Ghana Cocoa Agricultural-Chemical Data Pipeline',
    category: 'DATA ENGINEERING & RESEARCH',
    description: 'An evidence-backed data research pipeline investigating pesticide residues and regulatory data in Ghana\'s cocoa sector, with machine-verified quotes, OCR parsing, and canonical schema harmonization.',
    summary: 'A reproducible data pipeline for pesticide-residue records in Ghana\'s cocoa sector, with verified evidence.',
    problem: 'Pesticide residue data and chemical usage records in Ghana\'s agricultural sector are fragmented across legacy PDFs, regulatory registries, and academic theses, characterized by OCR anomalies, inconsistent reporting formats, and undefined notation.',
    system: 'A reproducible Python pipeline with SHA-256 checksum-locked sources, coordinate-based table parsers, Tesseract OCR fallback, and an automated Pytest test suite that verifies 346 verbatim quote evidence items against source pages.',
    technologies: ['Python', 'PyMuPDF', 'Pytest', 'OCR (Tesseract)', 'Schema Analysis', 'Data Quality'],
    capabilities: [
      'Coordinate-based PDF table parsing with independent cell cross-checking',
      'SHA-256 checksum locking of all immutable raw sources and legacy references',
      'Machine-verified evidence register: 346 verbatim quotes verified against exact pages',
      'Canonical long-format dataset generation (708 observations across water, soil, and beans)',
      'Explicit missing-value semantics distinguishing non-detects (ND) from limits (<x)',
      'Re-publication analysis disambiguating repeated publications from independent corroboration',
      'Automated Pytest validation suite enforcing schema rules and data provenance',
    ],
    scaleStatement: 'A reproducible data engineering pipeline with 346 machine-verified evidence quotes, checksum locks, and automated schema validation tests.',
    cta: 'Explore Case Study',
    ctaLink: '/case-study/agrichem',
    status: 'RESEARCH',
    featured: false,
    categories: ['Data'],
    role: 'Researcher & data engineer',
    headline: { value: '346', label: 'quotes verified against source pages' },
  },
];

/**
 * Team work presented through an evidence page (see projectEvidence.ts)
 * rather than the long-form case study.
 */
export const deployedWork: Project[] = [
  {
    id: 'folium',
    number: '02',
    title: 'Folium',
    subtitle: 'Tomato Leaf Screening & Farm Water Advice',
    category: 'KELNODE LABS · NORTHERN GHANA INNOVATION HACKATHON 2026',
    context: 'KelNode Labs team project, Northern Ghana Innovation Hackathon 2026',
    problemShort:
      'Smallholder farmers often depend on informal advice to judge crop disease and to decide when to water.',
    specialization: 'Computer vision · Transfer learning · Model evaluation',
    description:
      'An agricultural prototype for smallholder farmers in Northern Ghana. A farmer photographs a tomato leaf and gets a screening result, not a diagnosis, or a request to retake the photo when the image or the model is not reliable enough. The same app gives FAO-56 irrigation advice from weather data and controls a simulated ESP32 irrigation unit.',
    summary:
      'Tomato-leaf screening from phone photos that abstains when unsure, with FAO-56 water advice, in an installable app.',
    problem:
      'Crop disease advice for smallholder farmers often comes informally and late, and a phone photo taken in a field looks nothing like the clean leaf images most plant-disease models are trained on.',
    technologies: ['PyTorch', 'torchvision', 'EfficientNet-B0', 'Python', 'FastAPI', 'PostgreSQL', 'React', 'TypeScript', 'FAO-56', 'ESP32 (Wokwi)'],
    cta: 'View Project',
    ctaLink: '/case-study/folium',
    status: 'LIVE',
    statusLabel: 'Public prototype',
    featured: true,
    liveUrl: 'https://folium-mu.vercel.app',
    isPrivateRepo: true,
    categories: ['Software', 'AI', 'ML', 'IoT'],
    role: 'Product / Tech Lead',
    teamProject: true,
    detail: {
      purpose:
        'Folium tests whether a phone photo can give a smallholder farmer a useful first screening of a tomato leaf, and whether the system can tell when it should not answer.',
      does: [
        'Screens tomato-leaf photos for five classes: healthy, leaf blight, leaf curl, septoria leaf spot and verticillium wilt',
        'Checks photo quality, framing and familiarity before the model answers, and abstains below a 0.75 confidence limit',
        'Presents results as screening guidance with a next step, such as showing the plant to an extension officer',
        'Gives FAO-56 irrigation advice using Open-Meteo forecasts',
        'Controls a two-zone irrigation unit simulated on an ESP32 in Wokwi, labelled Simulated throughout',
      ],
      contribution: [
        'Product and technical lead in a five-person team; the prototype, pitch and field research were team work.',
        'Wrote most of the leaf-screening code: dataset manifests and audits, EfficientNet-B0 transfer learning, evaluation, calibration and the abstention gates.',
        'Ran the robustness and independent field-photo evaluations and recorded the readiness decisions.',
      ],
      architecture:
        'Phone photo → quality, framing and familiarity gates → EfficientNet-B0 (fine-tuned) → calibrated confidence gate → screening result in the PWA',
      decisions: [
        'Fine-tuned an ImageNet-pretrained EfficientNet-B0 in two phases (head first, then later blocks) instead of training from scratch; it held up far better under capture shift (macro-F1 0.663 against 0.487).',
        'Split the data by capture order rather than at random, and sealed a test set that is still unopened, to avoid optimistic scores from near-identical photos.',
        'Calibrated confidence with temperature scaling and set a 0.75 limit: the model answers fewer photos but is right more often when it does.',
        'Turned the field results into a per-class rule: only healthy and leaf curl are named; other predictions say a problem was seen but not which.',
      ],
      limitations: [
        'Trained on one Ghanaian field dataset (CCMT) from one camera model; wilt labels are provisional.',
        'On independent iPhone photos from Bangladesh, leaf curl was recognised in 212 of 212 cases but blight in 0 of 50, and 37% of out-of-scope photos were still given a disease name.',
        'Not validated in the field and not suitable for treatment decisions.',
        'The hosted model service is currently offline, so the public prototype cannot run new leaf checks.',
      ],
      evidence: [
        'Macro-F1 0.682 on 786 validation photos, against 0.628 for the from-scratch baseline',
        'Expected calibration error 0.063',
        'At the 0.75 limit: 34% of validation photos answered, 92.9% of those answers correct (not independent data)',
        'Dataset audit: no exact or near-duplicate photos across the train, validation and test splits',
      ],
    },
    cardCategory: 'Computer vision',
    cardProblem: 'Smallholder farmers rely on informal advice to judge crop disease.',
    cardLine: 'Tomato-leaf screening with a fine-tuned EfficientNet-B0 that abstains when unsure.',
    headline: { value: '0.682', label: 'macro-F1, 786 validation photos' },
    keyTech: ['PyTorch', 'EfficientNet-B0', 'FastAPI'],
    preview: {
      frame: 'browser',
      screen: {
        src: '/images/projects/folium/screens/water-advice',
        widths: [720, 1440],
        width: 1440,
        height: 900,
        alt: 'Folium water advice for a tomato plot: no water needed today, with the reasons and a note that Folium is not sure because rain was not recorded',
      },
      caption: 'Current Folium build with a demo farm (23 December 2026): FAO-56 water advice that says when it is unsure. The leaf model could not run locally, so no new leaf-screening result was captured.',
    },
  },
  {
    id: 'mabia-ai',
    number: '08',
    title: 'MABIA AI',
    subtitle: 'CHPS Emergency Response, Voice Outreach and Nutrition Coordination Platform',
    category: 'UNICEF STARTUP LAB · AI FOR NURTURING CARE HACKATHON 2026',
    description: 'An offline-first voice outreach, maternal healthcare emergency response and nutrition coordination platform designed for community healthcare in Northern Ghana.',
    summary: 'Offline-first voice outreach, maternal emergency response and nutrition coordination for community healthcare in Northern Ghana.',
    technologies: ['React', 'Vite', 'PWA', 'IndexedDB', 'Python', 'FastAPI', 'SQLAlchemy', 'PostgreSQL'],
    cta: 'View Project Evidence',
    ctaLink: '/case-study/mabia-ai',
    status: 'LIVE',
    statusLabel: 'Public prototype',
    featured: false,
    liveUrl: 'https://mabia-ai.vercel.app/login',
    repoUrl: 'https://github.com/NasamuAlhassan/Mabia-AI',
    categories: ['Software', 'AI'],
    role: 'Full-stack and design',
    teamProject: true,
  },
];

/**
 * Smaller work listed only in the project collection. No case-study page;
 * the collection's detail panel and the public links carry it.
 */
export const otherWork: Project[] = [
  {
    id: 'tribe-fuego',
    number: '09',
    title: 'Tribe Fuego',
    subtitle: 'Artist Website and Enquiry Admin',
    category: 'WEB PLATFORM',
    description:
      'Website and enquiry admin for Tribe Fuego, a jazz-gospel bassist, arranger, educator and speaker. The public site has a site-wide audio player that keeps playing between pages and an enquiry page for each booking service; the private admin is an inbox that moves each enquiry from new to completed.',
    summary: 'Artist website with a persistent audio player and an enquiry admin, on Next.js and PostgreSQL.',
    technologies: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Zod', 'Resend', 'Vitest', 'Playwright'],
    cta: 'Visit site',
    ctaLink: '',
    status: 'LIVE',
    statusLabel: 'Live',
    featured: false,
    liveUrl: 'https://tribefuego.vercel.app',
    hasCaseStudy: false,
    categories: ['Software'],
    role: 'Developer',
  },
  {
    id: 'portfolio',
    number: '10',
    title: 'This Portfolio',
    subtitle: 'Prerendered React Site with Structured Data',
    category: 'WEB',
    description:
      'This site. React, TypeScript and Vite, prerendered at build time so the content and JSON-LD are in the first HTML response, with an llms.txt summary for AI assistants and a serverless contact endpoint.',
    summary: 'This site: prerendered React with structured data, llms.txt and a tested contact endpoint.',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Vercel'],
    cta: 'Source',
    ctaLink: '',
    status: 'LIVE',
    statusLabel: 'Live',
    featured: false,
    liveUrl: 'https://joshua-winyelsum.vercel.app',
    repoUrl: 'https://github.com/joshuawinyelsum/joshua-portfolio',
    hasCaseStudy: false,
    categories: ['Software'],
    role: 'Designer and developer',
  },
];

/** Featured Projects: exactly these three, in this order, with equal weight. */
export const featuredProjectIds = ['cfss', 'folium', 'notant'] as const;

const everyProject = [...projects, ...deployedWork, ...otherWork];

export const featuredProjects: Project[] = featuredProjectIds.map((id) => everyProject.find((p) => p.id === id)!);

/** The full collection: featured first, then the rest by strength of evidence. */
const collectionOrder = ['cfss', 'folium', 'notant', 'coach-prospers-world', 'mabia-ai', 'mastery-os', 'agrichem', 'tribe-fuego', 'portfolio'];
export const allProjects: Project[] = [
  ...collectionOrder.flatMap((id) => everyProject.filter((p) => p.id === id)),
  ...everyProject.filter((p) => !collectionOrder.includes(p.id)),
];

export const PROJECT_CATEGORIES: ProjectCategory[] = ['Software', 'AI', 'ML', 'Data', 'IoT'];

/** Label for a project's public deployment, matching its status. */
export function liveLabel(project: Project): string {
  if (project.status === 'IN PROGRESS') return 'Test deployment';
  if (project.statusLabel === 'Public prototype') return 'Open prototype';
  return 'Live site';
}

/** The in-site page for a project, if it has one. */
export function projectPath(project: Project): string | undefined {
  if (project.hasCaseStudy === false) return undefined;
  return project.ctaLink.startsWith('/') ? project.ctaLink : undefined;
}
