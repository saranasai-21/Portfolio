import {
  ArrowUpRight,
  Award,
  Code2,
  ExternalLink,
  GitBranch,
  GraduationCap,
  ShieldCheck,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  GITHUB_BUILDS,
  type GitHubBuild,
} from '../data/portfolioData';

function CompactGitHubCard({ repo }: { repo: GitHubBuild }) {
  return (
    <div className="group flex flex-col justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 transition-colors hover:border-[var(--accent-primary)]/60">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] text-[var(--accent-secondary)] font-semibold">
            <Code2 className="h-3.5 w-3.5" />
            {repo.lang}
          </span>
          <div className="flex items-center gap-1.5">
            {repo.liveUrl && (
              <a
                href={repo.liveUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`${repo.title} live demo`}
                className="rounded border border-[var(--accent-primary)]/40 bg-[var(--accent-primary-soft)] px-1.5 py-0.5 font-mono-tech text-[10px] text-[var(--accent-primary)] hover:bg-[var(--accent-primary)] hover:text-white transition-colors"
              >
                Live ↗
              </a>
            )}
            <a
              href={repo.repoUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${repo.title} GitHub repo`}
              className="text-[var(--ink-muted)] hover:text-[var(--ink-primary)] transition-colors"
            >
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <h4 className="mt-2 font-display text-sm sm:text-base font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
          {repo.title}
        </h4>
        <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">{repo.summary}</p>
      </div>

      <a
        href={repo.repoUrl}
        target="_blank"
        rel="noreferrer"
        className="mt-3 inline-flex items-center gap-1 font-mono-tech text-[10px] text-[var(--ink-muted)] hover:text-[var(--accent-primary)]"
      >
        <GitBranch className="h-3 w-3" />
        <span className="truncate">{repo.name}</span>
      </a>
    </div>
  );
}

export function ExperienceAndCredentials() {
  return (
    <section id="experience" className="scroll-mt-10 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="border-b border-[var(--border-hairline)] pb-6">
          <div className="font-mono-tech text-xs uppercase tracking-widest text-[var(--accent-primary)]">
            05 // Experience, GitHub &amp; Credentials
          </div>
          <h2 className="mt-1.5 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[var(--ink-primary)]">
            Internships, Selected Repos &amp; Certifications
          </h2>
        </div>

        {/* Experience Timeline */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {EXPERIENCES.map((exp) => (
            <article
              key={exp.id}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-7"
              style={{ boxShadow: 'var(--shadow-spread)' }}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-md bg-[var(--accent-primary-soft)] px-2.5 py-1 font-mono-tech text-[11px] font-medium text-[var(--accent-primary)]">
                    {exp.type}
                  </span>
                  <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
                    {exp.period}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl sm:text-2xl font-bold text-[var(--ink-primary)]">
                  {exp.role}
                </h3>
                <div className="mt-1 font-medium text-sm text-[var(--accent-primary)]">
                  {exp.company} · <span className="text-[var(--ink-muted)]">{exp.location}</span>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {exp.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--ink-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[var(--border-hairline)] pt-5">
                {exp.verifyUrl && (
                  <a
                    href={exp.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] px-3.5 py-2 font-mono-tech text-xs text-[var(--ink-primary)] hover:border-[var(--accent-primary)]"
                  >
                    <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent-mint)]" />
                    <span>Verify Certificate</span>
                  </a>
                )}
                {exp.githubUrl && (
                  <a
                    href={exp.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] px-3 py-2 font-mono-tech text-xs text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                  >
                    <GitBranch className="h-3.5 w-3.5" />
                    <span>Repo</span>
                  </a>
                )}
                {exp.liveUrl && (
                  <a
                    href={exp.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-primary)] px-3.5 py-2 font-mono-tech text-xs font-medium text-white hover:opacity-90"
                  >
                    <span>Live App</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Selected 5 GitHub Builds */}
        <div id="github-lab" className="mt-12 pt-8 border-t border-[var(--border-hairline)]">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="font-mono-tech text-xs uppercase tracking-widest text-[var(--accent-secondary)]">
                GitHub Archive // Selected 5
              </div>
              <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold tracking-tight text-[var(--ink-primary)]">
                Additional Engineering Builds
              </h3>
            </div>
            <a
              href="https://github.com/saranasai-21?tab=repositories"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--accent-primary)] hover:underline"
            >
              <span>View all repositories</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {GITHUB_BUILDS.map((repo) => (
              <CompactGitHubCard key={repo.name} repo={repo} />
            ))}
          </div>
        </div>

        {/* Education & Certifications */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-7">
            <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest text-[var(--ink-muted)]">
              <GraduationCap className="h-4 w-4 text-[var(--accent-primary)]" />
              <span>Academic Foundation</span>
            </div>

            <div className="mt-5 space-y-5">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.degree}
                  className="border-l-2 border-[var(--border-strong)] pl-4 transition-colors hover:border-[var(--accent-primary)]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-tech text-[11px] text-[var(--accent-secondary)] font-semibold">
                      {edu.period}
                    </span>
                    <span className="rounded border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2 py-0.5 font-mono-tech text-[11px] font-semibold text-[var(--ink-primary)]">
                      {edu.score}
                    </span>
                  </div>
                  <h4 className="mt-1.5 font-display text-base font-bold text-[var(--ink-primary)]">
                    {edu.degree}
                  </h4>
                  <p className="mt-0.5 text-xs sm:text-sm text-[var(--ink-secondary)]">
                    {edu.institution}
                  </p>
                  <p className="text-xs text-[var(--ink-muted)]">{edu.location}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-7">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest text-[var(--ink-muted)]">
                <Award className="h-4 w-4 text-[var(--accent-secondary)]" />
                <span>Verified Certifications</span>
              </div>
              <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                CLICK TO VERIFY ↗
              </span>
            </div>

            <div className="mt-5 divide-y divide-[var(--border-hairline)]">
              {CERTIFICATIONS.map((cert) => (
                <a
                  key={cert.id}
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-4 py-3.5 transition-colors first:pt-1 last:pb-1"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display text-sm sm:text-base font-semibold text-[var(--ink-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                        {cert.title}
                      </span>
                      <span className="rounded bg-[var(--bg-canvas)] px-2 py-0.5 font-mono-tech text-[10px] uppercase tracking-wider text-[var(--accent-secondary)] border border-[var(--border-hairline)]">
                        {cert.tag}
                      </span>
                    </div>
                    <div className="mt-0.5 font-mono-tech text-xs text-[var(--ink-muted)]">
                      {cert.issuer} · {cert.year}
                    </div>
                  </div>

                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--ink-secondary)] transition-colors group-hover:border-[var(--accent-primary)] group-hover:text-[var(--accent-primary)]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
