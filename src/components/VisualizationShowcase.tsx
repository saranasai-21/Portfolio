import { useState } from 'react';
import { BarChart3, PieChart, TrendingUp } from 'lucide-react';

const MODEL_BARS = [
  { name: 'BiLSTM (R²)', value: 99.05, display: '0.9905' },
  { name: 'E-Waste Acc', value: 96.67, display: '96.67%' },
  { name: 'Pneumonia AUC', value: 96.0, display: '0.96' },
  { name: 'Pneumonia F1', value: 92.0, display: '0.92' },
];

const STACK_SHARE = [
  { label: 'GenAI & RAG', pct: 35, color: 'var(--accent-primary)' },
  { label: 'Vision & DL', pct: 30, color: 'var(--accent-secondary)' },
  { label: 'Forecasting', pct: 20, color: 'var(--accent-mint)' },
  { label: 'MLOps & API', pct: 15, color: 'var(--ink-muted)' },
];

const FORECAST_ACTUAL = [420, 445, 490, 535, 560, 540, 515, 485, 505, 550, 580, 565];
const FORECAST_PRED = [424, 442, 486, 530, 558, 544, 512, 489, 501, 547, 576, 568];

function toPolyline(values: number[], width: number, height: number, min: number, max: number) {
  return values
    .map((v, i) => {
      const x = (i / (values.length - 1)) * (width - 24) + 12;
      const y = height - 16 - ((v - min) / (max - min)) * (height - 32);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
}

export function VisualizationShowcase() {
  const [hoveredBar, setHoveredBar] = useState<string | null>(null);

  return (
    <section id="visualizations" className="scroll-mt-10 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="border-b border-[var(--border-hairline)] pb-6">
          <div className="font-mono-tech text-xs uppercase tracking-widest text-[var(--accent-primary)]">
            04 // Model Benchmarks &amp; Telemetry
          </div>
          <h2 className="mt-1.5 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[var(--ink-primary)]">
            Quantitative Evaluation &amp; Metrics
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Left: Benchmarks Bar Chart + Stack Donut */}
          <div
            className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-5"
            style={{ boxShadow: 'var(--shadow-spread)' }}
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold text-[var(--ink-primary)]">
                  <BarChart3 className="h-4 w-4 text-[var(--accent-primary)]" />
                  Evaluation Benchmarks
                </span>
                <span className="font-mono-tech text-[10px] text-[var(--ink-muted)]">
                  Scale 0 – 100
                </span>
              </div>

              <div className="grid grid-cols-4 gap-3 items-end h-40 pt-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 pb-3">
                {MODEL_BARS.map((bar) => {
                  const isHovered = hoveredBar === bar.name;
                  return (
                    <div
                      key={bar.name}
                      onMouseEnter={() => setHoveredBar(bar.name)}
                      onMouseLeave={() => setHoveredBar(null)}
                      className="flex flex-col items-center h-full justify-end cursor-default"
                    >
                      <span className="font-mono-tech text-[11px] font-bold text-[var(--accent-primary)] mb-1.5">
                        {bar.display}
                      </span>
                      <div className="w-full max-w-[40px] h-24 flex items-end rounded-t-lg bg-[var(--bg-elevated)] overflow-hidden">
                        <div
                          style={{ height: `${bar.value}%` }}
                          className={`w-full rounded-t-lg transition-opacity ${
                            isHovered ? 'opacity-100' : 'opacity-90'
                          } bg-[var(--accent-primary)]`}
                        />
                      </div>
                      <span className="mt-2 text-center font-mono-tech text-[10px] leading-tight text-[var(--ink-secondary)]">
                        {bar.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5">
              <div className="flex items-center gap-1.5 font-mono-tech text-xs font-semibold text-[var(--ink-primary)] mb-4">
                <PieChart className="h-4 w-4 text-[var(--accent-secondary)]" />
                Project Stack Distribution
              </div>
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <svg viewBox="0 0 120 120" className="h-24 w-24 shrink-0 -rotate-90">
                  {(() => {
                    const radius = 42;
                    const circ = 2 * Math.PI * radius;
                    let offset = 0;
                    return STACK_SHARE.map((seg) => {
                      const len = (seg.pct / 100) * circ;
                      const el = (
                        <circle
                          key={seg.label}
                          cx="60"
                          cy="60"
                          r={radius}
                          fill="transparent"
                          stroke={seg.color}
                          strokeWidth="16"
                          strokeDasharray={`${len} ${circ - len}`}
                          strokeDashoffset={-offset}
                        />
                      );
                      offset += len;
                      return el;
                    });
                  })()}
                </svg>

                <div className="grid grid-cols-2 gap-x-4 gap-y-2 w-full">
                  {STACK_SHARE.map((seg) => (
                    <div key={seg.label} className="flex items-center gap-2 text-xs">
                      <span
                        className="h-2.5 w-2.5 rounded-sm shrink-0"
                        style={{ backgroundColor: seg.color }}
                      />
                      <span className="text-[var(--ink-secondary)]">{seg.label}</span>
                      <span className="ml-auto font-mono-tech font-semibold text-[var(--ink-primary)]">
                        {seg.pct}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: BiLSTM Forecast Line Chart + Key Outcomes */}
          <div
            className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 flex flex-col justify-between space-y-5"
            style={{ boxShadow: 'var(--shadow-spread)' }}
          >
            <div>
              <div className="flex items-center gap-1.5 font-mono-tech text-xs font-semibold text-[var(--accent-secondary)]">
                <TrendingUp className="h-4 w-4" />
                <span>BiLSTM Load Forecast Profile (EKPC Grid)</span>
              </div>
              <p className="mt-1.5 text-xs sm:text-sm text-[var(--ink-secondary)]">
                24-hour lookback window predicting hourly electricity demand with{' '}
                <span className="font-mono-tech font-semibold text-[var(--ink-primary)]">
                  R² = 0.9905
                </span>
                .
              </p>

              <div className="mt-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
                <div className="flex items-center justify-between text-[10px] font-mono-tech text-[var(--ink-muted)] mb-2">
                  <span>12-STEP WINDOW (MW)</span>
                  <span className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1 text-[var(--accent-primary)]">
                      <span className="h-1.5 w-3 rounded-full bg-[var(--accent-primary)]" />
                      Predicted
                    </span>
                    <span className="inline-flex items-center gap-1 text-[var(--accent-secondary)]">
                      <span className="h-1.5 w-3 rounded-full bg-[var(--accent-secondary)]" />
                      Actual
                    </span>
                  </span>
                </div>

                <svg viewBox="0 0 360 150" className="w-full h-36">
                  {[30, 65, 100, 130].map((y) => (
                    <line
                      key={y}
                      x1="10"
                      y1={y}
                      x2="350"
                      y2={y}
                      stroke="currentColor"
                      className="text-[var(--border-hairline)]"
                      strokeDasharray="3 4"
                    />
                  ))}
                  <polyline
                    fill="none"
                    stroke="var(--accent-secondary)"
                    strokeWidth="2.5"
                    strokeDasharray="5 3"
                    points={toPolyline(FORECAST_ACTUAL, 360, 150, 400, 600)}
                  />
                  <polyline
                    fill="none"
                    stroke="var(--accent-primary)"
                    strokeWidth="2.75"
                    points={toPolyline(FORECAST_PRED, 360, 150, 400, 600)}
                  />
                </svg>

                <div className="mt-3 grid grid-cols-3 gap-2 border-t border-[var(--border-hairline)] pt-3 text-center">
                  <div>
                    <div className="font-display text-sm sm:text-base font-bold text-[var(--ink-primary)]">
                      38.80 MW
                    </div>
                    <div className="font-mono-tech text-[10px] text-[var(--ink-muted)]">RMSE</div>
                  </div>
                  <div>
                    <div className="font-display text-sm sm:text-base font-bold text-[var(--ink-primary)]">
                      29.31 MW
                    </div>
                    <div className="font-mono-tech text-[10px] text-[var(--ink-muted)]">MAE</div>
                  </div>
                  <div>
                    <div className="font-display text-sm sm:text-base font-bold text-[var(--accent-mint)]">
                      98%+
                    </div>
                    <div className="font-mono-tech text-[10px] text-[var(--ink-muted)]">
                      ±10% Band
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4">
                <div className="font-display text-xl font-extrabold text-[var(--accent-primary)]">
                  265K / 7.3M
                </div>
                <div className="mt-1 text-xs font-semibold text-[var(--ink-primary)]">
                  DenseNet121 Fine-Tuning
                </div>
                <div className="mt-0.5 text-[11px] text-[var(--ink-secondary)]">
                  Two-phase transfer learning + Grad-CAM
                </div>
              </div>
              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4">
                <div className="font-display text-xl font-extrabold text-[var(--accent-secondary)]">
                  6 Agents
                </div>
                <div className="mt-1 text-xs font-semibold text-[var(--ink-primary)]">
                  AST-Sandboxed Execution
                </div>
                <div className="mt-0.5 text-[11px] text-[var(--ink-secondary)]">
                  Static safety checks on AI Pandas code
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
