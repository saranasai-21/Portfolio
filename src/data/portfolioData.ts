export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  category: 'Hybrid RAG' | 'Computer Vision' | 'Time-Series' | 'Agentic GenAI';
  title: string;
  shortTitle: string;
  deploymentHost: string;
  liveUrl: string;
  githubUrl: string;
  previewImage?: string;
  credentialUrl?: string;
  problemStatement: string;
  methodology: string[];
  challengesAndSolutions: string[];
  keyOutcomes: string[];
  metrics: ProjectMetric[];
  stack: string[];
}

export interface GitHubBuild {
  name: string;
  title: string;
  lang: string;
  summary: string;
  repoUrl: string;
  liveUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  type: string;
  stack: string[];
  bullets: string[];
  verifyUrl?: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  tag: string;
  verifyUrl: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  accent: 'indigo' | 'soft' | 'tint' | 'slate';
  bullets: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  score: string;
}

export const CANDIDATE = {
  name: 'Bagadi Sarana Sai',
  shortName: 'Sarana Sai',
  monogram: 'BSS',
  coverTag: 'AI / ML & GENAI ENGINEER',
  roleHeadline: 'AI/ML & Generative AI Engineer',
  targetRoles: [
    'AI / ML Engineer',
    'Generative AI Engineer',
    'Data Scientist',
    'Full-Stack AI Developer',
  ],
  coverHeadline: 'Transforming Complex Data & Models Into Deployed Systems',
  whoIAm:
    'Recent B.Tech Electrical & Electronics Engineering graduate (RGUKT Ongole, 2022–2026) specializing in Artificial Intelligence, Machine Learning, Generative AI, and Full-Stack AI deployment. Completed hands-on AI/ML training at V Cube Software Solutions and an internship at Edunet Foundation.',
  philosophy:
    'I believe strong AI engineering bridges rigorous data preprocessing and model evaluation with reliable, explainable production software—shipping systems that users and decision-makers can verify and trust.',
  competencies: [
    'Multi-agent LLM workflows & AST-sandboxed autonomous analytics using LangGraph and Gemini.',
    'Hybrid sparse + dense RAG pipelines (BM25 + ChromaDB) with automated hallucination grading.',
    'Transfer learning & explainable Computer Vision (DenseNet121 + Grad-CAM, EfficientNetV2B2).',
    'Bidirectional LSTM sequence forecasting, Fourier seasonality decomposition & FastAPI/Docker deployment.',
  ],
  email: 'saranasai21@gmail.com',
  phone: '+91 97033 20989',
  location: 'KPHB, Hyderabad, Telangana',
  availability: 'Available Immediately · Ready to Relocate',
  lastUpdated: '2026 Edition',
  languages: [
    { name: 'English', level: 'Professional' },
    { name: 'Telugu', level: 'Native' },
    { name: 'Hindi', level: 'Beginner' },
  ],
  links: {
    github: 'https://github.com/saranasai-21',
    linkedin: 'http://www.linkedin.com/in/sarana-sai-bagadi-782825274',
    resumePdf: '/Bagadi_Sarana_Sai_Resume.pdf',
    cvPdf: '/Bagadi_Sarana_Sai_CV.pdf',
  },
};

export const TABLE_OF_CONTENTS = [
  { num: '01', id: 'about', title: 'About Me & Background', desc: 'Profile, philosophy & core competencies' },
  { num: '02', id: 'skills', title: 'Technical Skills', desc: 'GenAI, Deep Learning, Data & MLOps' },
  { num: '03', id: 'projects', title: 'Featured AI Projects', desc: '6 deployed case studies with live previews' },
  { num: '04', id: 'visualizations', title: 'Data & Model Showcase', desc: 'Interactive performance & forecast charts' },
  { num: '05', id: 'experience', title: 'Experience, GitHub & Awards', desc: 'Internships, 5 GitHub builds & certifications' },
  { num: '06', id: 'contact', title: 'Contact & Resume Vault', desc: 'Direct reach, Resume & CV PDFs' },
];

export const SKILL_QUADRANTS: SkillGroup[] = [
  {
    id: 'genai',
    title: 'Generative AI & Agentic Systems',
    accent: 'indigo',
    bullets: [
      'LangGraph multi-agent orchestration & state traces',
      'LangChain, Hugging Face Transformers & LLM APIs',
      'Hybrid RAG (BM25 + ChromaDB, FAISS) & embeddings',
      'Hallucination grading loops & AST code sandboxing',
    ],
  },
  {
    id: 'ml-dl',
    title: 'Machine Learning & Deep Learning',
    accent: 'tint',
    bullets: [
      'PyTorch, TensorFlow, Keras & scikit-learn pipelines',
      'DenseNet121, EfficientNetV2B2 & transfer learning',
      'Grad-CAM explainability, OpenCV & CLAHE enhancement',
      'Bidirectional LSTM & time-series sequence modeling',
    ],
  },
  {
    id: 'data',
    title: 'Data Analysis & Visualization',
    accent: 'soft',
    bullets: [
      'Python (DSA, OOP), SQL & ETL preprocessing workflows',
      'Pandas, NumPy, Statistics, EDA & A/B Testing',
      'Plotly, Matplotlib, Seaborn & Power BI dashboards',
      'Feature engineering, lag features & Fourier decomposition',
    ],
  },
  {
    id: 'deploy',
    title: 'Deployment, DevOps & Tools',
    accent: 'slate',
    bullets: [
      'FastAPI REST backends, Streamlit & Gradio web apps',
      'Docker containers, Render, Vercel & HF Spaces',
      'GitHub version control, CI/CD & model monitoring',
      'Jupyter, VS Code, Colab, MATLAB, AutoCAD & Blender',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'rag-smart-assistant',
    index: '01',
    category: 'Hybrid RAG',
    title: 'DocMind — Hybrid RAG Smart Assistant',
    shortTitle: 'DocMind Hybrid RAG',
    deploymentHost: 'Hugging Face Spaces · Docker',
    liveUrl: 'https://huggingface.co/spaces/saranasai/Rag-Smart-Assistant',
    githubUrl: 'https://github.com/saranasai-21/RAG-Based-Smart-Assistant.git',
    previewImage: '/previews/rag-assistant.png',
    problemStatement:
      'Standard single-pass RAG chatbots often retrieve noisy context and produce ungrounded answers without fallback when primary LLM APIs throttle.',
    methodology: [
      'Built a LangGraph agentic Retrieve → Generate → Hallucination Grading workflow with automatic retry.',
      'Combined sparse BM25 lexical matching with dense ChromaDB vector search and Google Generative AI embeddings.',
      'Implemented configurable top-K selection, relevance thresholds, and metadata/source filtering.',
    ],
    challengesAndSolutions: [
      'Mitigated unsupported claims by inserting a dedicated groundedness evaluation node before streaming output.',
      'Solved inference rate-limit failures using Gemini + Groq model routing with secondary API-key fallback.',
    ],
    keyOutcomes: [
      'Full-stack Docker deployment live on Hugging Face Spaces supporting PDF, DOCX, TXT, and Markdown.',
      'Delivers confidence-scored source citations, PDF report export, and a live analytics dashboard.',
    ],
    metrics: [
      { label: 'Retrieval', value: 'BM25 + Vec' },
      { label: 'Quality Gate', value: 'Auto-Retry' },
      { label: 'Failover', value: 'Gemini/Groq' },
    ],
    stack: ['LangGraph', 'ChromaDB', 'BM25', 'FastAPI', 'Docker'],
  },
  {
    id: 'pneumonia-detection',
    index: '02',
    category: 'Computer Vision',
    title: 'Pneumonia Detection & Grad-CAM XAI',
    shortTitle: 'Pneumonia CNN',
    deploymentHost: 'Render · FastAPI',
    liveUrl: 'https://pneumonia-detection-3okw.onrender.com/',
    githubUrl: 'https://github.com/saranasai-21/Pneumonia-Detection.git',
    previewImage: '/previews/pneumonia.png',
    problemStatement:
      'Chest X-ray screening requires high sensitivity under class imbalance while giving medical reviewers visual proof of which lung regions drove a prediction.',
    methodology: [
      'Executed two-phase transfer learning on ImageNet-pretrained DenseNet121 (fine-tuning 265K of 7.3M parameters).',
      'Applied CLAHE medical-image contrast enhancement with controlled rotation, zoom, translation, and shear augmentation.',
      'Integrated Grad-CAM convolutional heatmaps into a real-time FastAPI inference endpoint deployed on Render.',
    ],
    challengesAndSolutions: [
      'Addressed normal-to-pneumonia class imbalance (~1:1.7 across 5,216–5,863 chest X-rays) using computed class weights.',
      'Prevented overfitting during deep fine-tuning with checkpoint-based early stopping.',
    ],
    keyOutcomes: [
      'Achieved 90%+ accuracy, 0.92 F1-score, and 0.96 ROC-AUC on held-out chest X-ray evaluations.',
      'Shipped an upload-and-diagnose web workflow displaying side-by-side Grad-CAM saliency overlays.',
    ],
    metrics: [
      { label: 'ROC-AUC', value: '0.96' },
      { label: 'F1 Score', value: '0.92' },
      { label: 'Fine-Tuned', value: '265K Params' },
    ],
    stack: ['DenseNet121', 'TensorFlow', 'OpenCV', 'CLAHE', 'FastAPI'],
  },
  {
    id: 'energy-load-forecasting',
    index: '03',
    category: 'Time-Series',
    title: 'AI Electricity Load Forecasting (BiLSTM)',
    shortTitle: 'BiLSTM Forecasting',
    deploymentHost: 'Streamlit Cloud',
    liveUrl: 'https://ai-load-forecasting-using-lstm.streamlit.app/',
    githubUrl: 'https://github.com/saranasai-21/AI-Electricity-Load-Forecasting-Using-BiLSTM.git',
    previewImage: '/previews/bilstm-energy.png',
    problemStatement:
      'Grid operators need accurate next-hour electricity demand forecasts capable of capturing bidirectional temporal cycles and non-linear seasonality.',
    methodology: [
      'Designed a Bidirectional LSTM trained on the real-world EKPC hourly consumption dataset with a 24-hour lookback window.',
      'Engineered chronological train/test splits, lag features, rolling statistics, and Fourier decomposition terms.',
      'Packaged reusable Keras model, scaler, and metric artifacts with Joblib into a live Streamlit dashboard.',
    ],
    challengesAndSolutions: [
      'Eliminated temporal data leakage via strict datetime normalization and chronological windowing.',
      'Outperformed unidirectional LSTM baselines by capturing backward-and-forward intraday load patterns.',
    ],
    keyOutcomes: [
      'Achieved R² of 0.9905, RMSE of 38.80 MW, and MAE of 29.31 MW.',
      'Delivered 98%+ prediction accuracy within ±10% of actual grid electricity demand.',
    ],
    metrics: [
      { label: 'R² Score', value: '0.9905' },
      { label: 'RMSE', value: '38.80 MW' },
      { label: '±10% Band', value: '98%+' },
    ],
    stack: ['BiLSTM', 'TensorFlow', 'scikit-learn', 'Fourier', 'Streamlit'],
  },
  {
    id: 'ewaste-classification',
    index: '04',
    category: 'Computer Vision',
    title: 'E-Waste Image Classification System',
    shortTitle: 'E-Waste Classifier',
    deploymentHost: 'Hugging Face · Gradio',
    liveUrl: 'https://huggingface.co/spaces/saranasai/e-waste-image-classification',
    githubUrl:
      'https://github.com/saranasai-21/E--Waste-Image-Classification-using-Efficientnet-Model.git',
    previewImage: '/previews/ewaste.png',
    credentialUrl:
      'https://drive.google.com/file/d/1isTQX6CLf1ZjiObffDWb6jq4DPZBz79k/view?usp=sharing',
    problemStatement:
      'Manual sorting of discarded electronics slows down recycling pipelines and risks misclassifying hazardous components like batteries and PCBs.',
    methodology: [
      'Fine-tuned an EfficientNetV2B2 backbone in TensorFlow/Keras across 10 electronic waste categories.',
      'Enabled mixed-precision training, Adam optimization, categorical cross-entropy, EarlyStopping, and ModelCheckpoint.',
      'Built an interactive Gradio classification UI hosted live on Hugging Face Spaces.',
    ],
    challengesAndSolutions: [
      'Stabilized multi-class convergence across visually similar devices (mice, keyboards, players, PCBs) using transfer learning and augmentation.',
    ],
    keyOutcomes: [
      'Achieved 96.67% test accuracy, 96.71% precision, and 96.64% F1-score across 10 classes.',
      'Delivered as the flagship project of the Edunet Foundation AI & Data Analytics Internship.',
    ],
    metrics: [
      { label: 'Accuracy', value: '96.67%' },
      { label: 'Precision', value: '96.71%' },
      { label: 'F1 Score', value: '96.64%' },
    ],
    stack: ['EfficientNetV2B2', 'Keras', 'Mixed Precision', 'Gradio'],
  },
  {
    id: 'agentic-analytics',
    index: '05',
    category: 'Agentic GenAI',
    title: 'Agentic AI Data Analytics Platform',
    shortTitle: 'Agentic Analytics',
    deploymentHost: 'Hugging Face Spaces',
    liveUrl: 'https://huggingface.co/spaces/saranasai/AI-Data-Analyst',
    githubUrl: 'https://github.com/saranasai-21/AI-Data-Analyst-Agent-platform.git',
    problemStatement:
      'Exploratory data analysis across heterogeneous files is repetitive, while executing LLM-generated Python code directly creates severe security risks.',
    methodology: [
      'Architected a state-driven LangGraph workflow orchestrating Data Quality, Profiling, Analysis, Visualization, Insight, and Recommendation agents.',
      'Implemented multi-format ingestion for CSV, Excel, SQLite, JSON, and PDF datasets.',
      'Added automated interactive Plotly visualization and executive PDF/PowerPoint report generation.',
    ],
    challengesAndSolutions: [
      'Built an AST-based static code validator and restricted execution sandbox blocking dangerous imports, built-ins, and OS calls before running AI-generated Pandas/Plotly code.',
    ],
    keyOutcomes: [
      'Maintains full state execution traces from raw dataset profiling through executive recommendations.',
      'Deployed publicly on Hugging Face Spaces using Google Gemini and Streamlit.',
    ],
    metrics: [
      { label: 'Agents', value: '6 Nodes' },
      { label: 'Formats', value: '5 Types' },
      { label: 'Safety', value: 'AST Guard' },
    ],
    stack: ['LangGraph', 'Google Gemini', 'Streamlit', 'Plotly', 'AST Sandbox'],
  },
  {
    id: 'reality-frame',
    index: '06',
    category: 'Computer Vision',
    title: 'RealityFrame — Real-Time CV Invisibility',
    shortTitle: 'RealityFrame CV',
    deploymentHost: 'Hugging Face Spaces',
    liveUrl: 'https://huggingface.co/spaces/saranasai/RealityFrame',
    githubUrl: 'https://github.com/saranasai-21/Reality-Frame',
    previewImage: '/previews/reality-frame.png',
    problemStatement:
      'Interactive computer-vision demos require low-latency landmark tracking and clean background compositing directly inside a browser stream.',
    methodology: [
      'Combined Python, OpenCV, and MediaPipe hand-gesture tracking with real-time background reference capture.',
      'Built dual Portal Mode (invisibility window between thumb and index fingers) and Full-Body segmentation.',
    ],
    challengesAndSolutions: [
      'Balanced real-time frame compositing responsiveness with dynamic background upload and camera stream controls.',
    ],
    keyOutcomes: [
      'Deployed interactively on Hugging Face Spaces with real-time Portal and Full-Body modes.',
    ],
    metrics: [
      { label: 'Tracking', value: 'MediaPipe' },
      { label: 'Modes', value: 'Portal / Full' },
      { label: 'Runtime', value: 'OpenCV' },
    ],
    stack: ['Python', 'OpenCV', 'MediaPipe', 'HF Spaces'],
  },
];

export const GITHUB_BUILDS: GitHubBuild[] = [
  {
    name: 'Prompt_IDE',
    title: 'AI Prompt Engineering Studio',
    lang: 'TypeScript',
    summary: 'Web IDE to create, optimize, convert, benchmark, and test LLM prompts.',
    repoUrl: 'https://github.com/saranasai-21/Prompt_IDE',
  },
  {
    name: 'Fluid-AI-Research-plan-Proposal-generator',
    title: 'Fluid AI Research Proposal Generator',
    lang: 'Python',
    summary: '4-stage autonomous AI pipeline for structured research plans and proposals.',
    repoUrl: 'https://github.com/saranasai-21/Fluid-AI-Research-plan-Proposal-generator',
  },
  {
    name: 'Academic-Flow-Management-HUB',
    title: 'Academic Flow Management HUB',
    lang: 'JavaScript',
    summary: 'Role-based Admin, Teacher, and Student workflow platform deployed on Vercel.',
    repoUrl: 'https://github.com/saranasai-21/Academic-Flow-Management-HUB',
    liveUrl: 'https://academic-flow-management-hub.vercel.app/',
  },
  {
    name: 'Customer-Delinquency-Prediction',
    title: 'Credit Delinquency ML Pipeline',
    lang: 'Python',
    summary: 'Modular credit risk assessment and default prediction engineering pipeline.',
    repoUrl: 'https://github.com/saranasai-21/Customer-Delinquency-Prediction',
  },
  {
    name: 'Appointment_Board',
    title: 'FastAPI + React Appointment Board',
    lang: 'FastAPI · React',
    summary: 'Full-stack team scheduling board backed by FastAPI REST endpoints.',
    repoUrl: 'https://github.com/saranasai-21/Appointment_Board',
    liveUrl: 'https://appointment-board-alpha.vercel.app',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'vcube',
    role: 'AI/ML & Data Science Trainee',
    company: 'V Cube Software Solutions Pvt. Ltd.',
    period: 'Sep 2025 — Feb 2026',
    location: 'Hyderabad, India',
    type: 'Industrial Training',
    stack: ['Python', 'SQL', 'scikit-learn', 'TensorFlow', 'Keras', 'Pandas'],
    bullets: [
      'Applied Python, SQL, statistics, and ML workflows to real-world datasets and business case studies.',
      'Executed preprocessing, EDA, feature engineering, and visualization with Pandas, NumPy, Matplotlib, and Seaborn.',
      'Built and evaluated classification, regression, NLP, and vision models in scikit-learn and TensorFlow/Keras.',
    ],
    verifyUrl:
      'https://drive.google.com/file/d/1HHSN_0txu9nxqTlSNoBgcpmocE6NGpHE/view?usp=sharing',
  },
  {
    id: 'edunet',
    role: 'AI & Data Analytics Intern',
    company: 'Edunet Foundation',
    period: 'May 2025 — Jun 2025',
    location: 'Remote / India',
    type: 'Internship',
    stack: ['EfficientNetV2B2', 'TensorFlow', 'Keras', 'Gradio', 'HF Spaces'],
    bullets: [
      'Built and deployed a real-time 10-class E-Waste Image Classification web app on Hugging Face Spaces.',
      'Achieved 96.67% accuracy, 96.71% precision, and 96.64% F1-score via transfer learning and preprocessing.',
      'Implemented EarlyStopping, ModelCheckpoint, Adam, and mixed-precision training controls.',
    ],
    verifyUrl:
      'https://drive.google.com/file/d/1isTQX6CLf1ZjiObffDWb6jq4DPZBz79k/view?usp=sharing',
    githubUrl:
      'https://github.com/saranasai-21/E--Waste-Image-Classification-using-Efficientnet-Model.git',
    liveUrl: 'https://huggingface.co/spaces/saranasai/e-waste-image-classification',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'coursera-genai',
    title: 'Generative AI with Large Language Models',
    issuer: 'Coursera',
    year: '2026',
    tag: 'LLM Systems',
    verifyUrl: 'https://coursera.org/share/31868a76ad869f31a1664923cf273129',
  },
  {
    id: 'simplilearn-ml',
    title: 'Machine Learning using Python',
    issuer: 'Simplilearn',
    year: '2026',
    tag: 'ML Foundations',
    verifyUrl: 'https://simpli-web.app.link/e/eZUwUc1j53b',
  },
  {
    id: 'deloitte-forage',
    title: 'Data Analytics Job Simulation',
    issuer: 'Deloitte · Forage',
    year: '2026',
    tag: 'Analytics',
    verifyUrl:
      'https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_69f905296102c3e16a7274e3_1777933077108_completion_certificate.pdf',
  },
  {
    id: 'tata-forage',
    title: 'GenAI-Powered Data Analytics Simulation',
    issuer: 'TCS · Forage',
    year: '2026',
    tag: 'GenAI',
    verifyUrl:
      'https://www.theforage.com/completion-certificates/ifobHAoMjQs9s6bKS/gMTdCXwDdLYoXZ3wG_ifobHAoMjQs9s6bKS_69f905296102c3e16a7274e3_1778042695019_completion_certificate.pdf',
  },
  {
    id: 'nptel-python',
    title: 'The Joy of Computing Using Python (NPTEL Elite)',
    issuer: 'IIT Ropar · NPTEL',
    year: '2025',
    tag: 'Elite',
    verifyUrl:
      'https://archive.nptel.ac.in/content/noc/NOC25/SEM2/Ecertificates/106/noc25-cs103/Course/NPTEL25CS103S336570283910782438.pdf',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech — Electrical & Electronics Engineering (EEE)',
    institution: 'Rajiv Gandhi University of Knowledge Technologies (RGUKT)',
    location: 'Ongole, Andhra Pradesh',
    period: '2022 — 2026',
    score: 'CGPA 7.5',
  },
  {
    degree: 'Pre-University Course (M.Bi.P.C)',
    institution: 'Rajiv Gandhi University of Knowledge Technologies (RGUKT)',
    location: 'Ongole, Andhra Pradesh',
    period: '2020 — 2022',
    score: 'CGPA 8.54',
  },
  {
    degree: '10th Class Secondary Education',
    institution: 'Wonworld School',
    location: 'Visakhapatnam, Andhra Pradesh',
    period: '2020',
    score: 'CGPA 9.8',
  },
];
