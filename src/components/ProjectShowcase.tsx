import { useState } from 'react';
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  GitBranch,
  Layers,
  X,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';

const CATEGORIES = ['All', 'Hybrid RAG', 'Computer Vision', 'Time-Series', 'Agentic GenAI'] as const;

export function ProjectShowcase() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="scroll-mt-10 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Clean Section Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-[var(--border-hairline)] pb-6">
          <div>
            <div className="font-mono-tech text-xs uppercase tracking-widest text-[var(--accent-primary)]">
              02 // Selected Projects
            </div>
            <h2 className="mt-1.5 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[var(--ink-primary)]">
              Deployed AI Applications
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`rounded-lg px-2.5 py-1.5 font-mono-tech text-[11px] transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--accent-primary)] text-white font-semibold'
                      : 'border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean 3-Column Personal Project Cards with Live Demo Previews */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] transition-all hover:border-[var(--accent-primary)]/60"
              style={{ boxShadow: 'var(--shadow-spread)' }}
            >
              <div>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="relative block aspect-video w-full overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)]"
                >
                  {project.previewImage ? (
                    <img
                      src={project.previewImage}
                      alt={`${project.title} live demo preview`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col justify-between p-4 bg-gradient-to-br from-[#0b132b] via-[#152247] to-[#0b1120] text-slate-100">
                      <div className="flex items-center justify-between text-[10px] font-mono-tech text-cyan-300">
                        <span>LANGGRAPH // 6 AGENTS</span>
                        <span>AST SANDBOX</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 my-auto py-2">
                        {[
                          'Ingest',
                          'Profile QA',
                          'AST Guard',
                          'Plotly Viz',
                          'Insights',
                          'PDF / PPTX',
                        ].map((node) => (
                          <div
                            key={node}
                            className="rounded-md border border-blue-400/25 bg-blue-500/15 px-2 py-1.5 text-center font-mono-tech text-[10px] text-white"
                          >
                            {node}
                          </div>
                        ))}
                      </div>
                      <div className="font-mono-tech text-[10px] text-slate-300">
                        huggingface.co/spaces/saranasai/AI-Data-Analyst
                      </div>
                    </div>
                  )}

                  <span className="absolute top-2.5 left-2.5 rounded-md bg-slate-950/80 px-2 py-0.5 font-mono-tech text-[10px] text-white backdrop-blur-md border border-white/10">
                    {project.deploymentHost}
                  </span>
                  <span className="absolute top-2.5 right-2.5 flex items-center gap-1 rounded-md bg-slate-950/80 px-2 py-0.5 font-mono-tech text-[10px] text-emerald-400 backdrop-blur-md border border-white/10">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    LIVE
                  </span>
                </a>

                <div className="p-5">
                  <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--accent-primary)] font-semibold">
                    {project.index} · {project.category}
                  </div>

                  <h3 className="mt-1.5 font-display text-lg font-bold tracking-tight text-[var(--ink-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                    {project.title}
                  </h3>

                  <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[var(--ink-secondary)] line-clamp-2">
                    {project.problemStatement}
                  </p>

                  <div className="mt-4 grid grid-cols-3 gap-1.5">
                    {project.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2 py-1.5"
                      >
                        <div className="font-display text-xs font-bold text-[var(--ink-primary)] truncate">
                          {m.value}
                        </div>
                        <div className="font-mono-tech text-[9px] uppercase tracking-wider text-[var(--ink-muted)] truncate">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-[var(--border-hairline)] px-5 py-3 bg-[var(--bg-canvas)]/40">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-medium text-[var(--ink-primary)] hover:text-[var(--accent-primary)] cursor-pointer"
                >
                  <Layers className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
                  <span>Case Study</span>
                </button>

                <div className="flex items-center gap-2">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
                  >
                    <GitBranch className="h-3 w-3" />
                    <span>Code</span>
                  </a>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg bg-[var(--accent-primary)] px-2.5 py-1 font-mono-tech text-[11px] font-medium text-white hover:opacity-90"
                  >
                    <span>Demo</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Structured Case Study Modal */}
      {selectedProject && (
        <div
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 sm:p-8"
            style={{ boxShadow: 'var(--shadow-dock)' }}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono-tech text-[11px] uppercase tracking-wider text-[var(--accent-primary)]">
                  <span>CASE STUDY {selectedProject.index}</span>
                  <span>·</span>
                  <span>{selectedProject.category}</span>
                  <span>·</span>
                  <span>{selectedProject.deploymentHost}</span>
                </div>
                <h3
                  id="case-study-title"
                  className="mt-1 font-display text-xl sm:text-2xl font-bold text-[var(--ink-primary)]"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close case study"
                className="rounded-lg border border-[var(--border-hairline)] p-2 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-4">
              <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--accent-primary)] font-semibold">
                Problem Statement
              </div>
              <p className="mt-1 text-xs sm:text-sm text-[var(--ink-primary)] leading-relaxed">
                {selectedProject.problemStatement}
              </p>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--ink-muted)] font-semibold">
                  Methodology
                </div>
                <ul className="mt-2 space-y-2">
                  {selectedProject.methodology.map((m) => (
                    <li
                      key={m}
                      className="flex items-start gap-2 text-xs sm:text-sm text-[var(--ink-secondary)]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--ink-muted)] font-semibold">
                  Challenges &amp; Key Outcomes
                </div>
                <ul className="mt-2 space-y-2">
                  {[...selectedProject.challengesAndSolutions, ...selectedProject.keyOutcomes].map(
                    (item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs sm:text-sm text-[var(--ink-secondary)]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-mint)]" />
                        <span>{item}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5 border-t border-[var(--border-hairline)] pt-4">
              {selectedProject.credentialUrl && (
                <a
                  href={selectedProject.credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] px-3.5 py-2 font-mono-tech text-xs text-[var(--ink-primary)] hover:border-[var(--accent-secondary)]"
                >
                  <Award className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
                  <span>Credential</span>
                </a>
              )}
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] px-3.5 py-2 font-mono-tech text-xs text-[var(--ink-primary)] hover:border-[var(--accent-primary)]"
              >
                <GitBranch className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={selectedProject.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-primary)] px-4 py-2 font-mono-tech text-xs font-semibold text-white hover:opacity-90"
              >
                <span>Open Live Demo</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
