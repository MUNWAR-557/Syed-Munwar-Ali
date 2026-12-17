import { motion, useReducedMotion } from 'framer-motion';
import { Code2, Layers, Sparkles, Compass } from 'lucide-react';
import { portfolioConfig } from '../data/portfolio';

const pillarIcons = {
  swe: Code2,
  fullstack: Layers,
  ai: Sparkles,
};

export function AboutSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <span className="font-mono-tech text-xs font-medium uppercase tracking-[0.18em] text-[var(--accent-secondary)]">
            01 // Profile &amp; Engineering Foundation
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            {portfolioConfig.about.heading}
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Narrative + 3 Info Cards */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="space-y-4 text-base sm:text-[17px] leading-relaxed text-[var(--text-secondary)]"
            >
              {portfolioConfig.about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </motion.div>

            {/* Three Focus Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {portfolioConfig.about.pillars.map((pillar, idx) => {
                const Icon =
                  pillarIcons[pillar.id as keyof typeof pillarIcons] ?? Code2;
                return (
                  <motion.div
                    key={pillar.id}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.45, delay: 0.1 + idx * 0.08 }}
                    className="rounded-2xl surface-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent-primary)]/45"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-primary)]/15 text-[var(--accent-secondary)]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-display text-base font-semibold text-[var(--text-primary)]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {pillar.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Subtle Animated Engineering Progression Visual */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-5 rounded-3xl surface-card p-6 sm:p-7"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-secondary)]/15 text-[var(--accent-secondary)]">
                  <Compass className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                    Engineering Progression
                  </h3>
                  <p className="font-mono-tech text-[11px] text-[var(--text-secondary)]">
                    Academic Foundation to Applied Builds
                  </p>
                </div>
              </div>
            </div>

            <div className="relative mt-6 pl-6 space-y-6">
              {/* Vertical Timeline Rail */}
              <div
                aria-hidden="true"
                className="absolute left-[7px] top-1.5 bottom-2 w-px bg-gradient-to-b from-[var(--accent-primary)] via-[var(--accent-secondary)] to-transparent"
              />

              {portfolioConfig.about.journeySteps.map((step, index) => (
                <motion.div
                  key={step.period}
                  initial={shouldReduceMotion ? false : { opacity: 0, x: 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.4, delay: 0.12 + index * 0.1 }}
                  className="relative"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[22px] top-1.5 h-3 w-3 rounded-full border-2 border-[var(--bg-card)] bg-[var(--accent-secondary)] shadow-sm"
                  />
                  <span className="font-mono-tech text-[11px] font-medium uppercase tracking-wider text-[var(--accent-secondary)]">
                    {step.period}
                  </span>
                  <h4 className="mt-0.5 font-display text-sm font-semibold text-[var(--text-primary)]">
                    {step.title}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {step.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
