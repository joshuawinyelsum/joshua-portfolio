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
