import { useState, useRef, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BrainCircuit, type LucideIcon } from 'lucide-react';
import { portfolioConfig } from '../data/portfolio';

type FloatingTechBadge = {
  label: string;
  position: string;
  delay: number;
  logoUrl?: string;
  icon?: LucideIcon;
};

const floatingTechConfig: FloatingTechBadge[] = [
  {
    label: 'Python',
    logoUrl: 'https://cdn.simpleicons.org/python/3776AB',
    position: 'top-4 -left-3 sm:-left-6',
    delay: 0,
  },
  {
    label: 'JavaScript',
    logoUrl: 'https://cdn.simpleicons.org/javascript/F7DF1E',
    position: 'top-16 -right-3 sm:-right-7',
    delay: 0.35,
  },
  {
    label: 'PHP',
    logoUrl: 'https://cdn.simpleicons.org/php/777BB4',
    position: 'bottom-28 -left-4 sm:-left-7',
    delay: 0.7,
  },
  {
    label: 'AI',
    icon: BrainCircuit,
    position: 'bottom-16 -right-2 sm:-right-5',
    delay: 1.05,
  },
  {
    label: 'MySQL',
    logoUrl: 'https://cdn.simpleicons.org/mysql/4479A1',
    position: '-bottom-3 left-8',
    delay: 1.35,
  },
];

export function ProfileImage() {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [isDarkMode, setIsDarkMode] = useState(() =>
    typeof document !== 'undefined'
      ? document.documentElement.classList.contains('dark')
      : false
  );
  const cardRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const root = document.documentElement;
    const syncTheme = () => setIsDarkMode(root.classList.contains('dark'));
    syncTheme();

    const observer = new MutationObserver(syncTheme);
    observer.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !cardRef.current) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    setTilt({
      rotateX: -y * 7,
      rotateY: x * 7,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto w-full max-w-[270px] sm:max-w-[360px] lg:max-w-[420px] select-none"
      style={{ perspective: 1000 }}
    >
      {/* Soft Navy, Sandal, and Orange Ambient Backlighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-[40px] opacity-70 blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 30% 25%, rgba(243, 140, 43, 0.24), transparent 60%), radial-gradient(circle at 75% 75%, rgba(231, 215, 186, 0.34), transparent 55%)',
        }}
      />

      {/* Interactive Tilting Portrait Frame */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                rotateX: tilt.rotateX,
                rotateY: tilt.rotateY,
                y: [0, -6, 0],
              }
        }
        transition={{
          rotateX: { type: 'spring', stiffness: 220, damping: 22 },
          rotateY: { type: 'spring', stiffness: 220, damping: 22 },
          y: {
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          },
        }}
        className="relative rounded-[28px] p-[2px] overflow-hidden shadow-2xl"
      >
        {/* Subtle Animated Gradient Border */}
        <div
          aria-hidden="true"
          className="portrait-ring-spin pointer-events-none absolute -inset-[60%] opacity-80"
          style={{
            background:
              'conic-gradient(from 0deg, rgba(27,39,74,0.85), rgba(243,140,43,0.82), rgba(231,215,186,0.72), rgba(243,140,43,0.82), rgba(27,39,74,0.85))',
          }}
        />

        {/* Inner Portrait Container with Studio Glow */}
        <div className="relative aspect-[1/1] sm:aspect-[4/4.6] w-full overflow-hidden rounded-[26px] bg-[var(--bg-secondary)] bg-tech-grid">
          {/* Inner Studio Radial Glow Behind Cutout */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 34%, rgba(231, 215, 186, 0.3), transparent 64%), radial-gradient(circle at 75% 78%, rgba(243, 140, 43, 0.18), transparent 55%)',
            }}
          />

          <img
            src={
              isDarkMode
                ? portfolioConfig.personal.profileImageDarkUrl
                : portfolioConfig.personal.profileImageUrl
            }
            alt={portfolioConfig.personal.profileImageAlt}
            className="relative z-10 h-full w-full object-contain object-bottom pt-4 px-2"
            loading="eager"
            decoding="async"
          />

          {/* Subtle Bottom Vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-[var(--bg-main)]/75 via-[var(--bg-main)]/20 to-transparent"
          />
        </div>
      </motion.div>

      {/* Floating Technology Badges */}
      {floatingTechConfig.map((badge, index) => (
        <motion.div
          key={badge.label}
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9 }}
          animate={
            shouldReduceMotion
              ? { opacity: 1 }
              : {
                  opacity: 1,
                  scale: 1,
                  y: [0, index % 2 === 0 ? -5 : 5, 0],
                }
          }
          transition={{
            opacity: { duration: 0.45, delay: 0.45 + badge.delay * 0.2 },
            scale: { duration: 0.45, delay: 0.45 + badge.delay * 0.2 },
            y: {
              duration: 4.5 + index * 0.4,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: badge.delay,
            },
          }}
          className={`hidden sm:flex items-center gap-2 absolute ${badge.position} z-30 rounded-full surface-glass px-3 py-1.5 shadow-lg`}
        >
          {badge.logoUrl ? (
            <img
              src={badge.logoUrl}
              alt=""
              aria-hidden="true"
              className="h-4 w-4"
              loading="lazy"
              decoding="async"
            />
          ) : badge.icon ? (
            <badge.icon
              className="h-4 w-4 text-[var(--accent-secondary)]"
              aria-hidden="true"
            />
          ) : null}
          <span className="font-mono-tech text-[11px] font-medium text-[var(--text-primary)]">
            {badge.label}
          </span>
        </motion.div>
      ))}
    </div>
  );
}
