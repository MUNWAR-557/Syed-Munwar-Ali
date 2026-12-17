import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ExternalLink,
  FileText,
  Lock,
  CheckCircle2,
  Github,
  ArrowUpRight,
} from 'lucide-react';
import { portfolioConfig, ProjectItem } from '../data/portfolio';
import { PcaPipelinePreview } from './PcaPipelinePreview';
import { ProjectCaseStudy } from './ProjectCaseStudy';

export function ProjectShowcase() {
  const [activeCaseStudy, setActiveCaseStudy] = useState<ProjectItem | null>(
    null
  );
  const shouldReduceMotion = useReducedMotion();

  const finsery = portfolioConfig.projects[0];
  const pcaProject = portfolioConfig.projects[1];

  return (
    <section id="projects" className="relative py-20 sm:py-24 bg-[var(--bg-secondary)]/40">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div className="max-w-2xl">
            <span className="font-mono-tech text-xs font-medium uppercase tracking-[0.18em] text-[var(--accent-secondary)]">
              02 // Featured Projects
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              Production Web &amp; Machine Learning Builds
            </h2>
          </div>
          <p className="max-w-md text-sm text-[var(--text-secondary)]">
            Real-world projects focused on usability, search performance, data
            engineering, and practical problem solving.
          </p>
        </motion.div>

        <div className="mt-12 space-y-10">
          {/* PROJECT 01: FINSERY — Largest Featured Project */}
          <motion.article
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55 }}
            className="group relative rounded-3xl surface-card p-6 sm:p-8 lg:p-10 transition-all duration-300 hover:border-[var(--accent-primary)]/45"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Browser Mockup with Genuine Screenshot */}
              <div className="lg:col-span-7">
                <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-main)] overflow-hidden shadow-2xl">
                  {/* Browser Chrome */}
                  <div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2.5">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                    </div>

                    <a
                      href={finsery.liveUrl ?? '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-main)] px-3 py-1 font-mono-tech text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                    >
                      <Lock className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                      <span>finsery.com</span>
                    </a>

                    <a
                      href={finsery.liveUrl ?? '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Open Finsery live site in new tab"
                      className="text-[var(--text-secondary)] hover:text-[var(--accent-secondary)] transition-colors"
                    >
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>

                  {/* Real Live Screenshot */}
                  <div className="relative w-full overflow-hidden bg-[var(--bg-secondary)]">
                    {finsery.screenshotPath && (
                      <img
                        src={finsery.screenshotPath}
                        alt={finsery.screenshotAlt}
                        loading="lazy"
                        decoding="async"
                        className="block w-full h-auto transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    )}
                  </div>
                </div>

                {/* Verified Impact Strip */}
                {finsery.verifiedResults && (
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    {finsery.verifiedResults.map((result) => (
                      <span
                        key={result}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--accent-secondary)]/25 bg-[var(--accent-secondary)]/8 px-3 py-1.5 font-mono-tech text-xs text-[var(--accent-secondary)]"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{result}</span>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Project Details */}
              <div className="lg:col-span-5 space-y-5">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="rounded-md bg-[var(--accent-primary)]/15 px-2.5 py-0.5 font-mono-tech text-[11px] font-semibold text-[var(--accent-secondary)]">
                      PROJECT {finsery.number}
                    </span>
                    <span className="font-mono-tech text-[11px] text-[var(--text-secondary)]">
                      {finsery.category}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl sm:text-[26px] font-bold leading-snug text-[var(--text-primary)]">
                    {finsery.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {finsery.summary}
                  </p>
                </div>

                {/* Contributions */}
                <div>
                  <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-2">
                    Key Contributions
                  </p>
                  <ul className="space-y-1.5">
                    {finsery.contributions.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-xs sm:text-[13px] leading-relaxed text-[var(--text-secondary)]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1.5">
                  {finsery.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="pt-2 flex flex-wrap gap-3">
                  {finsery.liveUrl && (
                    <a
                      href={finsery.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold text-[var(--text-on-accent)] transition-all hover:brightness-110 shadow-md"
                      style={{
                        background:
                          'linear-gradient(135deg, var(--accent-primary), var(--accent-primary-hover))',
                      }}
                    >
                      <span>Visit Live Website</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => setActiveCaseStudy(finsery)}
                    className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-5 py-2.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-secondary)]/60 transition-colors cursor-pointer"
                  >
                    <FileText className="h-3.5 w-3.5 text-[var(--accent-secondary)]" aria-hidden="true" />
                    <span>View Case Study</span>
                  </button>

                  {finsery.repoUrl && (
                    <a
                      href={finsery.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-main)] px-4 py-2.5 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>View Source Code</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.article>

          {/* PROJECT 02: FOOD RECOMMENDATION SYSTEM USING PCA */}
          <motion.article
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55 }}
            className="group relative rounded-3xl surface-card p-6 sm:p-8 lg:p-10 transition-all duration-300 hover:border-[var(--accent-primary)]/45"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Project Info */}
              <div className="lg:col-span-5 space-y-5 order-2 lg:order-1">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="rounded-md bg-[var(--accent-secondary)]/15 px-2.5 py-0.5 font-mono-tech text-[11px] font-semibold text-[var(--accent-secondary)]">
                      PROJECT {pcaProject.number}
                    </span>
                    <span className="font-mono-tech text-[11px] text-[var(--text-secondary)]">
                      {pcaProject.category}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl sm:text-[26px] font-bold leading-snug text-[var(--text-primary)]">
                    {pcaProject.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {pcaProject.summary}
                  </p>
                </div>

                {/* Contributions */}
                <div>
                  <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-2">
                    Engineering Scope
                  </p>
                  <ul className="space-y-1.5">
                    {pcaProject.contributions.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-xs sm:text-[13px] leading-relaxed text-[var(--text-secondary)]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-secondary)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1.5">
                  {pcaProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveCaseStudy(pcaProject)}
                    className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold text-[var(--text-on-accent)] transition-all hover:brightness-110 shadow-md cursor-pointer"
                    style={{
                      background:
                        'linear-gradient(135deg, var(--accent-primary), var(--accent-primary-hover))',
                    }}
                  >
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>View Project</span>
                  </button>

                  {pcaProject.repoUrl && (
                    <a
                      href={pcaProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-secondary)] transition-colors"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>GitHub Repository</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Interactive ML Pipeline & PCA Visualization */}
              <div className="lg:col-span-7 order-1 lg:order-2">
                <PcaPipelinePreview />
              </div>
            </div>
          </motion.article>
        </div>
      </div>

      {/* Case Study Modal */}
      <ProjectCaseStudy
        project={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
      />
    </section>
  );
}
