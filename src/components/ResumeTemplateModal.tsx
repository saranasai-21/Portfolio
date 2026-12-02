import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import {
  Camera,
  Download,
  FileText,
  Globe,
  GraduationCap,
  Award,
  Briefcase,
  Mail,
  MapPin,
  Phone,
  Printer,
  Trash2,
  User,
  Wrench,
  X,
} from 'lucide-react';
import { CANDIDATE } from '../data/portfolioData';

interface ResumeTemplateModalProps {
  open: boolean;
  onClose: () => void;
}

const PHOTO_STORAGE_KEY = 'bss-resume-photo-dataurl';

const RESUME_SKILLS = [
  { name: 'Python / SQL / DSA', level: 92 },
  { name: 'LangGraph / RAG / LLMs', level: 90 },
  { name: 'TensorFlow / PyTorch', level: 88 },
  { name: 'Computer Vision / CNN', level: 88 },
  { name: 'FastAPI / Docker / CI', level: 84 },
  { name: 'Pandas / Plotly / Power BI', level: 88 },
];

export function ResumeTemplateModal({ open, onClose }: ResumeTemplateModalProps) {
  const [photoUrl, setPhotoUrl] = useState<string | null>(() => {
    try {
      return localStorage.getItem(PHOTO_STORAGE_KEY);
    } catch {
      return null;
    }
  });
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoUrl(reader.result);
        try {
          localStorage.setItem(PHOTO_STORAGE_KEY, reader.result);
        } catch {
          // Ignore storage quota limits
        }
      }
    };
    reader.readAsDataURL(file);
  };

  const clearPhoto = () => {
    setPhotoUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    try {
      localStorage.removeItem(PHOTO_STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const handlePrintPdf = () => {
    window.print();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Modern Resume Template Preview"
      onClick={onClose}
      className="resume-modal-backdrop fixed inset-0 z-[70] overflow-y-auto bg-slate-950/75 p-3 sm:p-6 backdrop-blur-sm"
    >
      <div onClick={(e) => e.stopPropagation()} className="mx-auto max-w-[860px]">
        {/* Top Action Toolbar (Hidden when printing) */}
        <div className="print-hidden mb-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/15 bg-slate-900/95 px-4 py-2.5 text-white shadow-xl">
          <div className="flex items-center gap-2 text-xs font-mono-tech">
            <FileText className="h-4 w-4 text-indigo-400" />
            <span>CV-Template-05 · Interactive A4 Resume</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 font-mono-tech text-[11px] hover:bg-white/20 cursor-pointer"
            >
              <Camera className="h-3.5 w-3.5 text-cyan-300" />
              <span>{photoUrl ? 'Change Photo' : 'Upload Photo'}</span>
            </button>

            {photoUrl && (
              <button
                type="button"
                onClick={clearPhoto}
                title="Remove uploaded photo"
                className="inline-flex items-center gap-1 rounded-lg border border-rose-400/30 bg-rose-500/15 px-2.5 py-1.5 font-mono-tech text-[11px] text-rose-200 hover:bg-rose-500/25 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Remove</span>
              </button>
            )}

            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-500 px-3.5 py-1.5 font-mono-tech text-[11px] font-semibold text-white hover:bg-indigo-400 cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / Save PDF</span>
            </button>

            <a
              href={CANDIDATE.links.resumePdf}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-white/20 px-2.5 py-1.5 font-mono-tech text-[11px] text-slate-200 hover:bg-white/10"
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Original PDF</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume view"
              className="rounded-lg border border-white/15 p-1.5 text-slate-300 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* A4 RESUME SHEET — Exact CV-Template-05 Structure */}
        <article className="resume-a4-sheet mx-auto w-full bg-white text-[#2f3134] shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-[34%_66%]">
          {/* LEFT SIDEBAR (#f1f2f4 with Charcoal #333538 Arch Blocks) */}
          <aside className="bg-[#f1f2f4] flex flex-col justify-between px-5 sm:px-6">
            {/* Top Charcoal Arch Block: Name + Role + Circular Photo Placeholder */}
            <div>
              <div className="bg-[#333538] text-white pt-8 pb-24 px-4 text-center rounded-b-[999px] relative">
                <h1 className="font-display text-xl sm:text-[22px] font-extrabold tracking-wide uppercase leading-tight">
                  BAGADI SARANA SAI
                </h1>
                <p className="mt-1.5 text-[10px] tracking-[0.16em] uppercase text-slate-300">
                  AI / ML &amp; GENAI ENGINEER
                </p>
              </div>

              {/* Overlapping Circular Photo Frame with Click-to-Upload Placeholder */}
              <div className="-mt-20 flex justify-center relative z-10">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  title="Click to upload your photo"
                  className="group relative h-36 w-36 rounded-full border-[7px] border-[#333538] bg-white p-1 shadow-md cursor-pointer overflow-hidden"
                >
                  {photoUrl ? (
                    <>
                      <img
                        src={photoUrl}
                        alt="Bagadi Sarana Sai"
                        className="h-full w-full rounded-full object-cover"
                      />
                      <span className="print-hidden absolute inset-0 flex items-center justify-center rounded-full bg-black/50 text-[10px] font-semibold uppercase tracking-wider text-white opacity-0 transition-opacity group-hover:opacity-100">
                        Change Photo
                      </span>
                    </>
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center rounded-full border-2 border-dashed border-slate-300 bg-slate-100 text-slate-500 transition-colors group-hover:border-[#333538] group-hover:text-[#333538]">
                      <User className="h-9 w-9 opacity-60" />
                      <span className="mt-1 text-[9px] font-bold uppercase tracking-wider">
                        Photo Placeholder
                      </span>
                      <span className="print-hidden text-[8px] text-slate-400">
                        Click to upload
                      </span>
                    </div>
                  )}
                </button>
              </div>

              {/* CONTACT ME */}
              <div className="mt-6 px-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#333538] text-white">
                    <User className="h-3.5 w-3.5" />
                  </span>
                  <h2 className="font-display text-sm font-extrabold tracking-wide uppercase text-[#2f3134]">
                    CONTACT ME
                  </h2>
                </div>

                <div className="mt-3 space-y-2 text-[11px] text-[#45484c]">
                  <div className="flex items-center gap-2">
                    <Phone className="h-3 w-3 shrink-0 text-[#333538]" />
                    <span>{CANDIDATE.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="h-3 w-3 shrink-0 text-[#333538]" />
                    <span className="break-all">{CANDIDATE.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="h-3 w-3 shrink-0 text-[#333538]" />
                    <span className="break-all">github.com/saranasai-21</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="h-3 w-3 mt-0.5 shrink-0 text-[#333538]" />
                    <span>{CANDIDATE.location}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Charcoal Arch Block: Education + Certifications */}
            <div className="mt-7 bg-[#333538] text-white pt-12 pb-7 px-5 rounded-t-[130px]">
              {/* EDUCATION */}
              <div className="flex items-center gap-2.5">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-[#333538]">
                  <GraduationCap className="h-3.5 w-3.5" />
                </span>
                <h2 className="font-display text-sm font-extrabold tracking-wide uppercase">
                  EDUCATION
                </h2>
              </div>

              <div className="mt-3 space-y-3 text-[11px]">
                <div>
                  <div className="font-bold uppercase tracking-wide text-white">
                    RGUKT ONGOLE
                  </div>
                  <div className="text-slate-300">B.Tech, Electrical &amp; Electronics</div>
                  <div className="text-slate-400 text-[10px]">2022 – 2026 · CGPA 7.5</div>
                </div>
                <div>
                  <div className="font-bold uppercase tracking-wide text-white">
                    RGUKT ONGOLE
                  </div>
                  <div className="text-slate-300">Pre-University (M.Bi.P.C)</div>
                  <div className="text-slate-400 text-[10px]">2020 – 2022 · CGPA 8.54</div>
                </div>
                <div>
                  <div className="font-bold uppercase tracking-wide text-white">
                    WONWORLD SCHOOL
                  </div>
                  <div className="text-slate-300">10th Class · Visakhapatnam</div>
                  <div className="text-slate-400 text-[10px]">2020 · CGPA 9.8</div>
                </div>
              </div>

              {/* CERTIFICATIONS (Adapting References Arch Slot) */}
              <div className="mt-6 flex items-center gap-2.5">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-[#333538]">
                  <Award className="h-3.5 w-3.5" />
                </span>
                <h2 className="font-display text-sm font-extrabold tracking-wide uppercase">
                  CERTIFICATIONS
                </h2>
              </div>

              <div className="mt-3 space-y-2 text-[10.5px] text-slate-200 leading-snug">
                <div>
                  <div className="font-bold text-white">GenAI with LLMs</div>
                  <div className="text-slate-400">Coursera · 2026</div>
                </div>
                <div>
                  <div className="font-bold text-white">Joy of Computing (Python)</div>
                  <div className="text-slate-400">IIT Ropar · NPTEL Elite · 2025</div>
                </div>
                <div>
                  <div className="font-bold text-white">Data &amp; GenAI Analytics</div>
                  <div className="text-slate-400">Deloitte &amp; TCS Forage · 2026</div>
                </div>
                <div>
                  <div className="font-bold text-white">Machine Learning (Python)</div>
                  <div className="text-slate-400">Simplilearn · 2026</div>
                </div>
              </div>
            </div>
          </aside>

          {/* RIGHT MAIN COLUMN (#ffffff) */}
          <div className="bg-white px-6 sm:px-8 py-8 flex flex-col justify-between space-y-5">
            {/* ABOUT ME */}
            <section>
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#333538] text-white">
                  <User className="h-3.5 w-3.5" />
                </span>
                <h2 className="font-display text-sm font-extrabold tracking-wide uppercase text-[#2f3134]">
                  ABOUT ME
                </h2>
              </div>
              <p className="mt-2.5 text-[11.5px] leading-relaxed text-[#4f5257]">
                B.Tech (EEE) engineering graduate specializing in Artificial Intelligence, Machine
                Learning, Generative AI, and Full-Stack AI deployment. Proven experience shipping
                multi-agent LangGraph platforms, hybrid BM25 + ChromaDB RAG pipelines, explainable
                Grad-CAM medical vision classifiers, and BiLSTM forecasting apps across Hugging Face
                Spaces, Render, and Streamlit. Available to join immediately and ready to relocate.
              </p>
            </section>

            {/* EXPERIENCE & DEPLOYED AI PROJECTS */}
            <section>
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#333538] text-white">
                  <Briefcase className="h-3.5 w-3.5" />
                </span>
                <h2 className="font-display text-sm font-extrabold tracking-wide uppercase text-[#2f3134]">
                  EXPERIENCE &amp; KEY PROJECTS
                </h2>
              </div>

              <div className="mt-3 space-y-3.5">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-[12px] font-extrabold uppercase text-[#2f3134]">
                      AI/ML &amp; DATA SCIENCE TRAINEE
                    </h3>
                    <span className="text-[10.5px] font-medium text-[#5f6368] shrink-0">
                      Sep 2025 – Feb 2026
                    </span>
                  </div>
                  <div className="text-[11px] italic text-[#5f6368]">
                    V Cube Software Solutions Pvt. Ltd. / Hyderabad
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-[#4f5257]">
                    Applied Python, SQL, EDA, feature engineering, and scikit-learn / TensorFlow
                    modeling across business case studies in classification, regression, NLP, and CV.
                  </p>
                </div>

                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-[12px] font-extrabold uppercase text-[#2f3134]">
                      AI &amp; DATA ANALYTICS INTERN
                    </h3>
                    <span className="text-[10.5px] font-medium text-[#5f6368] shrink-0">
                      May 2025 – Jun 2025
                    </span>
                  </div>
                  <div className="text-[11px] italic text-[#5f6368]">
                    Edunet Foundation / Hugging Face Spaces
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-[#4f5257]">
                    Built and deployed a 10-class E-Waste Image Classifier using EfficientNetV2B2
                    and Gradio achieving 96.67% accuracy, 96.71% precision, and 96.64% F1-score.
                  </p>
                </div>

                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-[12px] font-extrabold uppercase text-[#2f3134]">
                      AGENTIC AI DATA ANALYTICS &amp; HYBRID RAG SYSTEMS
                    </h3>
                    <span className="text-[10.5px] font-medium text-[#5f6368] shrink-0">
                      Live · HF Spaces
                    </span>
                  </div>
                  <div className="text-[11px] italic text-[#5f6368]">
                    LangGraph · Gemini · Groq · BM25 + ChromaDB · Docker
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-[#4f5257]">
                    Engineered a 6-agent analytics platform with AST-sandboxed Python execution and
                    a Dockerized RAG Q&amp;A assistant with hallucination grading &amp; auto-retry.
                  </p>
                </div>

                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-[12px] font-extrabold uppercase text-[#2f3134]">
                      PNEUMONIA CNN (GRAD-CAM) &amp; BILSTM GRID FORECASTING
                    </h3>
                    <span className="text-[10.5px] font-medium text-[#5f6368] shrink-0">
                      Render &amp; Streamlit
                    </span>
                  </div>
                  <div className="text-[11px] italic text-[#5f6368]">
                    DenseNet121 · CLAHE · FastAPI · Bidirectional LSTM
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-[#4f5257]">
                    Delivered 0.96 ROC-AUC (0.92 F1) chest X-ray diagnosis with Grad-CAM overlays,
                    and next-hour EKPC load forecasting achieving R² 0.9905 and 98%+ band accuracy.
                  </p>
                </div>
              </div>
            </section>

            {/* SKILLS (2-Column Progress Bars matching CV-Template-05) */}
            <section>
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#333538] text-white">
                  <Wrench className="h-3.5 w-3.5" />
                </span>
                <h2 className="font-display text-sm font-extrabold tracking-wide uppercase text-[#2f3134]">
                  SKILLS
                </h2>
              </div>

              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                {RESUME_SKILLS.map((skill) => (
                  <div key={skill.name} className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium text-[#3f4246] truncate">
                      {skill.name}
                    </span>
                    <div className="h-1.5 w-20 shrink-0 bg-slate-200 overflow-hidden">
                      <div
                        className="h-full bg-[#333538]"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* LANGUAGE & TOOLS / AVAILABILITY */}
            <section className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-1">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#333538] text-white">
                    <Globe className="h-3.5 w-3.5" />
                  </span>
                  <h2 className="font-display text-sm font-extrabold tracking-wide uppercase text-[#2f3134]">
                    LANGUAGE
                  </h2>
                </div>
                <div className="mt-2.5 grid grid-cols-2 gap-1.5 text-[10.5px] font-semibold uppercase text-[#45484c]">
                  <span>• ENGLISH (PRO)</span>
                  <span>• TELUGU (NATIVE)</span>
                  <span>• HINDI (BASIC)</span>
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#333538] text-white">
                    <Wrench className="h-3.5 w-3.5" />
                  </span>
                  <h2 className="font-display text-sm font-extrabold tracking-wide uppercase text-[#2f3134]">
                    TOOLS &amp; STATUS
                  </h2>
                </div>
                <div className="mt-2.5 grid grid-cols-2 gap-1.5 text-[10.5px] font-semibold uppercase text-[#45484c]">
                  <span>• BLENDER · MATLAB</span>
                  <span>• AUTOCAD · GIT</span>
                  <span>• IMMEDIATE JOINER</span>
                  <span>• RELOCATE READY</span>
                </div>
              </div>
            </section>
          </div>
        </article>
      </div>
    </div>
  );
}
