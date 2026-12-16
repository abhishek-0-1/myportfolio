export interface ArgusAgent {
  id: string;
  name: string;
  role: string;
  inputSignal: string;
  responsibility: string;
  outputArtifact: string;
  decisionSupport: string;
}

export interface InsightModule {
  id: string;
  title: string;
  engine: string;
  problemAddressed: string;
  mechanism: string;
  deliverable: string;
}

export interface ApiScenario {
  id: string;
  label: string;
  statusCode: string;
  statusText: string;
  isValid: boolean;
  summary: string;
  requestPayload: string;
  responsePayload: string;
  validationNotes: string[];
}

export interface LedgerRow {
  domain: string;
  items: string[];
  appliedIn: string;
}

export const PROFILE = {
  name: 'Abhishek Mishra',
  location: 'Mumbai, India',
  email: 'abhishekmishraa0404@gmail.com',
  linkedin: 'https://linkedin.com/in/abhishekmishr',
  linkedinLabel: 'linkedin.com/in/abhishekmishr',
  github: 'https://github.com/abhishek-0-1',
  githubLabel: 'github.com/abhishek-0-1',
  degree: 'Bachelor of Engineering in Computer Science',
  institution: 'Lokmanya Tilak College of Engineering',
  tenure: '2022–2026',
  cgpa: '7.23/10',
  summary:
    'Computer Science undergraduate with hands-on experience in AI, machine learning, data analytics, and backend development. Proficient in Python, SQL, FastAPI, and Streamlit, building multi-agent AI systems, analytics platforms, and RESTful APIs that turn data into scalable, real-world solutions.',
};

export const DISCIPLINE_TRACES = [
  {
    id: 'multi-agent',
    targetId: 'work-argus',
    discipline: 'Multi-Agent Systems',
    anchorProject: 'ARGUS',
    signal: 'Incident imagery & documents',
    engine: 'Google Gemini · 5 specialized agents · FastAPI',
    outcome: 'Mission Control risk scoring & executive briefs',
  },
  {
    id: 'predictive-bi',
    targetId: 'work-insightx',
    discipline: 'Predictive & Conversational BI',
    anchorProject: 'InSightX',
    signal: 'Retail sales history & natural-language queries',
    engine: 'Prophet · Scikit-learn · Groq LLM · Supabase',
    outcome: 'Forecasts, anomaly flags & automated PDF reports',
  },
  {
    id: 'inference-api',
    targetId: 'work-insurance-api',
    discipline: 'Contract-Validated ML APIs',
    anchorProject: 'Insurance Cost Prediction API',
    signal: 'Structured applicant feature payloads',
    engine: 'FastAPI · Pydantic · OpenAPI · ML inference',
    outcome: 'Deterministic JSON predictions & exception safety',
  },
];

export const ARGUS_CASE_STUDY = {
  title: 'ARGUS',
  subtitle: 'AI-Powered Early Warning & Risk Intelligence Platform',
  context: 'Google Kaggle AI Agents: Intensive Vibe Coding Capstone',
  stack: ['React', 'FastAPI', 'Python', 'Google Gemini'],
  problem:
    'Disaster and infrastructure incidents generate fragmented, high-urgency inputs across field imagery, operational reports, and unstructured documents—making rapid triage and defensible decision-making difficult for response teams.',
  solution:
    'Built a multi-agent AI platform with a real-time Mission Control dashboard that decomposes incident analysis across specialized reasoning agents and synthesizes automated executive reports.',
  contribution:
    'Architected the multi-agent orchestration workflow in Python and FastAPI, integrated Google Gemini across distinct analytical roles, and connected the backend intelligence pipeline to a React Mission Control interface.',
  technicalDecisions: [
    'Separated responsibilities into five discrete agents rather than one monolithic prompt so image cues, document parsing, and numerical risk scoring remain inspectable.',
    'Paired FastAPI on the backend with React on the frontend to keep real-time Mission Control state decoupled from model orchestration.',
    'Added explicit explainable recommendations alongside risk scores so human operators can audit why an alert escalated.',
  ],
  challenges:
    'Coordinating heterogeneous multimodal evidence—combining visual damage cues with textual incident reports—into consistent risk scores, scenario simulations, and executive summaries without losing traceability.',
  outcome:
    'Delivered a complete early-warning and decision-support capstone during the Google & Kaggle AI Agents Intensive Vibe Coding Program, unifying incident ingestion, multi-agent analysis, and executive reporting.',
  agents: [
    {
      id: 'image',
      name: 'Image Analysis Agent',
      role: 'Visual Hazard Extraction',
      inputSignal: 'Field photographs & infrastructure site imagery',
      responsibility:
        'Examines disaster and infrastructure imagery using Google Gemini to detect visible damage, environmental indicators, and site conditions.',
      outputArtifact: 'Structured visual hazard observations & severity markers',
      decisionSupport: 'Feeds verifiable physical evidence into downstream risk scoring.',
    },
    {
      id: 'document',
      name: 'Document Understanding Agent',
      role: 'Incident Context Synthesis',
      inputSignal: 'Operational bulletins, logs & field documentation',
      responsibility:
        'Reads and extracts critical entities, timeline facts, and infrastructure constraints from unstructured incident text.',
      outputArtifact: 'Normalized incident dossier & key operational constraints',
      decisionSupport: 'Grounds risk evaluation in documented site facts rather than raw prose.',
    },
    {
      id: 'risk',
      name: 'Risk Scoring Agent',
      role: 'Composite Severity Assessment',
      inputSignal: 'Combined visual & document extractions',
      responsibility:
        'Aggregates multimodal findings to compute structured incident risk ratings across infrastructure and safety dimensions.',
      outputArtifact: 'Calibrated risk tier & contributing factor breakdown',
      decisionSupport: 'Prioritizes Mission Control triage attention under time pressure.',
    },
    {
      id: 'scenario',
      name: 'Scenario Simulation Agent',
      role: 'Trajectory & Impact Modeling',
      inputSignal: 'Current risk state & environmental variables',
      responsibility:
        'Simulates plausible escalation paths and downstream infrastructure impact scenarios before conditions worsen.',
      outputArtifact: 'Comparative escalation scenarios & contingency triggers',
      decisionSupport: 'Helps operators evaluate preventative vs. reactive response options.',
    },
    {
      id: 'recommend',
      name: 'Explainable Recommendations Agent',
      role: 'Executive Action & Reporting',
      inputSignal: 'Risk profile + simulated trajectories',
      responsibility:
        'Translates technical agent outputs into clear, explainable response steps and compiles automated executive reports.',
      outputArtifact: 'Mission Control action brief & automated executive report',
      decisionSupport: 'Gives decision-makers auditable reasoning alongside immediate next steps.',
    },
  ] as ArgusAgent[],
};

export const INSIGHTX_CASE_STUDY = {
  title: 'InSightX',
  subtitle: 'AI-Powered Retail Analytics Platform',
  stack: ['Streamlit', 'Pandas', 'Plotly', 'Scikit-learn', 'Prophet', 'Groq LLM', 'Supabase'],
  problem:
    'Retail operators often sit on rich transactional data yet rely on static spreadsheets that neither forecast demand shifts, flag anomalies early, nor allow non-technical stakeholders to ask ad-hoc questions.',
  solution:
    'Engineered an end-to-end retail intelligence platform combining interactive KPI dashboards, ML forecasting and segmentation, conversational querying via Groq LLM, Supabase authentication, and automated PDF report generation.',
  contribution:
    'Designed the full data pipeline in Pandas, implemented forecasting, segmentation, and anomaly detection with Prophet and Scikit-learn, built interactive Plotly visualizations in Streamlit, and wired Groq LLM + Supabase + PDF reporting.',
  technicalDecisions: [
    'Combined Prophet for time-series sales forecasting with Scikit-learn for customer segmentation and anomaly detection, matching each algorithm to its statistical task.',
    'Used Groq LLM for low-latency conversational analytics over curated KPIs rather than forcing business users to write SQL or filter complex tables.',
    'Integrated Supabase for secure user authentication and automated PDF report generation so insights move cleanly from exploration to executive distribution.',
  ],
  challenges:
    'Bridging deterministic analytical pipelines (Pandas, Prophet, Scikit-learn) with conversational LLM responses while keeping user sessions authenticated and outputs exportable as clean executive PDFs.',
  outcome:
    'Unified exploratory retail dashboards, predictive modeling, anomaly detection, conversational analytics, and automated PDF reporting inside a single cohesive Streamlit platform.',
  modules: [
    {
      id: 'forecast',
      title: 'Sales Forecasting & Trend Analysis',
      engine: 'Prophet + Pandas',
      problemAddressed: 'Anticipating future demand cycles and directional sales shifts.',
      mechanism:
        'Models historical retail series with Prophet to separate underlying trend trajectories and seasonality, rendered through interactive Plotly views.',
      deliverable: 'Forward sales projections and interactive trend decompositions.',
    },
    {
      id: 'segmentation',
      title: 'Customer Segmentation & Anomaly Detection',
      engine: 'Scikit-learn + NumPy',
      problemAddressed: 'Identifying distinct buyer cohorts and unexpected KPI deviations.',
      mechanism:
        'Applies Scikit-learn clustering and outlier detection over Pandas-processed behavioral features to surface cohort structure and irregular spikes or drops.',
      deliverable: 'Actionable customer segments and flagged operational anomalies.',
    },
    {
      id: 'conversational',
      title: 'Conversational Analytics Layer',
      engine: 'Groq LLM',
      problemAddressed: 'Eliminating friction between business questions and metric lookup.',
      mechanism:
        'Connects natural-language stakeholder questions to computed retail KPIs and analytical context for fast, readable business explanations.',
      deliverable: 'AI-assisted narrative answers grounded in platform metrics.',
    },
    {
      id: 'delivery',
      title: 'Authentication & Executive Briefs',
      engine: 'Supabase + Automated PDF',
      problemAddressed: 'Securing workspace access and sharing findings outside the dashboard.',
      mechanism:
        'Enforces user authentication through Supabase and compiles dashboard KPIs and AI insights into structured, downloadable PDF reports.',
      deliverable: 'Authenticated user sessions and automated executive PDF reports.',
    },
  ] as InsightModule[],
};

export const INSURANCE_API_STUDY = {
  title: 'Insurance Cost Prediction API',
  subtitle: 'Contract-Validated Real-Time ML Inference Service',
  stack: ['FastAPI', 'Python', 'Pydantic', 'OpenAPI', 'Scikit-learn'],
  problem:
    'Machine learning models trained in notebooks fail in production applications when inputs arrive unvalidated, error responses are inconsistent, or downstream consumers lack clear API contracts.',
  solution:
    'Developed and deployed a modular FastAPI REST service that wraps ML insurance cost prediction behind strict Pydantic schemas, structured JSON responses, and automatic OpenAPI documentation.',
  contribution:
    'Built the end-to-end backend inference architecture—separating model loading and prediction logic from HTTP routing, enforcing input contracts with Pydantic, and implementing explicit exception handling.',
  technicalDecisions: [
    'Chose FastAPI + Pydantic to guarantee type-safe request validation and generate self-documenting OpenAPI/Swagger contracts automatically.',
    'Structured the codebase as a modular API architecture so validation, exception handling, and ML model inference remain cleanly decoupled and maintainable.',
    'Standardized JSON response payloads and error envelopes for predictable integration by external client applications.',
  ],
  challenges:
    'Ensuring low-friction, reliable real-time inference under malformed or out-of-bounds client inputs while maintaining clean separation between API transport and ML prediction logic.',
  outcome:
    'Delivered a production-style, deployed RESTful inference API capable of serving real-time insurance cost predictions with automatic OpenAPI documentation and resilient validation.',
  scenarios: [
    {
      id: 'valid',
      label: 'Valid Underwriting Request',
      statusCode: '200',
      statusText: 'OK',
      isValid: true,
      summary: 'Pydantic validates types and bounds, routes features to the ML inference module, and returns a structured JSON response.',
      requestPayload: `{
  "age": 34,
  "sex": "female",
  "bmi": 24.8,
  "children": 1,
  "smoker": "no",
  "region": "southwest"
}`,
      responsePayload: `{
  "status": "success",
  "prediction": {
    "estimated_annual_cost": "<model_output>",
    "currency": "USD"
  },
  "validation": "passed",
  "api_spec": "OpenAPI 3.1"
}`,
      validationNotes: [
        'Pydantic model enforces strict numeric & categorical constraints before inference runs.',
        'Modular prediction service executes isolated from FastAPI route handler.',
        'Deterministic JSON envelope simplifies frontend or third-party integration.',
      ],
    },
    {
      id: 'invalid-type',
      label: 'Out-of-Bounds / Type Error',
      statusCode: '422',
      statusText: 'Unprocessable Entity',
      isValid: false,
      summary: 'Invalid feature values are intercepted at the Pydantic boundary before reaching the ML model, preventing silent inference corruption.',
      requestPayload: `{
  "age": -4,
  "sex": "female",
  "bmi": "not_a_number",
  "children": 1,
  "smoker": "no",
  "region": "southwest"
}`,
      responsePayload: `{
  "detail": [
    {
      "loc": ["body", "age"],
      "msg": "Input should be greater than 0",
      "type": "greater_than"
    },
    {
      "loc": ["body", "bmi"],
      "msg": "Input should be a valid number",
      "type": "float_parsing"
    }
  ]
}`,
      validationNotes: [
        'Inference engine is never invoked on malformed payloads.',
        'FastAPI + Pydantic returns field-level diagnostic pointers automatically.',
        'Exception handling protects backend stability under bad client requests.',
      ],
    },
    {
      id: 'missing-field',
      label: 'Incomplete Payload',
      statusCode: '422',
      statusText: 'Unprocessable Entity',
      isValid: false,
      summary: 'Missing underwriting attributes trigger an explicit contract error documented directly in the OpenAPI schema.',
      requestPayload: `{
  "age": 29,
  "bmi": 22.1,
  "smoker": "no"
}`,
      responsePayload: `{
  "detail": [
    {
      "loc": ["body", "sex"],
      "msg": "Field required",
      "type": "missing"
    },
    {
      "loc": ["body", "children"],
      "msg": "Field required",
      "type": "missing"
    },
    {
      "loc": ["body", "region"],
      "msg": "Field required",
      "type": "missing"
    }
  ]
}`,
      validationNotes: [
        'Contract completeness is verified upfront via required Pydantic fields.',
        'Automatic OpenAPI documentation exposes exact required schema to integrators.',
        'Zero unhandled KeyError or runtime crashes inside the model pipeline.',
      ],
    },
  ] as ApiScenario[],
};

export const CAPABILITY_LEDGER: LedgerRow[] = [
  {
    domain: 'Languages & Core Systems',
    items: ['Python', 'SQL', 'Java', 'C'],
    appliedIn: 'Backend services, data pipelines, algorithmic problem solving, and relational querying.',
  },
  {
    domain: 'APIs, Validation & Interfaces',
    items: ['FastAPI', 'Pydantic', 'OpenAPI', 'Streamlit', 'React'],
    appliedIn: 'RESTful ML inference endpoints, real-time Mission Control UIs, and interactive analytics apps.',
  },
  {
    domain: 'Machine Learning & Analytics',
    items: ['Scikit-learn', 'Prophet', 'Pandas', 'NumPy', 'Plotly', 'Matplotlib'],
    appliedIn: 'Sales forecasting, customer segmentation, anomaly detection, regression inference, and KPI visualization.',
  },
  {
    domain: 'AI Models, Persistence & Tooling',
    items: ['Google Gemini', 'Groq LLM', 'MySQL', 'Supabase', 'Git', 'GitHub', 'VS Code', 'Google Colab'],
    appliedIn: 'Multi-agent reasoning workflows, conversational BI, authentication, relational storage, and versioned delivery.',
  },
];

export const CREDENTIALS = {
  education: {
    degree: 'Bachelor of Engineering in Computer Science',
    college: 'Lokmanya Tilak College of Engineering',
    period: '2022–2026',
    cgpa: '7.23 / 10',
  },
  certifications: [
    'Google & Kaggle AI Agents: Intensive Vibe Coding Program',
    'Git for Beginners',
  ],
  achievement: 'Built ARGUS during the Google & Kaggle AI Agents Intensive Vibe Coding Program.',
};
