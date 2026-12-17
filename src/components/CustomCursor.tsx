import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Subtle non-intrusive spotlight ring visible only on fine-pointer desktop devices.
 * Never intercepts pointer events or obscures native cursor precision.
 */
export function CustomCursor() {
  const shouldReduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const finePointer = window.matchMedia('(pointer: fine)');
    if (!finePointer.matches) return;

    setEnabled(true);

    const onMouseMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('a, button, input, textarea, [role="button"]');
      setIsHoveringInteractive(Boolean(interactive));
    };

    const onMouseLeave = () => {
      setPos({ x: -100, y: -100 });
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [shouldReduceMotion]);

  if (!enabled || shouldReduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-50 hidden md:block rounded-full border transition-colors duration-200"
      animate={{
        x: pos.x - (isHoveringInteractive ? 18 : 12),
        y: pos.y - (isHoveringInteractive ? 18 : 12),
        width: isHoveringInteractive ? 36 : 24,
        height: isHoveringInteractive ? 36 : 24,
        opacity: pos.x < 0 ? 0 : 0.75,
      }}
      transition={{
        type: 'spring',
        stiffness: 480,
        damping: 32,
        mass: 0.25,
      }}
      style={{
        borderColor: isHoveringInteractive
          ? 'var(--accent-primary)'
          : 'var(--accent-secondary)',
        backgroundColor: isHoveringInteractive
          ? 'rgba(243, 140, 43, 0.08)'
          : 'transparent',
      }}
    />
  );
}
