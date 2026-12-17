import { motion, useReducedMotion } from 'framer-motion';

/**
 * Architectural vector motion graphic for the Hero backdrop:
 * animated signal curves, travelling light pulses, and orbital geometry.
 */
export function HeroMotionGraphic() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <svg
        viewBox="0 0 1440 820"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full opacity-55 dark:opacity-65"
      >
        <defs>
          <linearGradient id="heroSignalGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--accent-primary)" stopOpacity="0" />
            <stop offset="45%" stopColor="var(--accent-primary)" stopOpacity="0.65" />
            <stop offset="75%" stopColor="var(--brand-sandal)" stopOpacity="0.85" />
            <stop offset="100%" stopColor="var(--accent-primary)" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="heroOrbitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--accent-primary)" stopOpacity="0.4" />
            <stop offset="50%" stopColor="var(--accent-secondary)" stopOpacity="0.12" />
            <stop offset="100%" stopColor="var(--brand-sandal)" stopOpacity="0.35" />
          </linearGradient>
        </defs>

        {/* Sweeping architectural spline paths */}
        <motion.path
          d="M -60 560 C 260 440, 540 620, 880 410 C 1100 275, 1280 310, 1500 220"
          stroke="var(--border-strong)"
          strokeWidth="1"
          strokeOpacity="0.45"
          initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        />

        <motion.path
          d="M -80 280 C 240 360, 480 180, 820 310 C 1080 410, 1260 560, 1520 490"
          stroke="var(--border-subtle)"
          strokeWidth="1"
          strokeOpacity="0.6"
          initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Travelling Luminous Signal Pulses */}
        {!shouldReduceMotion && (
          <>
            <motion.path
              d="M -60 560 C 260 440, 540 620, 880 410 C 1100 275, 1280 310, 1500 220"
              stroke="url(#heroSignalGrad)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="110 1400"
              animate={{ strokeDashoffset: [1510, -1510] }}
              transition={{
                duration: 8.5,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
            <motion.path
              d="M -80 280 C 240 360, 480 180, 820 310 C 1080 410, 1260 560, 1520 490"
              stroke="url(#heroSignalGrad)"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeDasharray="85 1400"
              animate={{ strokeDashoffset: [-1485, 1485] }}
              transition={{
                duration: 10.5,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          </>
        )}

        {/* Concentric Orbital Geometry behind Portrait Area */}
        <g transform="translate(1055, 395)">
          <motion.g
            animate={shouldReduceMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
          >
            <circle
              r="245"
              stroke="url(#heroOrbitGrad)"
              strokeWidth="1"
              strokeDasharray="6 10"
            />
            <circle
              cx="245"
              cy="0"
              r="3.5"
              fill="var(--accent-primary)"
              opacity="0.7"
            />
            <circle
              cx="-245"
              cy="0"
              r="2.5"
              fill="var(--accent-secondary)"
              opacity="0.55"
            />
          </motion.g>

          <motion.g
            animate={shouldReduceMotion ? undefined : { rotate: -360 }}
            transition={{ duration: 34, repeat: Infinity, ease: 'linear' }}
          >
            <circle
              r="185"
              stroke="var(--border-subtle)"
              strokeWidth="1"
              strokeDasharray="3 8"
            />
            <circle
              cx="0"
              cy="-185"
              r="3"
              fill="var(--brand-sandal)"
              opacity="0.8"
            />
          </motion.g>
        </g>

        {/* Subtle Node Anchors along Spline */}
        {!shouldReduceMotion && (
          <>
            <motion.circle
              cx="880"
              cy="410"
              r="4"
              fill="var(--accent-primary)"
              animate={{ opacity: [0.25, 0.85, 0.25], scale: [0.9, 1.25, 0.9] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.circle
              cx="820"
              cy="310"
              r="3.5"
              fill="var(--accent-secondary)"
              animate={{ opacity: [0.2, 0.7, 0.2], scale: [0.9, 1.2, 0.9] }}
              transition={{
                duration: 4.2,
                delay: 1.2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </>
        )}
      </svg>
    </div>
  );
}
