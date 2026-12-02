import { Brain, Cpu, BarChart2, Server } from 'lucide-react';
import { SKILL_QUADRANTS } from '../data/portfolioData';

const ICONS = {
  genai: Cpu,
  'ml-dl': Brain,
  data: BarChart2,
  deploy: Server,
} as const;

export function SkillsSpread() {
  return (
    <section id="skills" className="scroll-mt-10 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 border-b border-[var(--border-hairline)] pb-6">
          <div>
            <div className="font-mono-tech text-xs uppercase tracking-widest text-[var(--accent-primary)]">
              03 // Technical Capabilities
            </div>
            <h2 className="mt-1.5 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[var(--ink-primary)]">
              Skills &amp; Engineering Stack
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm text-[var(--ink-secondary)]">
            End-to-end execution across GenAI agents, deep learning vision, statistical EDA, and
            cloud container deployment.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {SKILL_QUADRANTS.map((quad) => {
            const Icon = ICONS[quad.id as keyof typeof ICONS] ?? Cpu;
            const isPrimary = quad.accent === 'indigo';
            const isTint = quad.accent === 'tint';

            return (
              <div
                key={quad.id}
                className={`rounded-2xl border p-6 transition-colors ${
                  isPrimary
                    ? 'border-[var(--accent-primary)]/40 bg-[var(--accent-primary-soft)] text-[var(--ink-primary)]'
                    : isTint
                    ? 'border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink-primary)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)]'
                }`}
                style={{ boxShadow: 'var(--shadow-spread)' }}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg sm:text-xl font-bold">{quad.title}</h3>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-primary)] text-white">
                    <Icon className="h-4 w-4" />
                  </span>
                </div>

                <ul className="mt-4 space-y-2">
                  {quad.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-[var(--ink-secondary)]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
