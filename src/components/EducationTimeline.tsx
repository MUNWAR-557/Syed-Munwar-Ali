import { motion, useReducedMotion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { portfolioConfig } from '../data/portfolio';

export function EducationTimeline() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="education" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <span className="font-mono-tech text-xs font-medium uppercase tracking-[0.18em] text-[var(--accent-secondary)]">
            05 // Academic Background
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Education
          </h2>
        </motion.div>

        <div className="relative mt-10 pl-8 sm:pl-10 space-y-6">
          {/* Vertical Line */}
          <div
            aria-hidden="true"
            className="absolute left-3 sm:left-4 top-2 bottom-2 w-0.5 bg-gradient-to-b from-[var(--accent-primary)] via-[var(--accent-secondary)] to-transparent"
          />

          {portfolioConfig.education.map((edu, index) => (
            <motion.article
              key={edu.id}
              initial={shouldReduceMotion ? false : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              className="relative rounded-2xl surface-card p-6 transition-all duration-300 hover:border-[var(--accent-primary)]/45"
            >
              {/* Timeline Node */}
              <span
                aria-hidden="true"
                className="absolute -left-[29px] sm:-left-[33px] top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[var(--bg-main)] bg-[var(--accent-secondary)] shadow"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--bg-main)]" />
              </span>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <GraduationCap
                    className="h-5 w-5 text-[var(--accent-secondary)] shrink-0"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                    {edu.degree}
                  </h3>
                </div>

                <div className="flex items-center gap-2.5">
                  <span className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono-tech text-xs text-[var(--text-secondary)]">
                    {edu.period}
                  </span>
                  <span className="rounded-lg border border-[var(--accent-secondary)]/30 bg-[var(--accent-secondary)]/10 px-2.5 py-1 font-mono-tech text-xs font-semibold text-[var(--accent-secondary)]">
                    {edu.score}
                  </span>
                </div>
              </div>

              <p className="mt-2 text-sm font-medium text-[var(--text-primary)]">
                {edu.institution}
              </p>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                {edu.highlights}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
