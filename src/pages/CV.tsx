import { useEffect } from 'react';
import { usePageMeta } from '../hooks/usePageMeta';
import { Link, useNavigate } from 'react-router-dom';
import { Printer } from 'lucide-react';
import { experience } from '../data/experience';
import { education, credentials } from '../data/education';
import { projects } from '../data/projects';
import { researchAreas } from '../data/research';
import { contactInfo, socialLinks } from '../data/social';
import { ArrowLink } from '../components/ui/ArrowLink';
import { Button } from '../components/ui/Button';
import { Footer } from '../sections/Footer';

export function CV() {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  usePageMeta('/cv');

  const handlePrint = () => {
    window.print();
  };

  const coreProjects = projects.filter((p) => p.featured);

  return (
    <>
      {/* Top Action Bar (Hidden when printed) */}
      <div className="print:hidden section-padding pt-24">
        <div className="mx-auto flex max-w-[860px] items-center justify-between">
          <ArrowLink
            back
            className="min-h-[44px] !text-ink-muted"
            onClick={() => {
              navigate('/');
              setTimeout(() => window.scrollTo({ top: 0, behavior: 'instant' }), 50);
            }}
          >
            <span className="hidden sm:inline">Back to Portfolio</span>
            <span className="inline sm:hidden">Portfolio</span>
          </ArrowLink>
          <Button
            variant="secondary"
            size="sm"
            onClick={handlePrint}
            title="Print document or save as PDF"
            leading={<Printer className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />}
          >
            <span className="hidden sm:inline">Print / Save PDF</span>
            <span className="inline sm:hidden">Print / PDF</span>
          </Button>
        </div>
      </div>

      <main className="section-padding pb-section pt-6">
        <div className="cv-document mx-auto max-w-[860px] rounded-card bg-surface px-5 py-8 shadow-face sm:px-10 sm:py-12 lg:px-12">
        <article className="space-y-12 sm:space-y-14 font-sans text-ink-soft">

          {/* ======================================================== */}
          {/* 1. PROFESSIONAL HEADER                                    */}
          {/* ======================================================== */}
          <header className="border-b border-line/15 pb-8 print:border-black">
            <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-3 sm:gap-4 mb-4">
              <div>
                <h1 className="text-2xl sm:text-4xl font-extrabold text-ink tracking-tight break-words print:text-black">
                  JOSHUA WINYELSUM
                </h1>
                <p className="text-sm sm:text-base font-semibold tracking-wide text-accent mt-1 print:text-black">
                  Software Engineer &amp; Independent Computer Vision Researcher
                </p>
                <p className="text-xs font-mono uppercase tracking-widest text-ink-muted mt-0.5">
                  Computer Vision · Robust Visual Perception · Machine Learning · Backend Systems · Edge AI
                </p>
              </div>

              {/* Location Badge */}
              <div className="text-left md:text-right font-mono text-xs text-ink-muted">
                <span>Tamale / Bawku, Ghana</span>
              </div>
            </div>

            {/* Direct Contact & Profiles Grid */}
            <div className="pt-4 mt-2 border-t border-line/10 print:border-gray-300 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-y-3 gap-x-4 text-xs font-mono text-ink-soft print:text-black">
              <div>
                <span className="text-[10px] uppercase text-ink-muted block">Email</span>
                <a href={`mailto:${contactInfo.email}`} className="text-ink hover:text-accent font-semibold break-all print:text-black">
                  {contactInfo.email}
                </a>
              </div>
              <div>
                <span className="text-[10px] uppercase text-ink-muted block">Phone / WhatsApp</span>
                <a href="tel:+233247932712" className="text-ink hover:text-accent font-semibold break-all print:text-black">
                  {contactInfo.phone}
                </a>
              </div>
              <div>
                <span className="text-[10px] uppercase text-ink-muted block">Portfolio</span>
                <a href="https://joshua-winyelsum.vercel.app" target="_blank" rel="noopener noreferrer" className="text-ink hover:text-accent font-semibold break-all print:text-black">
                  joshua-winyelsum.vercel.app
                </a>
              </div>
              <div>
                <span className="text-[10px] uppercase text-ink-muted block">GitHub</span>
                <a href="https://github.com/joshuawinyelsum" target="_blank" rel="noopener noreferrer" className="text-ink hover:text-accent font-semibold break-all print:text-black">
                  github.com/joshuawinyelsum
                </a>
              </div>
              <div>
                <span className="text-[10px] uppercase text-ink-muted block">LinkedIn</span>
                <a href="https://www.linkedin.com/in/joshuawinyelsumakum" target="_blank" rel="noopener noreferrer" className="text-ink hover:text-accent font-semibold break-all print:text-black">
                  linkedin.com/in/joshuawinyelsumakum
                </a>
              </div>
              <div>
                <span className="text-[10px] uppercase text-ink-muted block">Degree Path</span>
                <span className="text-ink font-semibold print:text-black">
                  BSc Computer Science, UDS
                </span>
                <span className="text-[11px] font-mono text-ink-soft block mt-0.5 print:text-black">
                  Level 200 · 4.50 / 5.00 GPA
                </span>
              </div>
            </div>
          </header>

          {/* ======================================================== */}
          {/* 2. PROFESSIONAL PROFILE                                   */}
          {/* ======================================================== */}
          <section className="cv-entry space-y-3">
            <div className="flex items-baseline gap-3 border-b border-line/10 pb-1.5 print:border-black">
              <span className="text-[11px] font-mono font-bold tracking-widest text-ink-muted">01 /</span>
              <h2 className="text-xs font-bold tracking-[0.2em] uppercase text-ink print:text-black">
                Professional Profile
              </h2>
            </div>
            <p className="text-[14px] sm:text-[14.5px] leading-relaxed text-ink-soft text-pretty font-normal">
              Software engineer and independent computer vision researcher, studying for a BSc in Computer Science at the University for Development Studies. I build backend systems, offline-first applications and data pipelines with FastAPI, Next.js and PostgreSQL, including a live production platform, and test them with Pytest, Vitest and Playwright. My research direction is robust visual perception: computer vision that stays dependable with ordinary phone cameras, uncontrolled light, limited data and limited compute. Current work includes controlled robustness experiments on a tomato-leaf classifier (PyTorch, torchvision) and examination-sheet reading from phone photographs (OpenCV).
            </p>
          </section>

          {/* ======================================================== */}
          {/* 3. TECHNICAL CAPABILITIES                                 */}
          {/* ======================================================== */}
          <section className="cv-entry space-y-4">
            <div className="flex items-baseline gap-3 border-b border-line/10 pb-1.5 print:border-black">
              <span className="text-[11px] font-mono font-bold tracking-widest text-ink-muted">02 /</span>
              <h2 className="text-xs font-bold tracking-[0.2em] uppercase text-ink print:text-black">
                Technical Capabilities
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 text-xs font-sans">
              <div className="space-y-1 pb-2 border-b border-line/5 md:border-b-0">
                <span className="font-mono font-bold text-[11px] text-ink uppercase tracking-wider block print:text-black">
                  Programming Languages
                </span>
                <p className="text-ink-soft leading-relaxed">
                  TypeScript, Python, JavaScript (ESNext), SQL, HTML5 / CSS3, Visual Basic .NET (VB.NET)
                </p>
              </div>

              <div className="space-y-1 pb-2 border-b border-line/5 md:border-b-0">
                <span className="font-mono font-bold text-[11px] text-ink uppercase tracking-wider block print:text-black">
                  Backend & Application Engineering
                </span>
                <p className="text-ink-soft leading-relaxed">
                  FastAPI, Next.js (App Router), Node.js, REST APIs, Role-Based Access Control, Celery & Redis, Webhooks & HMAC Verification
                </p>
              </div>

              <div className="space-y-1 pb-2 border-b border-line/5 md:border-b-0">
                <span className="font-mono font-bold text-[11px] text-ink uppercase tracking-wider block print:text-black">
                  Computer Vision & Machine Learning
                </span>
                <p className="text-ink-soft leading-relaxed">
                  PyTorch & torchvision, Transfer Learning (EfficientNet-B0), OpenCV & NumPy, Tesseract OCR, Calibration, Abstention & Out-of-Distribution Evaluation
                </p>
              </div>

              <div className="space-y-1 pb-2 border-b border-line/5 md:border-b-0">
                <span className="font-mono font-bold text-[11px] text-ink uppercase tracking-wider block print:text-black">
                  Data Engineering & Storage
                </span>
                <p className="text-ink-soft leading-relaxed">
                  PostgreSQL, SQLAlchemy & Alembic, Prisma ORM, IndexedDB (Dexie), Relational Schema Design, PyMuPDF Extraction, Data Provenance
                </p>
              </div>

              <div className="space-y-1 pb-2 border-b border-line/5 md:border-b-0">
                <span className="font-mono font-bold text-[11px] text-ink uppercase tracking-wider block print:text-black">
                  Frontend Engineering
                </span>
                <p className="text-ink-soft leading-relaxed">
                  React 18 / 19, PWA & Web Push, Tailwind CSS, React Flow, Vite, Accessible Responsive UI
                </p>
              </div>

              <div className="space-y-1">
                <span className="font-mono font-bold text-[11px] text-ink uppercase tracking-wider block print:text-black">
                  Geospatial & Edge Systems
                </span>
                <p className="text-ink-soft leading-relaxed">
                  Leaflet & MapLibre GIS, GPS Accuracy Thresholds & Geofencing, ESP32 Firmware (Wokwi simulation), HTTPS Device Telemetry, FAO-56 Water Modelling
                </p>
              </div>

              <div className="space-y-1">
                <span className="font-mono font-bold text-[11px] text-ink uppercase tracking-wider block print:text-black">
                  Systems, Infrastructure & Reliability
                </span>
                <p className="text-ink-soft leading-relaxed">
                  Pytest, Vitest, Playwright (E2E), GitHub Actions CI, Docker, Vercel, Railway, Supabase, Linux / Shell, Git & GitHub
                </p>
              </div>
            </div>
          </section>

          {/* ======================================================== */}
          {/* 4. SELECTED ENGINEERING PROJECTS                          */}
          {/* ======================================================== */}
          <section className="space-y-10">
            <div className="flex items-baseline gap-3 border-b border-line/10 pb-1.5 print:border-black">
              <span className="text-[11px] font-mono font-bold tracking-widest text-ink-muted">03 /</span>
              <h2 className="text-xs font-bold tracking-[0.2em] uppercase text-ink print:text-black">
                Selected Engineering Projects
              </h2>
            </div>

            {/* Project 1: Coach Prosper's World */}
            <div className="cv-entry space-y-2.5 pl-0 sm:pl-3 border-l-2 border-lavender print:border-black">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <div>
                  <h3 className="text-base font-bold text-ink print:text-black">
                    Coach Prosper’s World: Operations Platform & Member Infrastructure
                  </h3>
                  <p className="text-xs font-semibold text-accent print:text-black">
                    Role: Software & Technology Lead | Full-Stack Platform Engineering
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                  <span className="tag tag--status tag--lavender">
                    LIVE PRODUCTION
                  </span>
                  <a
                    href="https://coachprospersworld.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-ink-muted hover:text-ink print:hidden"
                  >
                    <span>coachprospersworld.org</span>
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                    </svg>
                  </a>
                </div>
              </div>

              <p className="text-[13.5px] text-ink-soft leading-relaxed">
                <span className="font-semibold text-ink print:text-black">Problem & Scope: </span>
                Engineered full-stack digital operations platform for an international youth leadership and mentorship organization. Built to handle confidential member admissions, automated multi-channel SMS notifications, and payment processing without leaking sensitive applicant documentation.
              </p>

              <div className="text-[13px] text-ink-soft leading-relaxed space-y-1">
                <p>
                  <span className="font-semibold text-ink print:text-black">Key Engineering Decisions: </span>
                </p>
                <ul className="list-disc pl-4 space-y-0.5 text-ink-soft">
                  <li>
                    <strong className="text-ink-soft">Dual-Tier Storage Isolation:</strong> Partitioned file handling into dedicated private and public Vercel Blob stores with authenticated route-scoped retrieval, preventing public indexing or URL enumeration of sensitive applicant photo IDs.
                  </li>
                  <li>
                    <strong className="text-ink-soft">Payment Idempotency & Security:</strong> Integrated Paystack donation checkout with cryptographic HMAC-SHA512 webhook signature verification, protecting against replay attacks and duplicate event processing.
                  </li>
                  <li>
                    <strong className="text-ink-soft">Defensive SMS Pipeline:</strong> Automated applicant confirmation triggers via Arkesel SMS with asynchronous status logging, shielding client submissions from regional telecom latencies.
                  </li>
                </ul>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-ink-muted">
                <span><strong>Stack:</strong> Next.js App Router, TypeScript, PostgreSQL, Prisma ORM, NextAuth.js, Paystack, Arkesel SMS, Tailwind CSS</span>
                <span>•</span>
                <span className="text-accent font-semibold print:text-black">Evidence: 167 automated security & integration test cases across 9 test files</span>
              </div>
            </div>

            {/* Project 2: CFSS */}
            <div className="cv-entry space-y-2.5 pl-0 sm:pl-3 border-l-2 border-lavender print:border-black">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <div>
                  <h3 className="text-base font-bold text-ink print:text-black">
                    Community Field Survey System (CFSS): Offline-First GIS Survey Platform
                  </h3>
                  <p className="text-xs font-semibold text-accent print:text-black">
                    Role: Builder & Engineering Contributor | Offline-First Engineering
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                  <span className="tag tag--status tag--lavender">
                    BUILT / STAGED
                  </span>
                  <Link to="/case-study/cfss" className="inline-flex items-center gap-1 text-ink-muted hover:text-ink print:hidden">
                    <span>Case Study</span>
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  </Link>
                </div>
              </div>

              <p className="text-[13.5px] text-ink-soft leading-relaxed">
                <span className="font-semibold text-ink print:text-black">Problem & Scope: </span>
                Field-survey and GIS system for the UDS third-trimester field practical programme (run by DCROP), for students working in rural communities with weak or no connectivity, with coordinator review of every submission.
              </p>

              <div className="text-[13px] text-ink-soft leading-relaxed space-y-1">
                <p>
                  <span className="font-semibold text-ink print:text-black">Key Engineering Decisions: </span>
                </p>
                <ul className="list-disc pl-4 space-y-0.5 text-ink-soft">
                  <li>
                    <strong className="text-ink-soft">Offline-First Local Queueing:</strong> Structured all survey submissions and respondent records to persist in IndexedDB (Dexie) first, automatically queuing mutations for background sync once connectivity returns.
                  </li>
                  <li>
                    <strong className="text-ink-soft">Geometry Checked Twice:</strong> Group leaders trace boundaries and roads with Leaflet and MapLibre; Turf computes area, perimeter and self-intersections in the browser, and the server checks them again.
                  </li>
                  <li>
                    <strong className="text-ink-soft">Role-Based Workflow Isolation:</strong> Enforced backend authorization boundaries across Student survey collectors, Field Coordinators (review/approval queue), and Administrators.
                  </li>
                </ul>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-ink-muted">
                <span><strong>Stack:</strong> FastAPI (Python 3.12), Next.js, PostgreSQL, TypeScript, Dexie (IndexedDB), Leaflet, MapLibre, Turf, Redis</span>
                <span>•</span>
                <span className="text-accent font-semibold print:text-black">Evidence: 608 backend tests passing (9 Nov 2026 release-readiness run) · 147 Playwright tests passing · staging only</span>
              </div>
            </div>

            {/* Folium */}
            <div className="cv-entry space-y-2.5 pl-0 sm:pl-3 border-l-2 border-lavender print:border-black">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <div>
                  <h3 className="text-base font-bold text-ink print:text-black">
                    Folium: AI-Assisted Crop Screening & Water Intelligence
                  </h3>
                  <p className="text-xs font-semibold text-accent print:text-black">
                    Role: Product / Tech Lead, KelNode Labs (team of five) | Computer Vision & Systems Integration
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                  <span className="tag tag--status tag--lavender">
                    PUBLIC PROTOTYPE
                  </span>
                  <Link to="/case-study/folium" className="inline-flex items-center gap-1 text-ink-muted hover:text-ink print:hidden">
                    <span>Project Evidence</span>
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  </Link>
                </div>
              </div>

              <p className="text-[13.5px] text-ink-soft leading-relaxed">
                <span className="font-semibold text-ink print:text-black">Problem & Scope: </span>
                Crop-health and irrigation guidance for smallholder farmers in Northern Ghana that works with limited connectivity and says plainly when it does not know. Built at the Northern Ghana Innovation Hackathon 2026.
              </p>

              <div className="text-[13px] text-ink-soft leading-relaxed space-y-1">
                <p>
                  <span className="font-semibold text-ink print:text-black">Key Engineering Decisions: </span>
                </p>
                <ul className="list-disc pl-4 space-y-0.5 text-ink-soft">
                  <li>
                    <strong className="text-ink-soft">Screening, Not Diagnosis:</strong> Leaf checks pass image-quality, framing, familiarity and 0.75 confidence gates before any result is shown; otherwise Folium asks for a better photo or abstains.
                  </li>
                  <li>
                    <strong className="text-ink-soft">Transfer Learning on Field Photos:</strong> Production leaf model fine-tuned from EfficientNet-B0 on Ghanaian tomato photographs (CCMT), with held-out and out-of-distribution evaluation.
                  </li>
                  <li>
                    <strong className="text-ink-soft">Controlled Robustness Experiments:</strong> Single-variable augmentation experiments with pre-registered decision rules, testing robustness to colour and lighting shifts.
                  </li>
                </ul>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-ink-muted">
                <span><strong>Stack:</strong> React PWA, TypeScript, FastAPI, PostgreSQL, PyTorch, torchvision (EfficientNet-B0), FAO-56, ESP32 (Wokwi simulation)</span>
                <span>•</span>
                <span className="text-accent font-semibold print:text-black">Limits: not evaluated with farmers in the field; irrigation controller simulated</span>
              </div>
            </div>

            {/* Notant */}
            <div className="cv-entry space-y-2.5 pl-0 sm:pl-3 border-l-2 border-lavender print:border-black">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <div>
                  <h3 className="text-base font-bold text-ink print:text-black">
                    Notant: Examination Marking from Phone Photographs
                  </h3>
                  <p className="text-xs font-semibold text-accent print:text-black">
                    Role: Lead Engineer | Computer Vision & Backend Engineering
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                  <span className="tag tag--status tag--lavender">
                    IN PROGRESS
                  </span>
                </div>
              </div>

              <p className="text-[13.5px] text-ink-soft leading-relaxed">
                <span className="font-semibold text-ink print:text-black">Problem & Scope: </span>
                Automated marking usually needs special answer sheets and scanners. Notant reads answer sheets and question papers photographed on ordinary phones, and manages hand marking of written scripts, for lecturers and examiners in Ghana.
              </p>

              <div className="text-[13px] text-ink-soft leading-relaxed space-y-1">
                <p>
                  <span className="font-semibold text-ink print:text-black">Key Engineering Decisions: </span>
                </p>
                <ul className="list-disc pl-4 space-y-0.5 text-ink-soft">
                  <li>
                    <strong className="text-ink-soft">Uncertainty Goes to a Person:</strong> The OpenCV reading engine reports each mark as shaded, empty or uncertain, never chooses between two marks, and routes every doubtful reading to human review.
                  </li>
                  <li>
                    <strong className="text-ink-soft">Ordinary Phone Capture:</strong> Pages are found, flattened to their real proportions and checked for blur, light and glare before reading.
                  </li>
                  <li>
                    <strong className="text-ink-soft">Auditable Marking:</strong> Reading is separate from versioned answer keys, and corrections are audited.
                  </li>
                </ul>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-ink-muted">
                <span><strong>Stack:</strong> Python, FastAPI, OpenCV, Celery & Redis, PostgreSQL, Alembic, Next.js PWA, Playwright</span>
                <span>•</span>
                <span className="text-accent font-semibold print:text-black">Evidence: 333 of 334 backend tests and 24 of 24 E2E tests passing (5 Dec 2026); accuracy measured on synthetic sheets only</span>
              </div>
            </div>

            {/* Project 3: MasteryOS */}
            <div className="cv-entry space-y-2.5 pl-0 sm:pl-3 border-l-2 border-lavender print:border-black">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <div>
                  <h3 className="text-base font-bold text-ink print:text-black">
                    MasteryOS: Active Recall & Spaced Repetition Learning Engine
                  </h3>
                  <p className="text-xs font-semibold text-accent print:text-black">
                    Role: Lead Full-Stack Architect
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                  <span className="tag tag--status tag--lavender">
                    BUILT / TESTED
                  </span>
                  <Link to="/case-study/mastery-os" className="inline-flex items-center gap-1 text-ink-muted hover:text-ink print:hidden">
                    <span>Case Study</span>
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  </Link>
                </div>
              </div>

              <p className="text-[13.5px] text-ink-soft leading-relaxed">
                <span className="font-semibold text-ink print:text-black">Problem & Scope: </span>
                Engineered personal learning engine around active cognitive retrieval, dependency bottleneck diagnosis, and deterministic spaced repetition intervals, countering the illusion of competence inherent in passive study tools.
              </p>

              <div className="text-[13px] text-ink-soft leading-relaxed space-y-1">
                <p>
                  <span className="font-semibold text-ink print:text-black">Key Engineering Decisions: </span>
                </p>
                <ul className="list-disc pl-4 space-y-0.5 text-ink-soft">
                  <li>
                    <strong className="text-ink-soft">Deterministic SM-2 Algorithm:</strong> Implemented pure SM-2 interval calculator with boundary-value protection (guaranteed minimum ease factor of 1.30 and integer day rounding).
                  </li>
                  <li>
                    <strong className="text-ink-soft">DAG Cycle Prevention via DFS:</strong> Implemented depth-first search graph traversal validating prerequisite links prior to database write, preventing circular concept dependencies.
                  </li>
                  <li>
                    <strong className="text-ink-soft">Transactional Schedule Updates:</strong> Paired immutable Review attempt logging with atomic scheduling updates inside Prisma transactions.
                  </li>
                </ul>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-ink-muted">
                <span><strong>Stack:</strong> Next.js 15, React 19, TypeScript, PostgreSQL, Prisma ORM, Vitest, React Flow, Tailwind CSS</span>
                <span>•</span>
                <span className="text-accent font-semibold print:text-black">Evidence: Vitest unit tests covering scheduling formulas & graph cycle detection</span>
              </div>
            </div>

            {/* Project 4: AgriChem Data Research */}
            <div className="cv-entry space-y-2.5 pl-0 sm:pl-3 border-l-2 border-lavender print:border-black">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <div>
                  <h3 className="text-base font-bold text-ink print:text-black">
                    AgriChem Data Research: Ghana Cocoa Regulatory Data Pipeline
                  </h3>
                  <p className="text-xs font-semibold text-accent print:text-black">
                    Role: Data Systems & Pipeline Researcher
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                  <span className="tag tag--status tag--lavender">
                    RESEARCH PIPELINE
                  </span>
                  <Link to="/case-study/agrichem" className="inline-flex items-center gap-1 text-ink-muted hover:text-ink print:hidden">
                    <span>Case Study</span>
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  </Link>
                </div>
              </div>

              <p className="text-[13.5px] text-ink-soft leading-relaxed">
                <span className="font-semibold text-ink print:text-black">Problem & Scope: </span>
                Evidence-backed research pipeline investigating pesticide residues and regulatory registries in Ghana's cocoa sector, addressing fragmented data trapped in legacy PDFs, inconsistent reporting formats, and OCR errors.
              </p>

              <div className="text-[13px] text-ink-soft leading-relaxed space-y-1">
                <p>
                  <span className="font-semibold text-ink print:text-black">Key Engineering Decisions: </span>
                </p>
                <ul className="list-disc pl-4 space-y-0.5 text-ink-soft">
                  <li>
                    <strong className="text-ink-soft">Cryptographic Source Manifest:</strong> Locked all raw source PDFs and official regulatory registries with SHA-256 checksums to ensure immutable provenance.
                  </li>
                  <li>
                    <strong className="text-ink-soft">Verbatim Citation Register:</strong> Machine-verified 346 verbatim evidence quotes directly against source page coordinates, eliminating manual transcription drift.
                  </li>
                  <li>
                    <strong className="text-ink-soft">Canonical Dataset Normalization:</strong> Harmonized disparate multi-column pesticide concentration tables into 708 standardized long-format records across water, soil, and cocoa bean matrices.
                  </li>
                </ul>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-ink-muted">
                <span><strong>Stack:</strong> Python 3, PyMuPDF, Pytest, Coordinate-Based Table Parsing, Tesseract OCR, Schema Harmonization</span>
                <span>•</span>
                <span className="text-accent font-semibold print:text-black">Evidence: Automated Pytest validation suite enforcing schema rules & LOD limits</span>
              </div>
            </div>
          </section>

          {/* ======================================================== */}
          {/* 5. RESEARCH & INVESTIGATIONS                             */}
          {/* ======================================================== */}
          <section className="cv-entry space-y-3">
            <div className="flex items-baseline gap-3 border-b border-line/10 pb-1.5 print:border-black">
              <span className="text-[11px] font-mono font-bold tracking-widest text-ink-muted">04 /</span>
              <h2 className="text-xs font-bold tracking-[0.2em] uppercase text-ink print:text-black">
                Research Direction: Robust Visual Perception
              </h2>
            </div>
            <p className="text-xs text-ink-muted font-mono">
              Independent research, separate from production software. Each topic shows its stage; there are no publications yet.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {researchAreas.map((area) => (
                <div key={area.title} className="rounded-control bg-sunken p-3 print:bg-transparent print:p-0">
                  <h3 className="font-bold text-ink mb-1 print:text-black">
                    {area.title} <span className="font-mono text-[10px] font-semibold uppercase text-accent">· {area.stage}</span>
                  </h3>
                  <p className="text-ink-soft leading-relaxed text-[11.5px]">{area.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ======================================================== */}
          {/* 6. PROFESSIONAL EXPERIENCE                                */}
          {/* ======================================================== */}
          <section className="cv-entry space-y-4">
            <div className="flex items-baseline gap-3 border-b border-line/10 pb-1.5 print:border-black">
              <span className="text-[11px] font-mono font-bold tracking-widest text-ink-muted">05 /</span>
              <h2 className="text-xs font-bold tracking-[0.2em] uppercase text-ink print:text-black">
                Professional Experience
              </h2>
            </div>

            <div className="space-y-6">
              {experience.map((item) => (
                <div key={item.company} className="space-y-1">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <h3 className="text-sm font-bold text-ink print:text-black">
                      {item.company}
                      {item.programme && <span className="font-medium text-ink-soft"> · {item.programme}</span>}
                    </h3>
                    <span className="text-xs font-mono font-semibold text-accent print:text-black">
                      {item.role}
                    </span>
                  </div>
                  <p className="text-[13px] text-ink-soft leading-relaxed">
                    {item.description}
                  </p>
                  {item.project && (
                    <div className="text-[11px] font-mono text-ink-muted pt-0.5">
                      Project:{' '}
                      <a href={item.project.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink hover:text-accent print:text-black">
                        {item.project.name}
                      </a>{' '}
                      <span className="break-all">({item.project.url.replace(/^https?:\/\//, '')})</span>
                    </div>
                  )}
                  {item.technologies.length > 0 && (
                    <div className="text-[11px] font-mono text-ink-muted pt-0.5">
                      Technologies: {item.technologies.join(' · ')}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* ======================================================== */}
          {/* 7. COMMUNITY & CAMPUS LEADERSHIP                          */}
          {/* ======================================================== */}
          <section className="cv-entry space-y-4">
            <div className="flex items-baseline gap-3 border-b border-line/10 pb-1.5 print:border-black">
              <span className="text-[11px] font-mono font-bold tracking-widest text-ink-muted">06 /</span>
              <h2 className="text-xs font-bold tracking-[0.2em] uppercase text-ink print:text-black">
                Community & Campus Leadership
              </h2>
            </div>

            <div className="space-y-6">
              {/* Kelnode */}
              <div className="space-y-1">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <h3 className="text-sm font-bold text-ink print:text-black">
                    Kelnode · Collaborative Tech Community & Peer Learning
                  </h3>
                  <span className="text-xs font-mono font-semibold text-accent print:text-black">
                    Co-Founder & Mentor
                  </span>
                </div>
                <p className="text-[13px] text-ink-soft leading-relaxed">
                  Co-founded a collaborative engineering and peer-learning initiative focused on systems engineering education, peer mentorship, and building practical software projects together in a collaborative environment.
                </p>
                <div className="text-[11px] font-mono text-ink-muted pt-0.5">
                  Focus: Community Building · Systems Mentorship · Peer-to-Peer Learning · Collaborative Development
                </div>
              </div>

              {/* WIWIK Foundation */}
              <div className="space-y-1">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <h3 className="text-sm font-bold text-ink print:text-black">
                    WIWIK Foundation · WIWIK 100 Programme
                  </h3>
                  <span className="text-xs font-mono font-semibold text-accent print:text-black">
                    Campus Ambassador (UDS) · Officially Appointed
                  </span>
                </div>
                <p className="text-[13px] text-ink-soft leading-relaxed">
                  Officially appointed Campus Ambassador representing the WIWIK Foundation and its flagship WIWIK 100 programme at the University for Development Studies (UDS), serving as an institutional ambassador connecting campus talent with leadership development, mentorship, and foundation programs.
                </p>
                <div className="text-[11px] font-mono text-ink-muted pt-0.5">
                  Institution: University for Development Studies (UDS) · Status: Officially Appointed
                </div>
              </div>
            </div>
          </section>

          {/* ======================================================== */}
          {/* 8. EDUCATION & CREDENTIALS                                */}
          {/* ======================================================== */}
          <section className="cv-entry space-y-4">
            <div className="flex items-baseline gap-3 border-b border-line/10 pb-1.5 print:border-black">
              <span className="text-[11px] font-mono font-bold tracking-widest text-ink-muted">07 /</span>
              <h2 className="text-xs font-bold tracking-[0.2em] uppercase text-ink print:text-black">
                Education & Credentials
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs font-sans">
              {/* Academic Degree */}
              <div className="space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-ink-muted block">Degree Program</span>
                {education.map((edu) => (
                  <div key={edu.institution} className="space-y-1">
                    <h3 className="text-sm font-bold text-ink print:text-black">{edu.degree}</h3>
                    <p className="text-ink-soft font-medium">{edu.institution}</p>
                    <p className="text-[11px] font-mono text-ink-muted">
                      {edu.location} · {edu.currentLevel ? `${edu.currentLevel} · ` : ''}{edu.status}
                    </p>
                    {edu.gpa && (
                      <p className="text-[11px] font-mono font-semibold text-ink pt-0.5 print:text-black">
                        {edu.gpa}
                      </p>
                    )}
                    {edu.coursework && (
                      <div className="pt-1.5">
                        <span className="text-[10px] font-mono uppercase text-ink-muted block">Verified Coursework</span>
                        <p className="text-ink-soft text-[11px] leading-relaxed">
                          {edu.coursework.join(' · ')}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Credentials & Scholarship */}
              <div className="space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-ink-muted block">Certifications & Awards</span>
                <div className="space-y-3">
                  {credentials.map((cred) => (
                    <div key={cred.title} className="space-y-0.5">
                      <h4 className="font-bold text-ink print:text-black">{cred.title}</h4>
                      <p className="text-ink-soft text-[11px]">
                        {cred.issuer} · {cred.type}
                        {cred.status && ` · ${cred.status}`}
                        {cred.date && ` · ${cred.date}`}
                        {cred.year && ` · ${cred.year}`}
                      </p>
                      {cred.program && <p className="text-ink-soft text-[11px]">{cred.program}</p>}
                      {cred.credentialId && (
                        <p className="text-ink-soft text-[11px] font-mono">
                          ID {cred.credentialId}
                          {cred.verifyUrl && ` · ${cred.verifyUrl.replace(/^https?:\/\//, '')}`}
                        </p>
                      )}
                      {cred.score && (
                        <span className="text-[11px] font-mono font-semibold text-accent print:text-black">
                          Verified Examination Score: {cred.score}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ======================================================== */}
          {/* 9. TECHNICAL INTERESTS & AFFILIATIONS                    */}
          {/* ======================================================== */}
          <section className="cv-entry pt-4 border-t border-line/10 print:border-black text-xs font-mono text-ink-soft space-y-1">
            <span className="text-[10px] uppercase font-bold text-ink-muted block">Engineering Focus & Technical Interests</span>
            <p className="text-ink-soft leading-relaxed font-sans text-xs">
              Robust Visual Perception · Computer Vision under Uncontrolled Capture · Document Understanding · Agricultural Visual Intelligence · Dataset Quality & Evaluation · Edge AI · Backend & Offline-First Systems.
            </p>
          </section>

        </article>
        </div>
      </main>

      <Footer />
    </>
  );
}
