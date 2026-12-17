import { useMemo, useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import {
  Code2,
  Blocks,
  BrainCircuit,
  Wrench,
  Bot,
  Cloud,
  BookOpen,
  Layers,
} from 'lucide-react';
import { portfolioConfig } from '../data/portfolio';

const categoryIcons: Record<string, typeof Code2> = {
  languages: Code2,
  frameworks: Blocks,
  'ai-ml': BrainCircuit,
  tools: Wrench,
  'ai-tools': Bot,
  cloud: Cloud,
  concepts: BookOpen,
};

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [hoveredSkill, setHoveredSkill] = useState<{
    name: string;
    tag: string;
    categoryLabel: string;
  } | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Scroll-driven expansion of the top light bar and spotlight beam width
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 88%', 'center 42%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 22,
    restDelta: 0.001,
  });

  const barWidth = useTransform(smoothProgress, [0, 1], ['16%', '100%']);
  const beamOpacity = useTransform(smoothProgress, [0, 0.25, 1], [0.25, 0.75, 1]);

  const visibleSkills = useMemo(() => {
    const categories =
      selectedCategory === 'all'
        ? portfolioConfig.skillCategories
        : portfolioConfig.skillCategories.filter(
            (cat) => cat.id === selectedCategory
          );

    return categories.flatMap((cat) =>
      cat.items.map((item) => ({
        ...item,
        categoryId: cat.id,
        categoryLabel: cat.label,
      }))
    );
  }, [selectedCategory]);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-20 sm:py-28 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="font-mono-tech text-xs font-medium uppercase tracking-[0.18em] text-[var(--accent-secondary)]">
            03 // Technical Stack
          </span>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight text-[var(--text-primary)]">
            Skills
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)]">
            My arsenal of execution across software engineering, full-stack
            development, and AI technologies.
          </p>
        </motion.div>

        {/* Centered Interactive Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter technical skills by category"
          className="mt-8 flex flex-wrap items-center justify-center gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`relative rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              selectedCategory === 'all'
                ? 'text-[var(--text-on-accent)]'
                : 'border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {selectedCategory === 'all' && (
              <motion.span
                layoutId="skill-filter-pill"
                transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                className="absolute inset-0 rounded-xl"
                style={{
                  background:
                    'linear-gradient(135deg, var(--accent-primary), var(--accent-primary-hover))',
                }}
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-1.5">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>All Domains</span>
            </span>
          </button>

          {portfolioConfig.skillCategories.map((cat) => {
            const Icon = categoryIcons[cat.id] ?? Code2;
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat.id)}
                className={`relative rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'text-[var(--text-on-accent)]'
                    : 'border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skill-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-xl"
                    style={{
                      background:
                        'linear-gradient(135deg, var(--accent-primary), var(--accent-primary-hover))',
                    }}
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{cat.label}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Scroll-Driven Spotlight Stage + Illuminated Skills Cloud */}
        <div className="relative mt-12 mx-auto max-w-4xl">
          {/* Expanding Top Light Bar & Downward Spotlight Cone */}
          <div
            aria-hidden="true"
            className="pointer-events-none relative mx-auto flex flex-col items-center max-w-2xl"
          >
            {/* Glowing Horizontal Light Bar */}
            <motion.div
              style={{
                width: shouldReduceMotion ? '100%' : barWidth,
                opacity: shouldReduceMotion ? 1 : beamOpacity,
                background:
                  'linear-gradient(90deg, rgba(243,140,43,0.35), var(--accent-primary) 25%, var(--brand-sandal) 50%, var(--accent-primary) 75%, rgba(243,140,43,0.35))',
                boxShadow:
                  '0 0 22px 2px rgba(243, 140, 43, 0.45), 0 0 42px 4px rgba(231, 215, 186, 0.28)',
              }}
              className="h-[3px] rounded-full"
            />

            {/* Trapezoidal Downward Spotlight Beam */}
            <motion.div
              style={{
                width: shouldReduceMotion ? '100%' : barWidth,
                opacity: shouldReduceMotion ? 1 : beamOpacity,
              }}
              className="relative h-64 sm:h-72 -mb-64 sm:-mb-72 flex justify-center"
            >
              <div
                className="h-full w-[135%] shrink-0 blur-xl"
                style={{
                  clipPath: 'polygon(14% 0%, 86% 0%, 100% 100%, 0% 100%)',
                  background:
                    'linear-gradient(180deg, rgba(243, 140, 43, 0.3) 0%, rgba(231, 215, 186, 0.2) 42%, rgba(243, 140, 43, 0.04) 75%, transparent 100%)',
                }}
              />
            </motion.div>
          </div>

          {/* Illuminated Skill Pills Pyramid / Cloud */}
          <motion.div
            layout
            className="relative z-10 pt-10 sm:pt-12 pb-4 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 max-w-4xl mx-auto"
          >
            <AnimatePresence mode="popLayout">
              {visibleSkills.map((skill, idx) => (
                <motion.div
                  key={skill.name}
                  layout
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, y: 10, scale: 0.95 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    shouldReduceMotion
                      ? undefined
                      : { opacity: 0, scale: 0.92 }
                  }
                  transition={{
                    duration: 0.25,
                    delay: shouldReduceMotion ? 0 : Math.min(idx * 0.015, 0.2),
                  }}
                  whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.03 }}
                  onMouseEnter={() => setHoveredSkill(skill)}
                  onMouseLeave={() => setHoveredSkill(null)}
                  onFocus={() => setHoveredSkill(skill)}
                  onBlur={() => setHoveredSkill(null)}
                  tabIndex={0}
                  className="group relative rounded-full border border-[var(--border-strong)]/60 bg-[var(--bg-card)]/65 backdrop-blur-md px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-medium text-[var(--text-primary)] shadow-sm transition-all duration-200 hover:border-[var(--accent-primary)]/70 hover:bg-[var(--accent-primary)]/15 hover:shadow-[0_0_20px_-4px_rgba(243,140,43,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] cursor-default"
                >
                  {skill.name}
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Subtle Skill Context Caption */}
          <div className="mt-6 min-h-[24px] text-center">
            <AnimatePresence mode="wait">
              {hoveredSkill ? (
                <motion.p
                  key={hoveredSkill.name}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.15 }}
                  className="font-mono-tech text-xs text-[var(--accent-secondary)]"
                >
                  {hoveredSkill.name}{' '}
                  <span className="text-[var(--text-muted)]">•</span>{' '}
                  <span className="text-[var(--text-secondary)]">
                    {hoveredSkill.categoryLabel} — {hoveredSkill.tag}
                  </span>
                </motion.p>
              ) : (
                <motion.p
                  key="default-hint"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="font-mono-tech text-[11px] text-[var(--text-muted)]"
                >
                  {visibleSkills.length} technologies &amp; core concepts • Hover
                  or filter by domain
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
