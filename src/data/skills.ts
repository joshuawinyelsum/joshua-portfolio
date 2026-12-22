import { Skill } from '../types';

/**
 * The Engineering Stack. Every entry is backed by a project's own code or
 * dependency manifest (see docs/CONTENT_AUDIT.md). `usedIn` names the
 * responsibility the technology had in each project, not just its presence.
 */
export const skills: Skill[] = [
  // Programming Languages
  {
    name: 'Python',
    category: 'Programming Languages',
    summary: 'My main language for backend services, data pipelines and model training and evaluation.',
    usedIn: [
      { id: 'folium', use: 'FastAPI service, leaf-model training and evaluation code' },
      { id: 'notant', use: 'API, background reading worker and image processing' },
      { id: 'cfss', use: 'FastAPI backend and its 695 test functions' },
      { id: 'agrichem', use: 'Extraction, verification and validation pipeline' },
    ],
  },
  {
    name: 'TypeScript',
    category: 'Programming Languages',
    summary: 'The language of every web client and full-stack application I build.',
    usedIn: [
      { id: 'coach-prospers-world', use: 'Full-stack Next.js platform' },
      { id: 'cfss', use: 'Offline-first Next.js client' },
      { id: 'folium', use: 'Installable React PWA' },
      { id: 'notant', use: 'Next.js PWA for setup, upload and review' },
      { id: 'mastery-os', use: 'Application, scheduling and graph services' },
    ],
  },
  {
    name: 'JavaScript',
    category: 'Programming Languages',
    summary: 'The runtime under all my web work; most new code is written in TypeScript.',
    usedIn: [
      { id: 'mabia-ai', use: 'CHPS Progressive Web App (React and Vite)' },
      { id: 'coach-prospers-world', use: 'Browser and Node.js runtime' },
    ],
  },
  {
    name: 'SQL',
    category: 'Programming Languages',
    summary: 'Schema design, constraints, migrations and query work in PostgreSQL.',
    usedIn: [
      { id: 'coach-prospers-world', use: '18 relational models' },
      { id: 'cfss', use: 'Survey, respondent and spatial records' },
      { id: 'notant', use: 'Examinations, answer keys and audited results' },
      { id: 'folium', use: 'Farm records with row-level security' },
    ],
  },
  {
    name: 'HTML / CSS',
    category: 'Programming Languages',
    summary: 'Accessible, responsive interfaces, including this site.',
    usedIn: [
      { id: 'coach-prospers-world', use: 'Public site and administration screens' },
      { id: 'folium', use: 'Mobile-first farmer interface' },
    ],
  },
  {
    name: 'Visual Basic .NET (VB.NET)',
    category: 'Programming Languages',
    summary: 'Desktop programming from the Visual Programming course at UDS. Not used in a portfolio project.',
    usedIn: [],
  },

  // Backend & Application Engineering
  {
    name: 'FastAPI',
    category: 'Backend & Application Engineering',
    summary: 'Typed Python APIs with dependency-injected access control, validation and background work.',
    usedIn: [
      { id: 'cfss', use: 'Role-isolated API for students, coordinators and administrators' },
      { id: 'folium', use: 'Screening, water-guidance and device APIs' },
      { id: 'notant', use: 'Examination, upload, review and export API' },
    ],
  },
  {
    name: 'Next.js',
    category: 'Backend & Application Engineering',
    summary: 'App Router applications with server routes, both as full-stack apps and as clients for Python APIs.',
    usedIn: [
      { id: 'coach-prospers-world', use: 'Full-stack production platform' },
      { id: 'cfss', use: 'Offline-first field client' },
      { id: 'notant', use: 'Installable PWA front end' },
      { id: 'mastery-os', use: 'Full-stack learning application' },
    ],
  },
  {
    name: 'Node.js',
    category: 'Backend & Application Engineering',
    summary: 'Server-side JavaScript for route handlers, webhooks and messaging.',
    usedIn: [{ id: 'coach-prospers-world', use: 'Payment webhooks and SMS automation' }],
  },
  {
    name: 'REST APIs',
    category: 'Backend & Application Engineering',
    summary: 'Resource-oriented APIs with explicit contracts, validation and error handling.',
    usedIn: [
      { id: 'cfss', use: 'Survey sync and administration endpoints' },
      { id: 'notant', use: 'Documented API contract for the PWA' },
      { id: 'folium', use: 'Farm, water, screening and device endpoints' },
      { id: 'coach-prospers-world', use: 'Applications, donations and events' },
    ],
  },
  {
    name: 'Authentication & Access Control',
    category: 'Backend & Application Engineering',
    summary: 'Sessions, JWTs and role-based access enforced on the server, not only in the interface.',
    usedIn: [
      { id: 'coach-prospers-world', use: 'NextAuth roles and admin security middleware' },
      { id: 'cfss', use: 'JWT auth with role-isolated workflows' },
      { id: 'notant', use: 'Accounts, workspaces and roles' },
    ],
  },
  {
    name: 'Celery & Redis',
    category: 'Backend & Application Engineering',
    summary: 'Background workers for slow jobs, so requests return quickly.',
    usedIn: [
      { id: 'notant', use: 'Asynchronous answer-sheet reading' },
      { id: 'cfss', use: 'Batch exports and notification outbox' },
    ],
  },
  {
    name: 'Webhooks & Idempotency',
    category: 'Backend & Application Engineering',
    summary: 'Verifying signed events and processing retries safely.',
    usedIn: [{ id: 'coach-prospers-world', use: 'Paystack webhooks with HMAC-SHA512 verification' }],
  },

  // Computer Vision & Machine Learning
  {
    name: 'PyTorch & torchvision',
    category: 'Computer Vision & Machine Learning',
    summary: 'Training, evaluating and serving image classifiers, including controlled robustness experiments.',
    usedIn: [{ id: 'folium', use: 'Tomato-leaf classifiers, training engine and inference worker' }],
  },
  {
    name: 'timm',
    category: 'Computer Vision & Machine Learning',
    summary: 'Pretrained vision backbones for classifiers.',
    usedIn: [{ id: 'folium', use: 'Backbones for the multi-crop leaf classifier' }],
  },
  {
    name: 'Transfer Learning (EfficientNet-B0)',
    category: 'Computer Vision & Machine Learning',
    summary: 'Fine-tuning an ImageNet-pretrained network on a small, domain-specific image set.',
    usedIn: [{ id: 'folium', use: 'Production leaf model, fine-tuned on Ghanaian tomato photos (CCMT)' }],
  },
  {
    name: 'OpenCV & NumPy',
    category: 'Computer Vision & Machine Learning',
    summary: 'Classical image processing: page detection, perspective correction, thresholds and mark reading.',
    usedIn: [{ id: 'notant', use: 'Finding, flattening and reading answer sheets from phone photos' }],
  },
  {
    name: 'OCR (Tesseract)',
    category: 'Computer Vision & Machine Learning',
    summary: 'Text recognition as a fallback when a document has no usable text layer.',
    usedIn: [
      { id: 'notant', use: 'Reading question papers and marking schemes' },
      { id: 'agrichem', use: 'Scanned regulatory registry pages' },
    ],
  },
  {
    name: 'Calibration & Abstention',
    category: 'Computer Vision & Machine Learning',
    summary:
      'Measuring whether a model’s confidence can be trusted, and refusing to answer when inputs are poor or unfamiliar.',
    usedIn: [
      { id: 'folium', use: 'Quality, framing, familiarity and 0.75 confidence gates' },
      { id: 'notant', use: 'Uncertain marks always go to a person' },
    ],
  },
  {
    name: 'Model Evaluation',
    category: 'Computer Vision & Machine Learning',
    summary:
      'Quarantined test sets, out-of-distribution benchmarks, per-class metrics and pre-registered decision rules.',
    usedIn: [
      { id: 'folium', use: 'Held-out and out-of-distribution evaluation of leaf models' },
      { id: 'notant', use: 'Evaluation tool waiting for hand-checked real sheets' },
    ],
  },
  {
    name: 'Tɛkyerɛma Speech Integration',
    category: 'Computer Vision & Machine Learning',
    summary:
      'Integrating Prince Alhassan Nasamu’s Tɛkyerɛma speech recognition, synthesis and translation models. The models are his work; the integration is mine.',
    usedIn: [{ id: 'folium', use: 'Voice questions and spoken answers in Ghanaian languages' }],
  },

  // Data Engineering & Storage
  {
    name: 'PostgreSQL',
    category: 'Data Engineering & Storage',
    summary: 'The database behind every system I have built, with constraints doing real work.',
    usedIn: [
      { id: 'coach-prospers-world', use: 'Production data' },
      { id: 'cfss', use: 'Staging database for tests and verification' },
      { id: 'folium', use: 'Farm data with row-level security' },
      { id: 'notant', use: 'Examination and result records' },
      { id: 'mastery-os', use: 'Concepts, dependencies and review history' },
    ],
  },
  {
    name: 'SQLAlchemy & Alembic',
    category: 'Data Engineering & Storage',
    summary: 'Python data models and versioned schema migrations.',
    usedIn: [
      { id: 'folium', use: 'Async models and migrations' },
      { id: 'notant', use: 'Persistence layer and migrations' },
      { id: 'cfss', use: 'Backend models and migrations' },
    ],
  },
  {
    name: 'Prisma',
    category: 'Data Engineering & Storage',
    summary: 'Type-safe relational models and transactions in TypeScript applications.',
    usedIn: [
      { id: 'coach-prospers-world', use: '18 relational models' },
      { id: 'mastery-os', use: 'Transactional review scheduling' },
    ],
  },
  {
    name: 'IndexedDB (Dexie)',
    category: 'Data Engineering & Storage',
    summary: 'Durable storage in the browser so work survives without a connection.',
    usedIn: [
      { id: 'cfss', use: 'Offline survey drafts and the sync queue' },
      { id: 'mabia-ai', use: 'Offline records in the CHPS web app' },
    ],
  },
  {
    name: 'Relational Modelling',
    category: 'Data Engineering & Storage',
    summary: 'Designing schemas where the database enforces the rules, not only the application.',
    usedIn: [
      { id: 'coach-prospers-world', use: 'Members, applications, donations, events and audit logs' },
      { id: 'notant', use: 'Versioned answer keys and audited corrections' },
      { id: 'mastery-os', use: 'Concept dependency graph' },
    ],
  },
  {
    name: 'PDF Extraction (PyMuPDF)',
    category: 'Data Engineering & Storage',
    summary: 'Coordinate-based extraction of tables and text from complex PDFs.',
    usedIn: [{ id: 'agrichem', use: 'Residue tables from theses and reports' }],
  },
  {
    name: 'Data Validation & Provenance',
    category: 'Data Engineering & Storage',
    summary: 'Checksum-locked sources, verified quotations and manifests, so every number can be traced.',
    usedIn: [
      { id: 'agrichem', use: '7 checksum-locked sources and 346 verified quotes' },
      { id: 'folium', use: 'SHA-256 dataset manifests and provenance records' },
    ],
  },

  // Frontend Engineering
  {
    name: 'React',
    category: 'Frontend Engineering',
    summary: 'Component-based interfaces for every web client I build.',
    usedIn: [
      { id: 'folium', use: 'Farmer PWA' },
      { id: 'mabia-ai', use: 'CHPS web app and interface' },
      { id: 'notant', use: 'Exam setup and review screens' },
      { id: 'coach-prospers-world', use: 'Platform interface' },
    ],
  },
  {
    name: 'PWA & Web Push',
    category: 'Frontend Engineering',
    summary: 'Installable apps that keep working offline and can notify the user.',
    usedIn: [
      { id: 'folium', use: 'Installable app with farm alerts' },
      { id: 'mabia-ai', use: 'Offline-first CHPS app' },
      { id: 'notant', use: 'Installable assessor app with camera capture' },
    ],
  },
  {
    name: 'Tailwind CSS',
    category: 'Frontend Engineering',
    summary: 'Utility-first styling with design tokens.',
    usedIn: [
      { id: 'coach-prospers-world', use: 'Platform styling' },
      { id: 'cfss', use: 'Field client styling' },
      { id: 'mastery-os', use: 'Application styling' },
    ],
  },
  {
    name: 'React Flow',
    category: 'Frontend Engineering',
    summary: 'Interactive graph visualisation.',
    usedIn: [{ id: 'mastery-os', use: 'Prerequisite dependency graph' }],
  },
  {
    name: 'Vite',
    category: 'Frontend Engineering',
    summary: 'Build tooling for single-page apps, including this site.',
    usedIn: [
      { id: 'folium', use: 'Web app build' },
      { id: 'mabia-ai', use: 'CHPS app build' },
    ],
  },

  // Systems, Infrastructure & Reliability
  {
    name: 'Pytest',
    category: 'Systems, Infrastructure & Reliability',
    summary: 'Backend and pipeline tests run against real databases, not mocks, where it matters.',
    usedIn: [
      { id: 'cfss', use: '695 test functions across 98 files' },
      { id: 'notant', use: '252 backend tests passing in the latest recorded run' },
      { id: 'folium', use: 'API and machine-learning test suites' },
      { id: 'agrichem', use: 'Schema, limit and provenance checks' },
    ],
  },
  {
    name: 'Vitest',
    category: 'Systems, Infrastructure & Reliability',
    summary: 'Unit tests for TypeScript services and interface logic.',
    usedIn: [
      { id: 'mastery-os', use: 'Scheduling formulas and cycle detection' },
      { id: 'folium', use: 'Web app tests' },
    ],
  },
  {
    name: 'Playwright',
    category: 'Systems, Infrastructure & Reliability',
    summary: 'End-to-end browser tests against running builds.',
    usedIn: [
      { id: 'cfss', use: '25 end-to-end specifications' },
      { id: 'notant', use: '16 end-to-end tests passing' },
    ],
  },
  {
    name: 'GitHub Actions CI',
    category: 'Systems, Infrastructure & Reliability',
    summary: 'Tests and checks on every push.',
    usedIn: [
      { id: 'folium', use: 'CI workflow' },
      { id: 'notant', use: 'CI workflow' },
      { id: 'cfss', use: 'CI workflow' },
    ],
  },
  {
    name: 'Docker',
    category: 'Systems, Infrastructure & Reliability',
    summary: 'Reproducible local services and deployable API images.',
    usedIn: [
      { id: 'folium', use: 'API container and local database' },
      { id: 'notant', use: 'API and worker images' },
      { id: 'cfss', use: 'Local services' },
    ],
  },
  {
    name: 'Cloud Deployment',
    category: 'Systems, Infrastructure & Reliability',
    summary: 'Vercel for web apps; Railway and Supabase for APIs, databases and storage.',
    usedIn: [
      { id: 'coach-prospers-world', use: 'Production on Vercel' },
      { id: 'folium', use: 'Vercel, Railway and Supabase' },
    ],
  },
  {
    name: 'Git & Linux',
    category: 'Systems, Infrastructure & Reliability',
    summary: 'Version control and the command line, every day.',
    usedIn: [
      { id: 'folium', use: 'Shared repository with the team' },
      { id: 'agrichem', use: 'Reproducible pipeline runs' },
    ],
  },

  // Geospatial & Edge Systems
  {
    name: 'Leaflet & MapLibre GIS',
    category: 'Geospatial & Edge Systems',
    summary: 'Interactive maps for capturing and checking locations and boundaries.',
    usedIn: [{ id: 'cfss', use: 'Community boundaries and survey locations' }],
  },
  {
    name: 'GPS Capture & Geofencing',
    category: 'Geospatial & Edge Systems',
    summary: 'Accuracy thresholds on the device and boundary checks on the server.',
    usedIn: [{ id: 'cfss', use: 'Filtering poor fixes before a location is recorded' }],
  },
  {
    name: 'ESP32 (Wokwi Simulation)',
    category: 'Geospatial & Edge Systems',
    summary: 'Microcontroller firmware, so far in simulation only. Physical hardware is planned.',
    usedIn: [{ id: 'folium', use: 'Two-zone irrigation controller with fail-safes' }],
  },
  {
    name: 'Device Telemetry over HTTPS',
    category: 'Geospatial & Edge Systems',
    summary: 'Sensor readings and commands between a device and an API, using polling rather than MQTT.',
    usedIn: [{ id: 'folium', use: 'Telemetry and expiring pump commands' }],
  },
  {
    name: 'FAO-56 Water Modelling',
    category: 'Geospatial & Edge Systems',
    summary: 'Evapotranspiration and root-zone water balance from weather and crop inputs.',
    usedIn: [{ id: 'folium', use: 'Irrigation advice that gives no amount when inputs are too uncertain' }],
  },
];

export const skillCategories = [
  'Programming Languages',
  'Backend & Application Engineering',
  'Computer Vision & Machine Learning',
  'Data Engineering & Storage',
  'Frontend Engineering',
  'Systems, Infrastructure & Reliability',
  'Geospatial & Edge Systems',
];
