import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { portfolioConfig } from '../data/portfolio';

function AnimatedCounter({
  target,
  suffix,
  start,
}: {
  target: number;
  suffix: string;
  start: boolean;
}) {
  const shouldReduceMotion = useReducedMotion();
  const [count, setCount] = useState(shouldReduceMotion ? target : 0);

  useEffect(() => {
    if (shouldReduceMotion) {
      setCount(target);
      return;
    }
    if (!start) return;

    let frameId = 0;
    const duration = 1250;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(target * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [start, target, shouldReduceMotion]);

  return (
    <span className="tabular-nums">
      {count.toLocaleString('en-US')}
      {suffix}
    </span>
  );
}

export function ImpactStats() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="impact"
      ref={sectionRef}
      aria-label="Verified Resume Highlights"
      className="relative py-12 sm:py-14 border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)]/65"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {portfolioConfig.impactStats.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="group relative rounded-2xl surface-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent-primary)]/45"
            >
              <div
                aria-hidden="true"
                className="absolute inset-x-6 top-0 h-[2px] rounded-full opacity-60 transition-opacity group-hover:opacity-100"
                style={{
                  background:
                    'linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))',
                }}
              />
              <p className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
                <AnimatedCounter
                  target={stat.value}
                  suffix={stat.suffix}
                  start={isInView}
                />
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[var(--accent-secondary)]">
                {stat.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                {stat.context}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
