import { useState } from 'react';
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Info,
} from 'lucide-react';
import { portfolioConfig } from '../data/portfolio';
import { ProfileImage } from './ProfileImage';
import { MagneticWrapper } from './MagneticWrapper';
import { HeroMotionGraphic } from './HeroMotionGraphic';

const subtleParticles = [
  { id: 1, top: '16%', left: '8%', size: 4, duration: 7 },
  { id: 2, top: '28%', left: '44%', size: 3, duration: 9 },
  { id: 3, top: '65%', left: '14%', size: 3.5, duration: 8 },
  { id: 4, top: '76%', left: '52%', size: 4, duration: 10 },
  { id: 5, top: '22%', left: '84%', size: 3, duration: 7.5 },
  { id: 6, top: '68%', left: '88%', size: 3.5, duration: 8.5 },
];

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  const handleUnconfiguredSocial = (platform: string) => {
    setSocialNotice(
      `${platform} URL is ready to configure in src/data/portfolio.ts`
    );
    window.setTimeout(() => {
      setSocialNotice(null);
    }, 3800);
  };

  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center pt-22 pb-14 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20 overflow-hidden bg-tech-grid"
    >
      {/* Restrained Gradient Ambient Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute -top-32 -left-24 h-[460px] w-[460px] rounded-full opacity-35 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(243, 140, 43, 0.18), transparent 70%)',
          }}
        />
        <div
          className="absolute top-1/3 right-0 h-[420px] w-[420px] rounded-full opacity-25 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(231, 215, 186, 0.28), transparent 70%)',
          }}
        />

        {!shouldReduceMotion &&
          subtleParticles.map((p) => (
            <motion.span
              key={p.id}
              className="absolute rounded-full bg-[var(--accent-secondary)]/35"
              style={{
                top: p.top,
                left: p.left,
                width: p.size,
                height: p.size,
              }}
              animate={{
                y: [0, -14, 0],
                opacity: [0.2, 0.65, 0.2],
              }}
              transition={{
                duration: p.duration,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
      </div>

      <HeroMotionGraphic />

      <div className="relative mx-auto max-w-6xl w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 items-center">
          {/* LEFT COLUMN: Identity, Positioning & CTAs */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            {/* Line-by-line Heading Reveal */}
            <div className="space-y-2">
              <div className="overflow-hidden">
                <motion.p
                  initial={shouldReduceMotion ? false : { y: '100%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="font-mono-tech text-sm sm:text-base font-medium text-[var(--accent-secondary)]"
                >
                  {portfolioConfig.personal.greeting}
                </motion.p>
              </div>

              <div className="overflow-hidden">
                <motion.h1
                  initial={shouldReduceMotion ? false : { y: '100%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.08]"
                >
                  {portfolioConfig.personal.name}
                </motion.h1>
              </div>

              <div className="overflow-hidden pt-1">
                <motion.p
                  initial={shouldReduceMotion ? false : { y: '100%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.16,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="font-display text-xl sm:text-2xl lg:text-[28px] font-semibold tracking-tight text-[var(--accent-primary)]"
                >
                  {portfolioConfig.personal.heroTitle}
                </motion.p>
              </div>
            </div>

            {/* Short Introduction */}
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.26 }}
              className="mt-5 max-w-2xl text-base sm:text-[17px] leading-relaxed text-[var(--text-secondary)]"
            >
              {portfolioConfig.personal.shortIntro}
            </motion.p>

            {/* Target Entry-Level Roles */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="mt-5 flex flex-wrap items-center gap-2"
            >
              <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)] mr-1">
                Entry-Level Focus:
              </span>
              {portfolioConfig.personal.careerObjectives.map((role) => (
                <span
                  key={role}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/85 px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)]"
                >
                  {role}
                </span>
              ))}
            </motion.div>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.38 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <MagneticWrapper>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-semibold text-[var(--text-on-accent)] shadow-lg transition-all duration-200 hover:brightness-110"
                  style={{
                    background:
                      'linear-gradient(135deg, var(--accent-primary), var(--accent-primary-hover))',
                    boxShadow: 'var(--shadow-glow)',
                  }}
                >
                  <span>Explore My Work</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </MagneticWrapper>

              <MagneticWrapper>
                <a
                  href={portfolioConfig.personal.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-6 py-3.5 text-sm font-semibold text-[var(--text-primary)] transition-all duration-200 hover:border-[var(--accent-secondary)]/60 hover:bg-[var(--bg-card-elevated)]"
                >
                  <Download className="h-4 w-4 text-[var(--accent-secondary)]" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </MagneticWrapper>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <span className="font-mono-tech text-xs text-[var(--text-muted)] mr-1">
                Connect:
              </span>

              {portfolioConfig.links.githubUrl ? (
                <a
                  href={portfolioConfig.links.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/80 px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => handleUnconfiguredSocial('GitHub')}
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/80 px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                </button>
              )}

              {portfolioConfig.links.linkedinUrl ? (
                <a
                  href={portfolioConfig.links.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/80 px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => handleUnconfiguredSocial('LinkedIn')}
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/80 px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </button>
              )}

              <a
                href={`mailto:${portfolioConfig.personal.email}`}
                aria-label="Email Syed Munwar Ali"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/80 px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-secondary)]/50 transition-colors"
              >
                <Mail className="h-4 w-4 text-[var(--accent-secondary)]" aria-hidden="true" />
                <span>Email</span>
              </a>
            </motion.div>

            <AnimatePresence>
              {socialNotice && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  role="status"
                  className="mt-3 inline-flex items-center gap-2 rounded-xl border border-[var(--accent-secondary)]/30 bg-[var(--bg-card)] px-3 py-1.5 text-xs text-[var(--text-secondary)]"
                >
                  <Info className="h-3.5 w-3.5 text-[var(--accent-secondary)]" aria-hidden="true" />
                  <span>{socialNotice}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* RIGHT COLUMN: Portrait + Floating Info & Tech Stack */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 order-1 lg:order-2 pb-2 sm:pb-6 lg:pb-0"
          >
            <ProfileImage />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
