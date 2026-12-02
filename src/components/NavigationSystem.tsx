import {
  Award,
  BarChart3,
  Briefcase,
  Compass,
  Cpu,
  FileText,
  Layers,
  Mail,
  Moon,
  Sun,
} from 'lucide-react';
import { CANDIDATE } from '../data/portfolioData';

export interface NavSection {
  id: string;
  label: string;
  icon: typeof Compass;
}

export const NAV_SECTIONS: NavSection[] = [
  { id: 'overview', label: 'Overview', icon: Compass },
  { id: 'projects', label: 'Projects', icon: Cpu },
  { id: 'skills', label: 'Skills & Metrics', icon: Layers },
  { id: 'visualizations', label: 'Benchmarks', icon: BarChart3 },
  { id: 'experience', label: 'Experience & GitHub', icon: Award },
  { id: 'contact', label: 'Contact', icon: Mail },
];

interface NavigationSystemProps {
  activeSection: string;
  scrollProgress: number;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenRecruiterBrief: () => void;
  onOpenResume: () => void;
  onNavigate: (sectionId: string) => void;
}

export function NavigationSystem({
  activeSection,
  scrollProgress,
  theme,
  onToggleTheme,
  onOpenRecruiterBrief,
  onOpenResume,
  onNavigate,
}: NavigationSystemProps) {
  const pct = Math.round(scrollProgress * 100);

  return (
    <>
      {/* Minimal Personal Portfolio Top Bar */}
      <header className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 py-3.5">
          <button
            type="button"
            onClick={() => onNavigate('overview')}
            className="flex items-center gap-3 text-left cursor-pointer group"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-primary)] font-mono-tech text-xs font-bold text-white">
              {CANDIDATE.monogram}
            </span>
            <div className="leading-tight">
              <div className="font-display text-sm font-bold tracking-tight text-[var(--ink-primary)]">
                {CANDIDATE.name}
              </div>
              <div className="flex items-center gap-1.5 font-mono-tech text-[10px] text-[var(--ink-muted)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-mint)]" />
                <span>AI / ML Engineer · Hyderabad</span>
              </div>
            </div>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenResume}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1.5 font-mono-tech text-[11px] text-[var(--ink-primary)] hover:border-[var(--accent-primary)] transition-colors cursor-pointer"
            >
              <FileText className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
              <span>Resume</span>
            </button>

            <button
              type="button"
              onClick={onOpenRecruiterBrief}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-[var(--accent-primary)] px-3.5 py-1.5 font-mono-tech text-[11px] font-semibold text-white hover:opacity-90 transition-opacity cursor-pointer"
            >
              <Briefcase className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden sm:inline">Recruiter Brief</span>
              <span className="sm:hidden">Brief</span>
            </button>
          </div>
        </div>
      </header>

      {/* Symbol-Only Bottom Navigation Dock */}
      <nav
        aria-label="Primary Portfolio Navigation"
        className="fixed bottom-4 sm:bottom-5 left-1/2 z-40 -translate-x-1/2"
      >
        <div
          className="flex items-center gap-1.5 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-glass)] px-2.5 py-1.5 backdrop-blur-xl"
          style={{ boxShadow: 'var(--shadow-dock)' }}
        >
          <span className="hidden sm:inline-block border-r border-[var(--border-hairline)] pl-1.5 pr-2.5 font-mono-tech text-[10px] text-[var(--ink-muted)]">
            {String(pct).padStart(2, '0')}%
          </span>

          <div className="flex items-center gap-1">
            {NAV_SECTIONS.map((sec) => {
              const Icon = sec.icon;
              const isActive = activeSection === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => onNavigate(sec.id)}
                  aria-label={sec.label}
                  title={sec.label}
                  className={`group relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[var(--accent-primary)] text-white'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-elevated)]'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--ink-primary)] opacity-0 shadow-md transition-opacity group-hover:opacity-100 hidden sm:block">
                    {sec.label}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="border-l border-[var(--border-hairline)] pl-1.5">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={theme === 'dark' ? 'Light Mode (T)' : 'Dark Mode (T)'}
              className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--accent-primary)] transition-colors cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-[var(--accent-secondary)]" />
              ) : (
                <Moon className="h-4 w-4 text-[var(--accent-primary)]" />
              )}
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}
