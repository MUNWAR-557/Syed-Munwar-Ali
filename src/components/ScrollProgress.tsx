import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';

/**
 * Spring-smoothed top scroll progress indicator.
 */
export function ScrollProgress() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  if (shouldReduceMotion) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed top-0 left-0 right-0 z-50 h-[2.5px] origin-left bg-gradient-to-r from-[var(--brand-navy)] via-[var(--accent-primary)] to-[var(--brand-sandal)] shadow-[0_0_12px_rgba(243,140,43,0.55)]"
    />
  );
}
