import { useEffect, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Copy,
  Check,
  FileText,
  GitBranch,
  Mail,
  Phone,
  MapPin,
} from 'lucide-react';
import { CANDIDATE } from './data/portfolioData';
import { AgencyHero3D } from './components/AgencyHero3D';
import { NAV_SECTIONS, NavigationSystem } from './components/NavigationSystem';
import { ProjectShowcase } from './components/ProjectShowcase';
import { SkillsSpread } from './components/SkillsSpread';
import { VisualizationShowcase } from './components/VisualizationShowcase';
import { ExperienceAndCredentials } from './components/ExperienceAndCredentials';
import { RecruiterBriefModal } from './components/RecruiterBriefModal';
import { ResumeTemplateModal } from './components/ResumeTemplateModal';

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const attr = document.documentElement.getAttribute('data-theme');
    return attr === 'light' ? 'light' : 'dark';
  });
  const [activeSection, setActiveSection] = useState<string>('overview');
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [briefOpen, setBriefOpen] = useState<boolean>(false);
  const [resumeOpen, setResumeOpen] = useState<boolean>(() => {
    try {
      return new URLSearchParams(window.location.search).get('view') === 'resume';
    } catch {
      return false;
    }
  });
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try {
        localStorage.setItem('bss-theme-v3', next);
      } catch {
        // Ignore storage restrictions
      }
      return next;
    });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setScrollProgress(ratio);

      const probeY = window.scrollY + window.innerHeight * 0.32;
      let current = NAV_SECTIONS[0].id;
      for (const sec of NAV_SECTIONS) {
        const node = document.getElementById(sec.id);
        if (node && node.offsetTop <= probeY) {
          current = sec.id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || e.metaKey || e.ctrlKey || e.altKey) {
        return;
      }
      if (e.key === 'Escape') {
        setBriefOpen(false);
        setResumeOpen(false);
        return;
      }
      if (e.key.toLowerCase() === 't') {
        toggleTheme();
        return;
      }
      if (e.key.toLowerCase() === 'r') {
        setBriefOpen((prev) => !prev);
        return;
      }
      const num = Number(e.key);
      if (num >= 1 && num <= NAV_SECTIONS.length) {
        scrollToSection(NAV_SECTIONS[num - 1].id);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CANDIDATE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      window.location.href = `mailto:${CANDIDATE.email}`;
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      <NavigationSystem
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenRecruiterBrief={() => setBriefOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
        onNavigate={scrollToSection}
      />

      <main className="pb-28">
        {/* 01 // PERSONAL HERO + 3-IN-1 THREE.JS SHADER STAGE */}
        <section id="overview" className="scroll-mt-10 pt-10 sm:pt-16 pb-12 sm:pb-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left Lean Personal Intro */}
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1 font-mono-tech text-[11px] text-[var(--ink-secondary)]">
                  <span className="h-2 w-2 rounded-full bg-[var(--accent-mint)]" />
                  <span>{CANDIDATE.availability}</span>
                </div>

                <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold leading-[1.06] tracking-tight text-[var(--ink-primary)]">
                  Hi, I&apos;m{' '}
                  <span className="font-serif-classic italic font-normal text-[var(--accent-primary)]">
                    Sarana Sai
                  </span>
                  <span className="block mt-1">AI/ML Engineer.</span>
                </h1>

                <p className="mt-4 max-w-lg text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)]">
                  B.Tech EEE (2026) engineer designing and shipping multi-agent LLM workflows,
                  hybrid RAG pipelines, explainable computer vision, and forecasting systems.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => scrollToSection('projects')}
                    className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 font-mono-tech text-xs font-semibold text-white hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    <span>Explore Projects</span>
                    <ArrowDownRight className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setResumeOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2.5 font-mono-tech text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--accent-primary)] transition-colors cursor-pointer"
                  >
                    <FileText className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                    <span>Resume</span>
                  </button>

                  <a
                    href={CANDIDATE.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5 font-mono-tech text-xs text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                  >
                    <GitBranch className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
                    <span>GitHub</span>
                  </a>

                  <a
                    href={CANDIDATE.links.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5 font-mono-tech text-xs text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>

                {/* 3 Crisp Personal Benchmarks */}
                <div className="mt-7 grid grid-cols-3 gap-2.5 max-w-md">
                  <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3">
                    <div className="font-display text-lg sm:text-2xl font-bold text-[var(--ink-primary)]">
                      06
                    </div>
                    <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--accent-primary)] font-semibold">
                      Live AI Apps
                    </div>
                  </div>
                  <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3">
                    <div className="font-display text-lg sm:text-2xl font-bold text-[var(--ink-primary)]">
                      0.9905
                    </div>
                    <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--accent-primary)] font-semibold">
                      BiLSTM R²
                    </div>
                  </div>
                  <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3">
                    <div className="font-display text-lg sm:text-2xl font-bold text-[var(--ink-primary)]">
                      0.96
                    </div>
                    <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--accent-primary)] font-semibold">
                      Vision AUC
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Interactive 3D Stage (Ribbon Sphere, Galaxy Rings, Radial Pinsphere) */}
              <div className="lg:col-span-6 h-[310px] sm:h-[390px] lg:h-[460px]">
                <AgencyHero3D theme={theme} />
              </div>
            </div>
          </div>
        </section>

        {/* 02 // SELECTED PROJECTS */}
        <ProjectShowcase />

        {/* 03 // TECHNICAL SKILLS */}
        <SkillsSpread />

        {/* 04 // DATA & MODEL BENCHMARKS */}
        <VisualizationShowcase />

        {/* 05 // EXPERIENCE, SELECTED 5 GITHUB BUILDS & CERTIFICATIONS */}
        <ExperienceAndCredentials />

        {/* 06 // PERSONAL CONTACT & DOCUMENTS */}
        <section id="contact" className="scroll-mt-10 pt-8 pb-6">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div
              className="rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-7 sm:p-10"
              style={{ boxShadow: 'var(--shadow-spread)' }}
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <div className="font-mono-tech text-xs uppercase tracking-widest text-[var(--accent-primary)]">
                    06 // Get In Touch
                  </div>
                  <h2 className="mt-1.5 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[var(--ink-primary)]">
                    Open for{' '}
                    <span className="font-serif-classic italic font-normal text-[var(--accent-primary)]">
                      AI/ML &amp; GenAI
                    </span>{' '}
                    Opportunities.
                  </h2>
                  <p className="mt-3 max-w-lg text-sm leading-relaxed text-[var(--ink-secondary)]">
                    Available to join immediately and ready to relocate. Feel free to reach out or
                    review my interactive resume and full CV.
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-mono-tech text-[var(--ink-muted)]">
                    <MapPin className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                    <span>{CANDIDATE.location}</span>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-2.5">
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3">
                    <a
                      href={`mailto:${CANDIDATE.email}`}
                      className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[var(--ink-primary)] hover:text-[var(--accent-primary)] truncate"
                    >
                      <Mail className="h-4 w-4 text-[var(--accent-primary)] shrink-0" />
                      <span className="font-mono-tech truncate">{CANDIDATE.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={copyEmail}
                      className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer shrink-0"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3 w-3 text-[var(--accent-mint)]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <a
                    href={`tel:${CANDIDATE.phone.replace(/\s+/g, '')}`}
                    className="flex items-center justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 text-xs sm:text-sm text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
                  >
                    <span className="flex items-center gap-2 font-mono-tech">
                      <Phone className="h-4 w-4 text-[var(--accent-secondary)]" />
                      {CANDIDATE.phone}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[var(--ink-muted)]" />
                  </a>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setResumeOpen(true)}
                      className="flex items-center justify-center gap-1.5 rounded-xl bg-[var(--accent-primary)] py-2.5 font-mono-tech text-xs font-semibold text-white hover:opacity-90 cursor-pointer"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      <span>Interactive Resume</span>
                    </button>
                    <a
                      href={CANDIDATE.links.cvPdf}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] py-2.5 font-mono-tech text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-primary)]"
                    >
                      <FileText className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
                      <span>Full CV PDF</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <footer className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-2 px-1 font-mono-tech text-[11px] text-[var(--ink-muted)]">
              <div>© 2026 {CANDIDATE.name}</div>
              <div>Shortcuts: [1–6] Sections · [T] Theme · [R] Recruiter Brief</div>
            </footer>
          </div>
        </section>
      </main>

      <RecruiterBriefModal
        open={briefOpen}
        onClose={() => setBriefOpen(false)}
        onOpenResume={() => {
          setBriefOpen(false);
          setResumeOpen(true);
        }}
      />
      <ResumeTemplateModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}

export default App;
