import { useState } from 'react';
import {
  X,
  Copy,
  Check,
  FileText,
  Download,
  ArrowUpRight,
  MapPin,
  Clock,
  Terminal,
} from 'lucide-react';
import { CANDIDATE, PROJECTS } from '../data/portfolioData';

interface RecruiterBriefModalProps {
  open: boolean;
  onClose: () => void;
  onOpenResume: () => void;
}

export function RecruiterBriefModal({ open, onClose, onOpenResume }: RecruiterBriefModalProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  if (!open) return null;

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[60] flex items-center justify-end bg-black/70 backdrop-blur-sm"
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        aria-label="Recruiter Fast-Track Summary"
        className="h-full w-full max-w-lg overflow-y-auto border-l border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
          <div>
            <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[var(--accent-primary)]">
              RECRUITER FAST-TRACK BRIEF
            </div>
            <h2 className="mt-1 font-display text-2xl font-bold text-[var(--ink-primary)]">
              {CANDIDATE.name}
            </h2>
            <p className="text-sm text-[var(--ink-secondary)]">{CANDIDATE.roleHeadline}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Recruiter Brief"
            className="rounded-lg border border-[var(--border-hairline)] p-2 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <div className="flex items-center gap-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 text-xs text-[var(--ink-secondary)]">
            <Clock className="h-4 w-4 text-[var(--accent-secondary)] shrink-0" />
            <span>{CANDIDATE.availability}</span>
          </div>
          <div className="flex items-center gap-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 text-xs text-[var(--ink-secondary)]">
            <MapPin className="h-4 w-4 text-[var(--accent-primary)] shrink-0" />
            <span>{CANDIDATE.location}</span>
          </div>
        </div>

        <div className="mt-6">
          <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[var(--ink-muted)] mb-2.5">
            Target Engineering Roles
          </div>
          <div className="flex flex-wrap gap-1.5">
            {CANDIDATE.targetRoles.map((role) => (
              <span
                key={role}
                className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1 font-mono-tech text-xs text-[var(--ink-primary)]"
              >
                {role}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 space-y-2.5">
          <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[var(--ink-muted)]">
            Direct Contact
          </div>
          <div className="flex items-center justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5">
            <span className="font-mono-tech text-xs text-[var(--ink-primary)]">
              {CANDIDATE.email}
            </span>
            <button
              type="button"
              onClick={() => handleCopy(CANDIDATE.email, 'email')}
              className="inline-flex items-center gap-1 rounded-md border border-[var(--border-hairline)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
            >
              {copiedField === 'email' ? (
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
          <div className="flex items-center justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5">
            <span className="font-mono-tech text-xs text-[var(--ink-primary)]">
              {CANDIDATE.phone}
            </span>
            <button
              type="button"
              onClick={() => handleCopy(CANDIDATE.phone, 'phone')}
              className="inline-flex items-center gap-1 rounded-md border border-[var(--border-hairline)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
            >
              {copiedField === 'phone' ? (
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
        </div>

        <div className="mt-6">
          <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[var(--ink-muted)] mb-2.5">
            Documents
          </div>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <button
              type="button"
              onClick={onOpenResume}
              className="flex items-center justify-between rounded-xl border border-[var(--accent-primary)]/50 bg-[var(--accent-primary-soft)] px-4 py-3 font-mono-tech text-xs font-medium text-[var(--accent-primary)] hover:bg-[var(--accent-primary)] hover:text-white transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <FileText className="h-4 w-4" />
                Interactive Resume
              </span>
              <Download className="h-3.5 w-3.5" />
            </button>
            <a
              href={CANDIDATE.links.cvPdf}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-3 font-mono-tech text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--accent-primary)] transition-colors"
            >
              <span className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-[var(--accent-secondary)]" />
                Technical CV
              </span>
              <Download className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-6">
          <div className="flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-widest text-[var(--ink-muted)] mb-2.5">
            <Terminal className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
            <span>6 Live Deployed AI Demos</span>
          </div>
          <div className="space-y-2">
            {PROJECTS.map((p) => (
              <a
                key={p.id}
                href={p.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 transition-colors hover:border-[var(--accent-primary)]"
              >
                <div>
                  <div className="text-xs font-semibold text-[var(--ink-primary)] group-hover:text-[var(--accent-primary)]">
                    {p.index} · {p.shortTitle}
                  </div>
                  <div className="font-mono-tech text-[10px] text-[var(--ink-muted)]">
                    {p.deploymentHost}
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[var(--ink-muted)] group-hover:text-[var(--accent-primary)]" />
              </a>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
