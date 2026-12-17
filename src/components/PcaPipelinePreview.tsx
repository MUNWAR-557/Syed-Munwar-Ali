import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Database,
  SlidersHorizontal,
  GitBranch,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';

const inputFeatures = [
  {
    id: 'ratings',
    label: 'Ratings',
    role: 'Normalized user & restaurant score distributions',
    weight: 'PC1 + PC2',
  },
  {
    id: 'cuisine',
    label: 'Cuisine Preferences',
    role: 'Encoded multi-category culinary affinity vectors',
    weight: 'PC1',
  },
  {
    id: 'location',
    label: 'Location',
    role: 'Proximity & regional clustering features',
    weight: 'PC2',
  },
  {
    id: 'pricing',
    label: 'Pricing',
    role: 'Scaled budget tier compatibility indicators',
    weight: 'PC2 + PC3',
  },
  {
    id: 'history',
    label: 'Order History',
    role: 'Historical interaction & repeat preference signals',
    weight: 'PC1 + PC3',
  },
];

const pipelineStages = [
  {
    id: 'ingest',
    step: '01',
    title: 'Data Preprocessing',
    metric: '10,000+ Records',
    tool: 'Python • Pandas',
    detail: 'Cleaning, missing-value handling, encoding & feature scaling',
    icon: Database,
  },
  {
    id: 'pca',
    step: '02',
    title: 'PCA Reduction',
    metric: 'Dimensionality Reduced',
    tool: 'Scikit-learn PCA',
    detail: 'Projects correlated user/venue vectors onto principal axes',
    icon: SlidersHorizontal,
  },
  {
    id: 'rank',
    step: '03',
    title: 'Predictive Matching',
    metric: 'Personalized Output',
    tool: 'Web UI + ML Model',
    detail: 'Ranks relevant restaurants & food options efficiently',
    icon: Sparkles,
  },
];

export function PcaPipelinePreview() {
  const [selectedFeatureId, setSelectedFeatureId] = useState<string>('ratings');
  const [activeStageIndex, setActiveStageIndex] = useState<number>(1);
  const shouldReduceMotion = useReducedMotion();

  const activeFeature =
    inputFeatures.find((f) => f.id === selectedFeatureId) ?? inputFeatures[0];

  return (
    <div className="relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-main)] overflow-hidden shadow-inner">
      {/* Top Mock Dashboard Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <GitBranch className="h-3.5 w-3.5 text-[var(--accent-secondary)]" aria-hidden="true" />
          <span className="font-mono-tech text-[11px] font-medium text-[var(--text-primary)]">
            pca_recommendation_pipeline.py
          </span>
        </div>
        <span className="rounded-full border border-[var(--accent-secondary)]/30 bg-[var(--accent-secondary)]/10 px-2.5 py-0.5 font-mono-tech text-[10px] text-[var(--accent-secondary)]">
          Interactive Pipeline Diagram
        </span>
      </div>

      <div className="p-4 sm:p-5 space-y-5">
        {/* Interactive Feature Selector */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
              Input Feature Signals (Click to inspect mapping)
            </span>
            <span className="font-mono-tech text-[10px] text-[var(--accent-secondary)]">
              Mapped to {activeFeature.weight}
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {inputFeatures.map((feature) => {
              const active = feature.id === selectedFeatureId;
              return (
                <button
                  key={feature.id}
                  type="button"
                  onClick={() => setSelectedFeatureId(feature.id)}
                  className={`rounded-lg px-2.5 py-1.5 font-mono-tech text-[11px] transition-all cursor-pointer border ${
                    active
                      ? 'border-[var(--accent-secondary)] bg-[var(--accent-primary)]/20 text-[var(--text-primary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {feature.label}
                </button>
              );
            })}
          </div>
          <p className="mt-2 text-xs text-[var(--text-secondary)]">
            <span className="font-semibold text-[var(--text-primary)]">
              {activeFeature.label}:
            </span>{' '}
            {activeFeature.role}
          </p>
        </div>

        {/* Visual PCA Compression Schematic */}
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/75 p-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
            {pipelineStages.map((stage, idx) => {
              const Icon = stage.icon;
              const isSelected = activeStageIndex === idx;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveStageIndex(idx)}
                  className={`text-left rounded-xl p-3 border transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)]/12'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60 hover:border-[var(--border-strong)]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-[10px] text-[var(--accent-secondary)]">
                      STAGE {stage.step}
                    </span>
                    <Icon
                      className="h-3.5 w-3.5 text-[var(--accent-secondary)]"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-1 font-display text-xs font-semibold text-[var(--text-primary)]">
                    {stage.title}
                  </p>
                  <p className="mt-0.5 font-mono-tech text-[10px] text-[var(--text-secondary)]">
                    {stage.tool}
                  </p>
                  <p className="mt-1.5 inline-flex items-center gap-1 rounded bg-[var(--bg-main)] px-1.5 py-0.5 font-mono-tech text-[10px] text-[var(--text-primary)]">
                    <CheckCircle2 className="h-2.5 w-2.5 text-emerald-400" aria-hidden="true" />
                    {stage.metric}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Stage Technical Explanation + Vector Diagram */}
          <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs text-[var(--text-secondary)]">
              <span className="font-semibold text-[var(--text-primary)]">
                {pipelineStages[activeStageIndex].title}:
              </span>{' '}
              {pipelineStages[activeStageIndex].detail}
            </p>

            {/* Clean Geometric PCA Axis SVG */}
            <svg
              viewBox="0 0 130 56"
              className="w-32 h-14 shrink-0"
              aria-label="Principal Component Analysis projection schematic"
            >
              <line
                x1="12"
                y1="46"
                x2="118"
                y2="46"
                stroke="var(--border-strong)"
                strokeWidth="1"
              />
              <line
                x1="12"
                y1="46"
                x2="12"
                y2="8"
                stroke="var(--border-strong)"
                strokeWidth="1"
              />
              <motion.line
                x1="18"
                y1="42"
                x2="112"
                y2="12"
                stroke="var(--accent-primary)"
                strokeWidth="1.8"
                strokeDasharray="3 2"
                initial={shouldReduceMotion ? false : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9 }}
              />
              {[
                { cx: 30, cy: 36 },
                { cx: 46, cy: 30 },
                { cx: 64, cy: 25 },
                { cx: 82, cy: 20 },
                { cx: 98, cy: 16 },
              ].map((pt, i) => (
                <circle
                  key={i}
                  cx={pt.cx}
                  cy={pt.cy}
                  r="3"
                  fill={
                    i === activeStageIndex + 1
                      ? 'var(--accent-primary)'
                      : 'var(--accent-secondary)'
                  }
                />
              ))}
              <text
                x="96"
                y="11"
                fill="var(--text-muted)"
                fontSize="7"
                fontFamily="JetBrains Mono, monospace"
              >
                PC1
              </text>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
