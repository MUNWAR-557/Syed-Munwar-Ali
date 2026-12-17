import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, Download } from 'lucide-react';
import { portfolioConfig } from '../data/portfolio';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? 'py-2.5' : 'py-4'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Primary Navigation"
          className={`relative flex items-center justify-between rounded-2xl px-4 sm:px-6 py-3 transition-all duration-300 ${
            scrolled
              ? 'bg-[var(--bg-navbar)]/95 border border-[var(--border-subtle)] shadow-lg'
              : 'bg-[var(--bg-navbar)]/90 border border-transparent'
          }`}
        >
          {/* Brand */}
          <a
            href="#top"
            className="flex items-center group"
            aria-label="Syed Munwar Ali - Home"
          >
            <span className="flex flex-col">
              <span className="font-display text-sm sm:text-base font-semibold tracking-tight text-[var(--text-on-dark)] group-hover:text-[var(--accent-primary)] transition-colors">
                {portfolioConfig.personal.name}
              </span>
              <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--brand-sandal)]">
                Software Developer
              </span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="px-3.5 py-2 text-sm font-medium text-[var(--text-on-dark)]/85 hover:text-[var(--accent-primary)] rounded-lg transition-colors duration-200 hover:bg-white/5"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
              }
              title={
                theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
              }
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[var(--text-on-dark)] hover:text-[var(--accent-primary)] hover:border-white/30 transition-colors cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <a
              href={portfolioConfig.personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-[var(--text-on-accent)] transition-all duration-200 hover:opacity-95 hover:-translate-y-0.5 shadow-sm"
              style={{
                background:
                  'linear-gradient(135deg, var(--accent-primary), var(--accent-primary-hover))',
              }}
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
              className="md:hidden flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[var(--text-on-dark)] cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </div>

      {/* Scroll Progress Bar */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2.5px] origin-left z-50"
        style={{
          scaleX,
          background:
            'linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))',
        }}
      />

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mx-4 mt-2 rounded-2xl border border-white/15 bg-[var(--bg-navbar)]/98 backdrop-blur-xl p-4 shadow-2xl"
          >
            <ul className="flex flex-col gap-1">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-xl px-3.5 py-2.5 text-sm font-medium text-[var(--text-on-dark)] hover:text-[var(--accent-primary)] hover:bg-white/5 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="pt-2 mt-1 border-t border-white/15">
                <a
                  href={portfolioConfig.personal.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-[var(--text-on-accent)]"
                  style={{
                    background:
                      'linear-gradient(135deg, var(--accent-primary), var(--accent-primary-hover))',
                  }}
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
