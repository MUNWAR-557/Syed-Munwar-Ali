import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquareCode, X, ArrowRight, Sparkles } from 'lucide-react';
import { portfolioConfig } from '../data/portfolio';

export function DeveloperAssistant() {
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string>('who');

  const activeQA =
    portfolioConfig.assistantQAs.find((item) => item.id === selectedId) ??
    portfolioConfig.assistantQAs[0];

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.aside
            aria-label="Ask About Me Portfolio Reference Panel"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="w-[calc(100vw-2.5rem)] sm:w-[370px] rounded-3xl surface-card shadow-2xl overflow-hidden border border-[var(--border-strong)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--accent-primary)]/20 text-[var(--accent-secondary)]">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
                    Ask About Ali
                  </p>
                  <p className="font-mono-tech text-[10px] text-[var(--text-secondary)]">
                    Portfolio Quick-Ask • Offline Reference
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close Ask About Me panel"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Predefined Questions */}
            <div className="p-4 space-y-4">
              <div className="space-y-1.5">
                <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  Select a Question
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {portfolioConfig.assistantQAs.map((qa) => {
                    const active = qa.id === selectedId;
                    return (
                      <button
                        key={qa.id}
                        type="button"
                        onClick={() => setSelectedId(qa.id)}
                        className={`rounded-xl px-3 py-1.5 text-left text-xs font-medium transition-colors cursor-pointer border ${
                          active
                            ? 'border-[var(--accent-secondary)] bg-[var(--accent-primary)]/20 text-[var(--text-primary)]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {qa.question}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Grounded Answer */}
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-main)] p-4 space-y-3">
                <p className="font-display text-xs font-semibold text-[var(--accent-secondary)]">
                  {activeQA.question}
                </p>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  {activeQA.answer}
                </p>

                {activeQA.actionTarget && activeQA.actionLabel && (
                  <a
                    href={activeQA.actionTarget}
                    onClick={() => setOpen(false)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-secondary)] hover:underline"
                  >
                    <span>{activeQA.actionLabel}</span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Ask About Me — Open interactive portfolio guide"
        className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full px-3.5 py-2.5 sm:px-4 sm:py-3 text-[11px] sm:text-xs font-semibold text-[var(--text-on-accent)] shadow-xl transition-transform hover:scale-[1.03] cursor-pointer"
        style={{
          background:
            'linear-gradient(135deg, var(--accent-primary), var(--accent-primary-hover))',
          boxShadow: 'var(--shadow-glow)',
        }}
      >
        <MessageSquareCode className="h-4 w-4" aria-hidden="true" />
        <span>Ask About Me</span>
      </button>
    </div>
  );
}
