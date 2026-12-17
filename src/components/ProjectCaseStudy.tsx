import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ExternalLink,
  Code2,
  Target,
  UserCheck,
  Wrench,
  Lightbulb,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { ProjectItem } from '../data/portfolio';

interface ProjectCaseStudyProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectCaseStudy({ project, onClose }: ProjectCaseStudyProps) {
  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.25 }}
            className="relative z-10 max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl surface-card p-6 sm:p-8 shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
              <div>
                <span className="font-mono-tech text-xs font-medium uppercase tracking-wider text-[var(--accent-secondary)]">
                  Case Study {project.number} • {project.category}
                </span>
                <h3
                  id="case-study-title"
                  className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="mt-6 space-y-6">
              {/* Problem & Objective */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent-secondary)] font-mono-tech">
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Problem Statement</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.caseStudy.problemStatement}
                  </p>
                </div>

                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent-secondary)] font-mono-tech">
                    <Target className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Project Objective</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.caseStudy.objective}
                  </p>
                </div>
              </div>

              {/* My Role */}
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)] font-mono-tech">
                  <UserCheck className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span>My Role</span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.caseStudy.role}
                </p>
              </div>

              {/* Technologies Used */}
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)] font-mono-tech mb-2.5">
                  <Code2 className="h-3.5 w-3.5 text-[var(--accent-secondary)]" aria-hidden="true" />
                  <span>Technologies Used</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 font-mono-tech text-xs text-[var(--text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Implementation Approach */}
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)] font-mono-tech mb-2.5">
                  <Wrench className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span>Implementation Approach</span>
                </div>
                <ul className="space-y-2">
                  {project.caseStudy.implementationApproach.map((step, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-secondary)]" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Challenges & Solutions */}
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)] font-mono-tech mb-2.5">
                  <Lightbulb className="h-3.5 w-3.5 text-[var(--accent-secondary)]" aria-hidden="true" />
                  <span>Challenges &amp; Solutions</span>
                </div>
                <div className="space-y-3">
                  {project.caseStudy.challengesAndSolutions.map((item, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 p-4 space-y-2"
                    >
                      <p className="text-xs font-semibold text-[var(--text-primary)]">
                        Challenge: <span className="font-normal text-[var(--text-secondary)]">{item.challenge}</span>
                      </p>
                      <p className="text-xs font-semibold text-[var(--accent-secondary)]">
                        Solution: <span className="font-normal text-[var(--text-secondary)]">{item.solution}</span>
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Outcomes & Learnings */}
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)] font-mono-tech mb-2.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  <span>Outcomes &amp; Learnings</span>
                </div>
                <ul className="space-y-2">
                  {project.caseStudy.outcomesAndLearnings.map((outcome, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="mt-8 pt-5 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
              >
                Close Case Study
              </button>

              <div className="flex flex-wrap gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-[var(--text-on-accent)] transition-all hover:brightness-110"
                    style={{
                      background:
                        'linear-gradient(135deg, var(--accent-primary), var(--accent-primary-hover))',
                    }}
                  >
                    <span>Visit Live Website</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}

                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-secondary)] transition-colors"
                  >
                    <span>View Source Code</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
