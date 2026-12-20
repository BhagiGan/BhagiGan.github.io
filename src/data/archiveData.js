export const PROFILE = {
  name: 'Bhagiradh Ganesh Yarlagadda',
  shortName: 'BHAGIRADH',
  archiveTitle: 'DIGITAL ARCHIVE',
  tagline: 'Engineering ideas into working solutions.',
  subhead: 'Software Engineer · Full-Stack (MERN & Python/FastAPI) · AI Agents & Systems',
  location: 'Guntur / Bengaluru, India',
  email: 'bhagiradhganesh@gmail.com',
  phone: '+91 7995374649',
  github: 'https://github.com/BhagiGan',
  linkedin: 'https://www.linkedin.com/in/bhagiradh-ganesh',
  objective:
    'B.Tech Computer Science graduate (CGPA 8.03/10) building across full-stack TypeScript/React/Node systems, Python/FastAPI AI workflows, ML pipelines, and C++/Qt scientific tooling.',
  education: [
    {
      institution: 'Vasireddy Venkatadri Institute of Technology (VVITU)',
      location: 'Guntur, AP',
      degree: 'B.Tech in Computer Science (IoT)',
      score: 'CGPA: 8.03 / 10',
      period: '2020 – 2024',
    },
    {
      institution: 'Narayana Junior College',
      location: 'Vijayawada, AP',
      degree: 'Intermediate (MPC)',
      score: 'CGPA: 9.94 / 10 (94.9%)',
      period: '2018 – 2020',
    },
    {
      institution: 'Oxford High School',
      location: 'Uppugundur, AP',
      degree: 'Secondary School (SSC)',
      score: 'CGPA: 10 / 10',
      period: '2017 – 2018',
    },
  ],
};

export const SUGGESTED_QUERIES = [
  'Python',
  'React',
  'LeetCode',
  'FastAPI',
  'C++',
  'IoT',
  'LangGraph',
  'Redis',
  'Resume',
];

export const RESEARCH_TRACKS = [
  'All Papers',
  'Cohort & Full-Stack',
  'AI & Agents',
  'Data & ML',
  'Systems & C++',
];

export const PROJECTS = [
  {
    id: 'paper-001',
    doi: '10.2026/bg.001',
    title: 'Online Coding Judge & AI Platform (LeetCode Clone)',
    track: 'Cohort & Full-Stack',
    origin: 'Harkirat / Coding Cohort · first_project',
    year: '2026',
    status: 'Active Build',
    abstract:
      'End-to-end competitive programming platform pairing an Express backend and React frontend with Judge0 sandboxed code execution, role-based problem management, video solutions, and an integrated AI debugging chatbot.',
    highlights: [
      'Designed REST API service in Node.js/Express with CORS, environment config, and Judge0 code execution integration.',
      'Architected problem creation, submission evaluation, admin panel, and authentication flows (register, login, logout, password reset).',
      'Planned AI assistant & video walkthrough integration per problem statement for guided interactive study.',
    ],
    tags: ['React', 'Node.js', 'Express', 'Judge0', 'MongoDB', 'Redis', 'AI Chatbot'],
    impact: 'Sandboxed Multi-Language Code Execution + Admin & AI Workflows',
  },
  {
    id: 'paper-002',
    doi: '10.2026/bg.002',
    title: 'Distributed Backend: Redis Caching, Sliding-Window Rate Limiter & WebRTC',
    track: 'Cohort & Full-Stack',
    origin: 'Harkirat Cohort Backend Systems',
    year: '2026',
    status: 'Cohort Systems',
    abstract:
      'Production backend architecture patterns implementing JWT + refresh token rotation, Redis token revocation and sliding-window rate limiting, bidirectional Socket.IO rooms, and peer-to-peer WebRTC media signaling.',
    highlights: [
      'Implemented JWT authentication with refresh-token middleware and immediate logout token invalidation backed by Redis.',
      'Built sliding-window request rate limiter in Redis to protect API endpoints against burst abuse.',
      'Implemented real-time WebSocket / Socket.IO communication and WebRTC peer signaling flows.',
    ],
    tags: ['Node.js', 'Express', 'Redis', 'JWT', 'Socket.IO', 'WebSockets', 'WebRTC', 'MongoDB'],
    impact: 'Sub-millisecond Rate Limiting & Real-Time Signaling',
  },
  {
    id: 'paper-003',
    doi: '10.2026/bg.003',
    title: 'NSTL CFD Meshing Engine & Synchronized Qt 6 3D Workbench',
    track: 'Systems & C++',
    origin: 'Secondbrain · NSTL / CFD & Qt Project',
    year: '2026',
    status: 'Active Architecture',
    abstract:
      'Scientific CAE pre/post-processing architecture combining C++20, Qt 6, OpenCASCADE (OCCT), Netgen, MMG (libmmg3d), CGNS, and VTK for geometry tagging, tetrahedral volume meshing, mesh adaptation, and synchronized multi-viewport result inspection.',
    highlights: [
      'Structured 6-step meshing pipeline: OCCT STEP face-map extraction (Ng_OCC_GetFMap) → Netgen surface/volume mesh → Eigen quality checks (det J > 0) → MMG3D adaptation → CGNS boundary-patch export.',
      'Designed synchronized 3-pane Qt 6 + QVTKOpenGLNativeWidget workbench linking 3D scalar contours with 2D time-history XY plots via SimulationTimelineController.',
      'Curated vcpkg manifest and reference literature stack (IR radiation physics, Delaunay refinement, OpenFOAM, FVM).',
    ],
    tags: ['C++20', 'Qt 6', 'OpenCASCADE', 'Netgen', 'MMG', 'VTK', 'CGNS', 'Eigen3', 'CMake', 'vcpkg'],
    impact: 'End-to-End CAD-to-CGNS Mesh Pipeline & Multi-Pane 3D CAE UI',
  },
  {
    id: 'paper-004',
    doi: '10.2026/bg.004',
    title: 'AI Document Q&A System (RAG Chatbot)',
    track: 'AI & Agents',
    origin: 'Portfolio & Master Resume',
    year: '2026',
    status: 'Completed',
    abstract:
      'Retrieval-Augmented Generation (RAG) service built with Python, LangChain, ChromaDB, and FastAPI allowing users to query large PDF knowledge bases in natural language with grounded, context-aware answers.',
    highlights: [
      'Engineered an ingestion pipeline handling PDF parsing, recursive chunking, embedding generation, and ChromaDB vector indexing.',
      'Integrated Groq / OpenAI LLM inference over top-k semantic retrieval chunks.',
      'Exposed scalable query and document upload endpoints via FastAPI REST APIs.',
    ],
    tags: ['Python', 'FastAPI', 'LangChain', 'ChromaDB', 'RAG', 'OpenAI', 'Groq'],
    impact: 'Semantic Document Search & Grounded LLM Q&A',
  },
  {
    id: 'paper-005',
    doi: '10.2026/bg.005',
    title: 'Multi-Agent Automation & ReAct Customer Support Systems',
    track: 'AI & Agents',
    origin: 'Portfolio & Gen-AI Cohort',
    year: '2026',
    status: 'Completed',
    abstract:
      'Stateful multi-agent orchestration systems using LangGraph and LangChain ReAct agents for automated research, tool-calling customer support, response guardrails via Ragas, and observability in LangSmith.',
    highlights: [
      'Designed conditional routing graphs in LangGraph coordinating research, content drafting, and evaluation agents with shared memory state.',
      'Built a ReAct customer support agent backed by ChromaDB knowledge retrieval and FastAPI deployment on AWS/Azure.',
      'Added automated safety guardrails and RAG faithfulness evaluation with Ragas and LangSmith tracing.',
    ],
    tags: ['Python', 'LangGraph', 'LangChain', 'ReAct', 'Ragas', 'LangSmith', 'ChromaDB', 'FastAPI', 'AWS'],
    impact: 'Observable Tool-Calling Agents with Guardrail Evaluation',
  },
  {
    id: 'paper-006',
    doi: '10.2026/bg.006',
    title: 'Social Media Backend API',
    track: 'Cohort & Full-Stack',
    origin: 'Master Resume (LaTeX)',
    year: '2025',
    status: 'Completed',
    abstract:
      'Clean RESTful backend service written in Python and FastAPI providing 4 core resource routers for user accounts, JWT authentication, post CRUD management, and stateful upvote/retract-vote transactions.',
    highlights: [
      'Implemented OAuth2/JWT login workflows and password hashing for stateless route protection.',
      'Built 4 modular FastAPI routers covering posts, authentication, user lookup, and transactional voting.',
      'Implemented upvote toggle and duplicate-vote prevention with structured relational queries.',
    ],
    tags: ['Python', 'FastAPI', 'JWT', 'PostgreSQL', 'REST API', 'SQL'],
    impact: '4 Core Resource Routers · Stateless JWT Security',
  },
  {
    id: 'paper-007',
    doi: '10.2026/bg.007',
    title: 'CRM Web Application & Swiggy Live-API Frontend',
    track: 'Cohort & Full-Stack',
    origin: 'Master Resume + Harkirat React Track',
    year: '2025',
    status: 'Completed',
    abstract:
      'Modern React single-page applications featuring centralized Redux state management, asynchronous thunks for lead-pipeline CRUD, Tailwind CSS utility layouts, and dynamic restaurant discovery flows.',
    highlights: [
      'Built a responsive CRM dashboard managing customer profiles, sales pipeline stages, and optimistic UI updates.',
      'Configured Redux store slices and async thunks to synchronize REST API lead state cleanly across views.',
      'Applied modular hooks (useEffect, useContext, React Router) across multi-part Swiggy & GitHub Profile React projects.',
    ],
    tags: ['React', 'Redux', 'Tailwind CSS', 'JavaScript', 'React Router', 'REST API'],
    impact: 'Centralized Async State & Modular Component Architecture',
  },
  {
    id: 'paper-008',
    doi: '10.2026/bg.008',
    title: 'Attacks & Anomaly Detection in IoT Networks',
    track: 'Data & ML',
    origin: 'B.Tech Capstone · 4-2Projects',
    year: '2024',
    status: 'Completed',
    abstract:
      'Supervised machine learning intrusion-detection pipeline benchmarking five classifiers across IoT telemetry datasets to identify and mitigate malicious traffic patterns with high precision.',
    highlights: [
      'Benchmarked Logistic Regression, Gaussian Naive Bayes, Artificial Neural Networks (ANN), Random Forest, and Gradient Boosting.',
      'Achieved 99% classification accuracy using ensemble Random Forest and Gradient Boosting models.',
      'Documented research methodology, dataset preprocessing, and comparative evaluation metrics.',
    ],
    tags: ['Python', 'Scikit-Learn', 'Random Forest', 'Gradient Boosting', 'ANN', 'Pandas', 'IoT'],
    impact: '99% Anomaly Detection Accuracy across 5 Benchmarked Models',
  },
  {
    id: 'paper-009',
    doi: '10.2026/bg.009',
    title: 'AtliQ Mart Supply Chain KPIs & HR Analytics Dashboards',
    track: 'Data & ML',
    origin: 'AICTE–EduSkills Virtual Internship',
    year: '2024',
    status: 'Completed',
    abstract:
      'Operational analytics and executive BI reporting across 6 months of supply chain and workforce datasets, combining Python exploratory analysis with interactive Power BI KPI dashboards.',
    highlights: [
      'Cleaned and analyzed 6 months of logistics data with Python (Pandas, NumPy) and Excel.',
      'Built Power BI dashboards monitoring On-Time %, In-Full %, OTIF %, and employee retention KPIs.',
      'Surfaced regional delivery bottlenecks that informed a 20% reduction in projected expansion expenditure.',
    ],
    tags: ['Python', 'Pandas', 'NumPy', 'Power BI', 'Excel', 'Matplotlib', 'EDA'],
    impact: '20% Projected Expansion Cost Savings via OTIF Bottleneck Analysis',
  },
  {
    id: 'paper-010',
    doi: '10.2026/bg.010',
    title: 'Chunked Lecture Slide Extractor & Audio Pipeline',
    track: 'Data & ML',
    origin: 'Harkirat Cohort Tooling · slide-extractor.py',
    year: '2026',
    status: 'Shipped Tool',
    abstract:
      'Memory-safe Python CLI utility that samples long-form engineering lecture videos at 1 FPS, detects unique slide transitions via perceptual image hashing, and compiles high-resolution revision PDFs.',
    highlights: [
      'Replaced single-process decoding with 1,000-sample isolated subprocess chunks persisted via JSON checkpoints to eliminate FFmpeg/Decord OOM crashes.',
      'Used average perceptual hashing (imagehash) with tunable diff thresholds to capture only settled slides.',
      'Automated batch multi-video extraction and multi-part PDF compilation via Pillow.',
    ],
    tags: ['Python', 'Decord', 'Pillow', 'imagehash', 'tqdm', 'FFmpeg', 'Automation'],
    impact: 'OOM-Resilient Resumable Pipeline · 22+ Cohort Decks Compiled',
  },
  {
    id: 'paper-011',
    doi: '10.2026/bg.011',
    title: 'Smart Patrolling Robot Car & Discord Automation Bot',
    track: 'Systems & C++',
    origin: '4-2Projects & Node.js Builds',
    year: '2024',
    status: 'Completed',
    abstract:
      'Hardware-software prototype pairing an Arduino UNO + ESP32-CAM Wi-Fi live patrol vehicle alongside a webhook-driven Discord community automation bot built with Node.js.',
    highlights: [
      'Built real-time Wi-Fi remote vehicle steering and live camera telemetry stream using Arduino UNO and ESP32-CAM.',
      'Developed an event-driven Discord bot with discord.js supporting custom commands, reaction roles, and webhook integrations.',
    ],
    tags: ['Arduino', 'ESP32-CAM', 'IoT', 'Node.js', 'discord.js', 'Webhooks'],
    impact: 'Real-Time Embedded Telemetry & Event-Driven Bot Automation',
  },
];

export const EXPERIENCE = [
  {
    role: 'Customer Experience Agent',
    org: 'Alorica',
    location: 'Bengaluru, India',
    period: 'Mar 2025 – Jul 2026',
    points: [
      'Diagnosed and resolved technical product issues via real-time chat while maintaining high CSAT scores.',
      'Handled up to 3 concurrent live support sessions simultaneously under tight SLA targets.',
      'Translated complex internal knowledge bases into clear, accurate resolutions for end users.',
    ],
  },
  {
    role: 'Web Developer Intern',
    org: 'Global Education Technology Company (GET)',
    location: 'India',
    period: 'Sep 2024 – Feb 2025 (GET Angular track: Jan – Apr 2024)',
    points: [
      'Developed scalable full-stack web interfaces with React, Next.js (SSR + dynamic routing), and Angular/TypeScript.',
      'Built REST API integrations across Node.js and ASP.NET Web API backed by relational SQL schemas.',
      'Wrote component unit and integration tests using Jasmine, Karma, and Mocha.',
    ],
  },
  {
    role: 'Data Analytics Virtual Intern',
    org: 'AICTE – EduSkills',
    location: 'India',
    period: 'Jul 2022 – Sep 2022',
    points: [
      'Executed data cleaning and exploratory data analysis (EDA) on 6 months of operational datasets using Pandas, NumPy, and Excel.',
      'Built Power BI dashboards tracking On-Time %, In-Full %, and OTIF % supply chain KPIs for AtliQ Mart.',
      'Contributed insights identifying delivery inefficiencies linked to 20% savings in expansion investment.',
    ],
  },
  {
    role: 'Android Developer Virtual Intern',
    org: 'AICTE / EduSkills Virtual Track',
    location: 'India',
    period: 'Jan 2024 – Mar 2024',
    points: [
      'Built declarative Android UIs in Kotlin/Java with Jetpack Compose and managed Activity/Fragment lifecycles.',
    ],
  },
];

export const SKILL_INDEX = [
  {
    category: '01 · Languages & Frontend',
    items: ['JavaScript', 'TypeScript', 'Python', 'C++', 'C', 'SQL', 'React', 'Next.js', 'Redux', 'Tailwind CSS', 'HTML5', 'CSS3', 'Angular'],
  },
  {
    category: '02 · Backend, APIs & Real-Time',
    items: ['Node.js', 'Express', 'FastAPI', 'Flask', 'REST API', 'GraphQL API', 'Redis', 'JWT', 'WebSockets', 'Socket.IO', 'WebRTC', 'Judge0'],
  },
  {
    category: '03 · AI Agents & Data Science',
    items: ['LangChain', 'LangGraph', 'RAG', 'ChromaDB', 'Ragas', 'LangSmith', 'Scikit-Learn', 'Pandas', 'NumPy', 'Power BI', 'OpenCV / Decord'],
  },
  {
    category: '04 · Systems, Databases & Scientific',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Qt 6', 'OpenCASCADE', 'Netgen', 'MMG', 'VTK', 'CGNS', 'Arduino', 'ESP32'],
  },
  {
    category: '05 · Cloud, DevOps & Testing',
    items: ['Docker', 'Kubernetes', 'AWS', 'Azure', 'Linux', 'Git', 'GitHub', 'Jest', 'Mocha', 'Jasmine', 'CMake'],
  },
];

export const PUBLICATIONS = [
  {
    id: 'pub-001',
    doi: '10.2026/note.01',
    title: 'SQL Order of Execution & Window Framing Reference',
    source: 'Secondbrain · CS/02-dbms',
    summary:
      'Explains why SELECT aliases fail in WHERE yet succeed in ORDER BY (FROM → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT), alongside RAM Buffer Pool execution and ROWS BETWEEN vs. RANGE BETWEEN window framing.',
    tags: ['SQL', 'DBMS', 'PostgreSQL', 'Buffer Pool'],
  },
  {
    id: 'pub-002',
    doi: '10.2026/note.02',
    title: 'LLM First Principles: Next-Token Prediction, RAG & LangGraph',
    source: 'Secondbrain · DataScience/Gen_Ai pdf',
    summary:
      'Structured engineering breakdown separating marketing claims from autoregressive token generation, semantic vector retrieval, and stateful conditional-routing multi-agent workflows.',
    tags: ['LLM', 'GenAI', 'RAG', 'LangGraph'],
  },
  {
    id: 'pub-003',
    doi: '10.2026/note.03',
    title: 'NumPy Memory Views: Contiguous Data Buffers vs. Header Strides',
    source: 'Secondbrain · DataScience/NumPy Internals',
    summary:
      'Contrasts scattered Python list heap pointers with NumPy C-contiguous memory blocks and O(1) zero-copy reshape/slice header views.',
    tags: ['Python', 'NumPy', 'Memory', 'Cache Locality'],
  },
  {
    id: 'pub-004',
    doi: '10.2026/note.04',
    title: 'HLD vs. LLD & Translating Web DOM Mental Models to Qt 6 C++',
    source: 'Secondbrain · Web + Projects/NSTL-CFD-Qt',
    summary:
      'Maps infrastructure macro-zoom vs. SOLID micro-zoom design, plus a 1:1 translation table connecting React/DOM event loops, Flexbox, and CSS to Qt Widgets, Layouts, QSS, and Signals/Slots.',
    tags: ['LLD', 'HLD', 'Qt 6', 'C++', 'React'],
  },
];

export const CERTIFICATIONS = [
  { name: 'Microsoft Azure Administrator Associate', issuer: 'Microsoft', year: '2024' },
  { name: 'AWS Academy — Machine Learning Foundations', issuer: 'Amazon Web Services', year: '2024' },
  { name: 'AWS Academy — Cloud Foundations & Data Analytics', issuer: 'Amazon Web Services', year: '2024' },
  { name: 'DevOps Pre-Requisite Course (Linux, Networking, Git)', issuer: 'KodeKloud', year: '2024' },
  { name: 'Golang Certification', issuer: 'KodeKloud / Course Certificate', year: '2024' },
  { name: 'Fortinet NSE 1, NSE 2 & NSE 3 Network Security', issuer: 'Fortinet', year: '2024' },
  { name: 'Academic Process Mining Fundamentals & Expert Badges', issuer: 'Celonis', year: '2024' },
];
