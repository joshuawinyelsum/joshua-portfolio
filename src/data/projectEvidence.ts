import { ProjectEvidence } from '../types';

/**
 * Evidence pages for team projects, keyed by project id.
 *
 * Nothing here is inferred. The role, team, stack and capabilities are taken
 * from the project's README; individual contributions are stated only at the
 * level the README documents them.
 */
export const projectEvidence: Record<string, ProjectEvidence> = {
  folium: {
    organization: 'KelNode Labs',
    programme: 'Northern Ghana Innovation Hackathon 2026',
    tagline: 'AI-Assisted Crop Screening & Smart Water Intelligence Platform',
    overview: [
      'Folium is an agricultural intelligence prototype built by KelNode Labs for smallholder farmers in Northern Ghana. It brings together AI-assisted tomato leaf screening, FAO-56 smart water intelligence, a simulated ESP32 two-zone irrigation controller, and multilingual voice/text interaction in a single installable Progressive Web App.',
      'The platform is engineered around strict safety and honesty boundaries: leaf checks are framed as screening rather than diagnosis (abstaining when image quality, framing, familiarity, or confidence gates fail), missing rainfall records are never treated as zero rain, AI never starts a pump autonomously, and simulated hardware readings are labelled Simulated everywhere.',
    ],
    role: {
      title: 'Product / Tech Lead',
      scope:
        'Product direction, problem-to-requirements translation, system architecture, coordinating software and simulated hardware integration, and leading the live technical demonstration.',
    },
    teamCapabilities: [
      'Tomato leaf screening using transfer-learned EfficientNet-B0 (TL2) with quality, framing, k-NN familiarity, and 0.75 confidence gates',
      'FAO-56 water engine (Hargreaves ET₀, tomato Kc coefficients, root-zone depletion balance) with Open-Meteo weather integration',
      'Simulated ESP32 two-zone controller in Wokwi (soil moisture, DHT22 climate, HC-SR04 tank level, rain switch, relays, and fail-safe interlocks)',
      'Web Push farm alerts for water stress, low tank, sensor faults, and leaf checks requiring attention',
      'Ask Folium assistant combining rule-based intent routing, optional Gemini tool selection, and Tɛkyerɛma speech/translation integration',
      'Offline-capable React 18 + Vite PWA backed by FastAPI, async SQLAlchemy, and PostgreSQL 16 with row-level security',
    ],
    team: [
      {
        name: 'Joshua Winyelsum Akum',
        role: 'Product / Tech Lead',
        isSelf: true,
      },
      {
        name: 'Maxwell Awiagah',
        role: 'Team Lead',
      },
      {
        name: 'Mandeiya Fareda Adam',
        role: 'Pitch Lead',
      },
      {
        name: 'Alumah Kelvin Awinebotima',
        role: 'Research & Impact',
      },
      {
        name: 'Nantonah Adjoa Franklina',
        role: 'Design & UX',
      },
    ],
    stack: [
      { layer: 'Frontend / PWA', items: ['React 18', 'TypeScript', 'Vite', 'PWA', 'Web Push'] },
      { layer: 'Backend & Data', items: ['Python 3.11+', 'FastAPI', 'SQLAlchemy (async)', 'PostgreSQL 16', 'Alembic'] },
      { layer: 'AI & Water Engine', items: ['PyTorch', 'torchvision (EfficientNet-B0)', 'FAO-56', 'Open-Meteo'] },
      { layer: 'Edge Simulation', items: ['ESP32 (Wokwi)', 'Arduino / C++', 'DHT22', 'HC-SR04'] },
      { layer: 'Voice & Language', items: ['Tɛkyerɛma (ASR, TTS, Translation)', 'Meta MMS-LID-4017', 'Gemini (tool routing)'] },
      { layer: 'Deployment', items: ['Vercel', 'Railway', 'Supabase'] },
    ],
    architecture: [
      {
        layer: '1. Hardware / Edge Layer (Wokwi ESP32 Simulation)',
        desc: 'Simulated ESP32 DevKit v1 reading two soil-moisture probes (D34, D35), DHT22 temperature/humidity (D15), HC-SR04 tank ultrasonic sensor (D5/D18), rain switch (D19), and two zone pump relays (D26, D27) with hardware-enforced runtime, tank-level, sensor-fault, and 60 s network-loss failsafes.',
      },
      {
        layer: '2. Communication Layer (HTTPS Telemetry & Command Polling)',
        desc: 'In the implemented Wokwi firmware (sketch.ino), the ESP32 connects over WiFiClientSecure HTTPS to POST folium.telemetry.v1 payloads (/api/v1/devices/telemetry) and poll for farmer-initiated commands (/api/v1/devices/commands) with SHA-256 hashed bearer tokens and idempotent acknowledgements.',
      },
      {
        layer: '3. Intelligence Layer (FAO-56 Water Engine & TL2 Vision Screening)',
        desc: 'Two separate engines: (a) water.py computes Hargreaves ET₀, tomato Kc, and root-zone water balance using FAO-56 equations; (b) the vision engine runs EfficientNet-B0 (TL2) behind image-quality, framing, k-NN familiarity, and 0.75 confidence gates.',
      },
      {
        layer: '4. Application Layer (Folium PWA)',
        desc: 'Five-tab React PWA (Home, Water, Ask, Check, Learn) delivering screening results, FAO-56 irrigation guidance, manual pump controls, and Web Push alerts.',
      },
      {
        layer: '5. Voice / Accessibility Layer (Tɛkyerɛma Integration)',
        desc: 'Separate from FAO-56, ESP32 control, and leaf screening: push-to-talk audio uses Meta MMS-LID-4017 for language identification and Prince Alhassan Nasamu’s Tɛkyerɛma Hugging Face Space (/asr_b64, /tts, /translate) for speech recognition, synthesis, and translation, paired with Folium’s rule-based intent routing and optional Gemini tool selection.',
      },
    ],
    flows: [
      {
        title: 'Smart Water Intelligence Path',
        steps: [
          'Sensors (Soil, DHT22, HC-SR04, Rain)',
          'ESP32 (Wokwi Simulation)',
          'HTTPS Telemetry & Command Polling',
          'FAO-56 & Safety Engine',
          'Folium PWA',
          'Web Push Alert / Manual Pump Action',
        ],
      },
      {
        title: 'AI Crop Disease Screening Path',
        steps: [
          'Tomato Leaf Photo',
          'Quality, Framing & Familiarity Gates',
          'TL2 EfficientNet-B0 (Server)',
          'Confidence Gate (0.75)',
          'Screening Result & Extension Guidance',
        ],
      },
    ],
    languageStatus: [
      { language: 'Ghanaian English', status: 'Full UI & rule-based/AI chat; Tɛkyerɛma ASR/TTS adapters integrated' },
      { language: 'Dagbani', status: 'Machine-translated UI (unreviewed); Tɛkyerɛma ASR, TTS & translation adapters integrated' },
      { language: 'Twi', status: 'Machine-translated UI (unreviewed); Tɛkyerɛma ASR, TTS & translation adapters integrated' },
      { language: 'Kusaal', status: 'Answers-only mode (unreviewed); Tɛkyerɛma ASR, TTS & translation adapters integrated' },
      { language: 'Ewe', status: 'Answers-only mode (unreviewed); Tɛkyerɛma ASR, TTS & translation adapters integrated' },
      { language: 'Hausa', status: 'Answers-only mode (unreviewed); Tɛkyerɛma ASR, TTS & translation adapters integrated' },
    ],
    resources: [
      {
        label: 'Tɛkyerɛma Language Service (Hugging Face Space)',
        url: 'https://huggingface.co/spaces/PrinceAlhassanNasamu/tekyerema-lang',
      },
    ],
  },
  'mabia-ai': {
    organization: 'UNICEF StartUp Lab',
    programme: 'AI for Nurturing Care Hackathon 2026',
    tagline: 'CHPS Emergency Response, Voice Outreach and Nutrition Coordination Platform',
    overview: [
      'MABIA AI is an offline-first voice outreach, maternal healthcare emergency response and nutrition coordination platform designed for community healthcare in Northern Ghana.',
      'It calls pregnant women and caregivers in their own language over plain GSM, triaging danger signs, measuring dietary diversity and dispatching community transport.',
    ],
    role: {
      title: 'Full-stack and design',
      scope: 'CHPS Progressive Web App and interface.',
    },
    teamCapabilities: [
      'Append-only event log with idempotent offline sync',
      'Rule-based risk engine with reason codes and a human in the loop',
      'Nutrition engine that is gap-first, seasonal and affordability-aware',
      'IVR keypad triage, with a route to a nurse at any point',
      'Inbound hotline with flash-to-callback and a nurse cascade',
      'Emergency validation, driver cascade and outcome logging',
      'CHO worklist, enrolment, visit recording and facility board',
      'Outreach scheduler for the day’s due calls',
    ],
    team: [
      {
        name: 'Joshua Akum Winyelsum',
        role: 'Full-stack and design: CHPS Progressive Web App and interface.',
        isSelf: true,
      },
      {
        name: 'Prince Nasamu Alhassan',
        role: 'Engineering and AI lead: backend, speech models, risk and nutrition engines.',
      },
      {
        name: 'Dawuda Mardia',
        role: 'Nutrition and community research: the local-food model.',
      },
    ],
    stack: [
      { layer: 'Frontend', items: ['React', 'Vite', 'Progressive Web App', 'IndexedDB'] },
      { layer: 'Backend', items: ['Python', 'FastAPI', 'SQLAlchemy'] },
      { layer: 'Database', items: ['SQLite', 'PostgreSQL'] },
      { layer: 'Communications', items: ['Africa’s Talking Voice', 'SMS', 'USSD'] },
      { layer: 'Deployment', items: ['Vercel', 'Render'] },
    ],
    source: {
      label: 'Project README on GitHub',
      url: 'https://github.com/NasamuAlhassan/Mabia-AI#readme',
    },
  },
};
