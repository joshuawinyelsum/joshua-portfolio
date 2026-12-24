# Content audit, 22 December 2026

Internal record of the professional-identity update. Every figure kept or added
on the site is listed under Evidence with where it was checked. Nothing in the
visual design was changed except the Engineering Stack detail interaction.

## Baseline

| Item | Finding |
| --- | --- |
| Live site | Shows the d82ab08 design (includes the terminal launcher). The 8 Dec production deployment was created about a minute after commit 1909a4a, but its content matches d82ab08. |
| `main` | 1909a4a: the d82ab08 design with the CLI terminal removed (your own commit, 8 Dec). Used as the base. |
| Abandoned redesign (17 Dec, V1 to V3) | Preserved on `backup/abandoned-redesign-v3-20261222` (5f3bdf8). None of it is reintroduced. |
| Older snapshots | `backup/pre-redesign-20261217`, `backup/pre-recovery-snapshot`, `backup-pre-restore-20261109`, `recovery/*` are untouched. |

## Mapping

| Existing content | Problem | Update | Evidence |
| --- | --- | --- | --- |
| Identity "Software & Systems Engineer · Backend Architecture · Database Design · Data Systems" (hero, footer, menu, CV, metadata) | Omits the computer vision research direction | "Software Engineer & Independent Computer Vision Researcher" with "Computer Vision · Robust Visual Perception · Machine Learning · Backend Systems · Edge AI" | Brief; Folium vision work; Notant |
| My Story, "A journey of curiosity, code, and purpose", research milestone about regulatory data | Generic; ends at backend work; misses the vision direction | Five connected milestones from 2020 self-teaching to the current engineering and research direction | Existing 2020 and UDS milestones kept; Folium, Notant, CFSS, Coach Prosper's World |
| About Me | Backend-only; describes agricultural-chemical data research as the research identity | Rewritten: what I build, what I investigate, how they connect, academic position | Same sources |
| Engineering Stack | Five loose categories; PyTorch, ESP32 and Tɛkyerɛma filed under "Backend & Systems"; no OpenCV, timm, Celery, Docker, CI despite evidence; project list appears in a panel below everything and vanishes on pointer move | Seven categories, each technology with how it was used and per-project responsibility; anchored detail panel | Dependency manifests: Folium `backend/pyproject.toml` (torch, torchvision, timm), Notant `backend/pyproject.toml` (opencv-python-headless, numpy, celery, sqlalchemy, alembic), CFSS (`dexie`, `leaflet`, `maplibre-gl`, `@playwright/test`, celery), GhanaAgriChem `requirements.txt` (pymupdf, pytesseract, pytest); `.github/workflows/ci.yml` in Folium, Notant, CFSS; Dockerfiles in Folium, Notant, CFSS |
| AgriChem stack lists "Pandas" (site, CV) | Not a dependency of the project | Replaced with PyMuPDF | GhanaAgriChem `requirements.txt` |
| Coach Prosper's World "12 domains" (site, case study) | Wrong count | 18 relational data models | `web/prisma/schema.prisma`: 18 `model` blocks |
| Coach Prosper's World "9 automated security & integration test suites" | Undersells; counts files, not tests | 167 test cases in 9 test files | `web/tests/*.test.ts` |
| CFSS "Over 50 automated backend tests", "50+ test suites" | Wrong count | 695 backend test functions in 98 pytest files; 25 Playwright specifications | `backend/**/test_*.py`; `frontend/tests/*.spec.ts` |
| CFSS role on CV "Systems & Architecture Lead"; case study "Architected" | Overstates; your agreed role is Builder & Engineering Contributor | Role corrected; "Architected" changed to "Built" | Standing instruction |
| MasteryOS "18 verified unit tests" | Repository not available on this machine to re-check | Number removed; test coverage described without a count | Not verifiable locally |
| Currently Building: Arezak | You asked for Arezak to be removed | Removed | Standing instruction |
| Currently Building: CropMind AI | Superseded internal name; the agricultural vision work now lives in Folium | Replaced by the Folium robustness experiments | Folium `PHASE_7_9_STAGE_5_FINAL_READINESS_REVIEW.md` |
| Currently Building: HostelLink "in progress" | No changes since 15 Sep 2026 | Removed | Folder dates |
| Notant | Not on the site | Added as a project, research topic and stack evidence, status In progress (not linked as live: the frontend did not finish loading when checked on 22 Dec) | Notant `README.md`, `docs/TEST_STRATEGY.md` (252 backend tests passed, 1 skipped; 16 end-to-end), `docs/OMR_ENGINE_AUDIT.md` |
| Research & Data | Defines research as agricultural-chemical data only | Research programme "Robust Visual Perception and Computer Vision for Real-World Environments", seven topics each with its stage; the AgriChem investigation kept as data research | Folium experiment reports; Notant engine audit; GhanaAgriChem |
| How I Think About Building | Three principles | Six principles from the brief, tied to how the projects are actually built | Project documentation |
| Technical Progression | Ends at "Applied AI" | Seven stages from software engineering to edge intelligence, with what is established and what is still being learned | Same |
| Contact invitation | Generic | Names engineering and research opportunities | Brief |
| Metadata, structured data | Old identity; `robots.txt` points to a different domain; sitemap lacks two evidence pages | Updated identity; robots fixed; sitemap completed | `public/` |
| Status labels | "LIVE" used for both a production platform and hackathon prototypes | Labels: Live in production, Public prototype, Built, not deployed, In progress, Research | Project READMEs |

## Not changed, and why

- Education, GPA and credentials: checked against `src/data/education.ts` and the certificate files; no discrepancy found, nothing changed.
- Leadership & Community: entries already separate your contribution from the team's; kept.
- Tɛkyerɛma attribution: kept as Prince Alhassan Nasamu's models, per your earlier instruction, even though Folium's README now names Khaya as the default speech provider.
- `og:image` points to `/og-image.jpg`, which does not exist in `public/`. Not fixed: it needs an image you approve.
- Folium experiment figures (macro-F1 values) are real but internal and not peer reviewed, so the site describes the findings without quoting them.

## Project batch, 22 December 2026 (Selected Work, collection, details, discoverability)

Facts re-checked in each repository before writing. Repository paths are on
this machine under `Workspace/Projects/`.

| Item | Before | Now | Evidence |
| --- | --- | --- | --- |
| Selected Work | Coach Prosper's World as a large featured project, then six cards | Exactly CFSS, Folium, Notant as three equal rows; everything else in Explore All Projects | Brief |
| CFSS tests | "695 backend test functions in 98 pytest files; 25 Playwright specs" (miscounted: 98 included non-suite files) | 608 passed / 5 skipped on the final tree, 603 on PostgreSQL 16; Playwright 147 passed across 26 specs, 16 failures triaged | `cfss-project/docs/release/RELEASE_READINESS.md` (9 Nov 2026) |
| CFSS status | "Built, not deployed" | "Built, staging only"; not piloted, not used in the 2026 practical | `CFSS_STAGING_DEPLOYMENT_REPORT.md`; `CFSS_PRODUCTION_READINESS_MASTER_PLAN.md`; keynote speaker notes |
| CFSS / DCROP | Not mentioned | Built for the UDS third-trimester field practical programme (TTFPP), run by DCROP. The acronym is not expanded on the site: two different expansions appear in the repository | `CFSS_QUICK_REFERENCE.md`; `cfss-presentation/definitive/SOURCES.md` |
| CFSS contribution | Team-style wording ("conflict-resolution engine", "GPS accuracy thresholds before polygons") | Designed and built end to end; git history has a single author; no team or client named. Role label kept as you set it | `git log`; `StudentMap.tsx`, `lib/sync.ts`, `rate_limiter.py` |
| CFSS stack | Leaflet, Docker | Leaflet, MapLibre, Turf, Redis, SQLAlchemy added; Docker removed from the CV line (Postgres-only compose) | `frontend/package.json`, `backend/pyproject.toml` |
| Folium model | "timm (EfficientNet-B0)" on the evidence page, stack, CV | torchvision EfficientNet-B0; timm is only in Prince's separate LEAF22 model, so the timm skill entry is removed | `docs/deployment/MODEL_CARD.md`; `vision/backbones.py`; git authors |
| Folium figures | None | Macro-F1 0.682 vs 0.628 (786 validation photos), ECE 0.063, 34% answered / 92.9% right at 0.75 (validation, not independent), Bangladesh field test 212/212 leaf curl, 0/50 blight, 37% of out-of-scope photos named | `docs/cnn-improvement-next/PHASE_CLOSURE.md`; ADR-009; `docs/phase-23/EVALUATION_REPORT.md` |
| Folium availability | Public prototype | Still the label; the limitation says the hosted model service is offline (API returned 404 on 22 Dec) | Live check |
| Notant tests | "252 backend and 16 end-to-end tests" | 334 backend (333 passed, 1 skipped) and 24/24 end-to-end, 5 Dec 2026 | `Notant/docs/TEST_STRATEGY.md` §2.18 |
| Notant accuracy | "synthetic only" | Same, with the held-out synthetic figures (82.8% read without review, 17.2% to review, 1 silent error of 52,000) | `docs/measurements/engine-2.0.0/omr_heldout.txt` |
| Notant theory marking | "manages hand marking" | Hand marking only; no automatic theory marking or handwriting recognition | ADR 0024 §9 |
| Notant deployment | Not linked | Linked as "Test deployment" (sign-in page loads); not for real examination records | `docs/infrastructure-migration/verification-report.md`; live check 22 Dec |
| Notant screens | None | Three phone screens from its Playwright runs with synthetic sheets (resized to WebP only) | `Notant/frontend/e2e/screenshots/` |
| Collection additions | n/a | Tribe Fuego (live at tribefuego.vercel.app, single author) and this portfolio | `tribe fuego/README.md`, live check |
| Not added | n/a | TOLUM (README calls it proposed; generic commit author), HostelLink (no commits), Kelnode site (early marketing site; already in Currently Building) | Repository checks |
| Social image | `og-image.jpg` referenced but missing | `og-image.png` (1200x630) in the hero's style, generated from text only | `public/og-image.png` |

Screens in device frames are real captures, only resized: CFSS (staging,
fictional data), Folium (public prototype), Notant (automated tests,
synthetic sheets).

## Featured Projects refinement, 23 December 2026

Fresh screenshots, captured from the current code of each project, run
locally on isolated databases and ports (nothing shared with your own
development databases; all servers and containers removed afterwards).

| Project | Version captured | Screen | Data | Limitation |
| --- | --- | --- | --- | --- |
| CFSS | `release/2026-11-09` at 3707efc, production build of a copy of `frontend/` | Group leader map workspace (Hybrid basemap) with a draft boundary saved through the leader API | Fictional cohort from `cfss-explainer/demo-data/whitelist_demo_cohort.csv`; accounts created directly in the demo database, because self-registration now needs an e-mailed enrollment code | The explainer's own capture clips no longer match the current UI; only the map was captured with data |
| Folium | `main` at 54a4857 | Water advice for a demo tomato plot (FAO-56 engine, "Folium is not sure" note) | Guest demo access, demo farm at Nyankpala, usual temperatures entered by hand | The TL2 leaf model is in a private Hugging Face repository and not on this machine, and the hosted API returns 404, so no new leaf-screening result could be captured. Check shows "Plant checks are not available right now" locally |
| Notant | working tree of `feature/assessment-setup-camera` (5df98dd plus your uncommitted changes) | Scan, provisional result, review of a faint mark | Synthetic demonstration sheets from `frontend/e2e/samples` and a generated demo account, driven by a copy of the journey test | The marking-progress dialog in the uncommitted changes did not reach "finished" in the walkthrough, so the dialog itself is not shown |

Old device mockup images (Notant e2e captures from before, resized Folium and
CFSS screens) were removed. The Folium evidence page gallery still shows the
2 December captures of the public prototype; they are not used on the home page.

## Button system and Featured Projects evidence, 24 December 2026

Card and archive figures (all already verified above; the label says what each measures):

| Project | Figure | Source |
| --- | --- | --- |
| CFSS | 608 backend tests passing (9 Nov 2026) | `RELEASE_READINESS.md` |
| Folium | 0.682 macro-F1, 786 validation photos | `docs/cnn-improvement-next/PHASE_CLOSURE.md` |
| Notant | 1 in 52,000 synthetic answers misread unflagged | `docs/measurements/engine-2.0.0/omr_heldout.txt` |
| Coach Prosper's World | 167 security and integration tests | `web/tests/*.test.ts` |
| AgriChem | 346 quotes verified against source pages | GhanaAgriChem evidence register |

The browser frames on the cards now read "local demo build": the screens were
captured from local builds, so showing a public address (as the Folium frame did)
would have been wrong.
