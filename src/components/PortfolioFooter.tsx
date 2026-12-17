import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Globe,
  FileText,
  ArrowUpRight,
} from 'lucide-react';
import { portfolioConfig } from '../data/portfolio';

const quickLinks = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Education', href: '#education' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

export function PortfolioFooter() {
  const currentYear = new Date().getFullYear();
  const finseryUrl =
    portfolioConfig.projects.find((p) => p.id === 'finsery')?.liveUrl ?? null;

  return (
    <footer className="relative border-t border-white/10 bg-[var(--bg-footer)] text-[var(--text-on-dark)]">
      {/* Subtle top ambient radial highlight for depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-40 opacity-70"
        style={{
          background:
            'radial-gradient(ellipse 75% 100% at 50% 0%, rgba(231, 215, 186, 0.06) 0%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16 pb-20 sm:pb-14">
        {/* 4-Column Responsive Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.25fr_auto] gap-10 lg:gap-10 items-start">
          {/* Column 1: Personal Brand */}
          <div className="space-y-4">
            <div>
              <h2 className="font-display text-xl font-bold tracking-tight text-[var(--text-on-dark)]">
                {portfolioConfig.personal.name}
              </h2>
              <p className="mt-1 font-mono-tech text-xs font-medium text-[var(--brand-sandal)]">
                Full Stack Developer &amp; AI Enthusiast
              </p>
            </div>

            <p className="text-sm leading-relaxed text-[var(--text-on-dark)]/75 max-w-xs">
              Building thoughtful digital experiences and practical technology
              solutions through software development, AI, and continuous
              learning.
            </p>

            <p className="inline-flex items-center gap-2 text-xs font-medium text-[var(--brand-sandal)]/85">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]"
              />
              Thanks for exploring my work.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-sandal)]">
              Quick Links
            </h3>
            <nav aria-label="Footer Quick Links">
              <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="group inline-flex items-center gap-1.5 text-sm text-[var(--text-on-dark)]/75 hover:text-[var(--text-on-dark)] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] rounded"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1 w-1 shrink-0 rounded-full bg-[var(--accent-primary)] opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0"
                      />
                      <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                        {link.label}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Column 3: Get In Touch */}
          <div className="space-y-4">
            <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-sandal)]">
              Get in Touch
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${portfolioConfig.personal.email}`}
                  className="group flex items-center gap-3 text-[var(--text-on-dark)]/80 hover:text-[var(--text-on-dark)] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] rounded-lg"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[var(--brand-sandal)] transition-colors duration-200 group-hover:border-[var(--accent-primary)]/45 group-hover:bg-[var(--accent-primary)]/10 group-hover:text-[var(--accent-primary)]">
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="whitespace-nowrap">
                    {portfolioConfig.personal.email}
                  </span>
                </a>
              </li>

              {portfolioConfig.personal.phone && (
                <li>
                  <a
                    href={`tel:${portfolioConfig.personal.phone.replace(/\s+/g, '')}`}
                    className="group flex items-center gap-3 text-[var(--text-on-dark)]/80 hover:text-[var(--text-on-dark)] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] rounded-lg"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[var(--brand-sandal)] transition-colors duration-200 group-hover:border-[var(--accent-primary)]/45 group-hover:bg-[var(--accent-primary)]/10 group-hover:text-[var(--accent-primary)]">
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="whitespace-nowrap">
                      {portfolioConfig.personal.phone}
                    </span>
                  </a>
                </li>
              )}

              <li className="flex items-center gap-3 text-[var(--text-on-dark)]/80">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[var(--brand-sandal)]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span>{portfolioConfig.personal.location}</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Connect */}
          <div className="space-y-4">
            <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-sandal)]">
              Connect
            </h3>
            <div className="flex items-center gap-2.5">
              {portfolioConfig.links.githubUrl && (
                <a
                  href={portfolioConfig.links.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Syed Munwar Ali on GitHub (opens in new tab)"
                  title="GitHub"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[var(--text-on-dark)]/80 hover:border-[var(--accent-primary)]/50 hover:bg-[var(--accent-primary)]/12 hover:text-[var(--accent-primary)] hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                >
                  <Github className="h-[17px] w-[17px]" aria-hidden="true" />
                </a>
              )}

              {portfolioConfig.links.linkedinUrl && (
                <a
                  href={portfolioConfig.links.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Syed Munwar Ali on LinkedIn (opens in new tab)"
                  title="LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[var(--text-on-dark)]/80 hover:border-[var(--accent-primary)]/50 hover:bg-[var(--accent-primary)]/12 hover:text-[var(--accent-primary)] hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                >
                  <Linkedin className="h-[17px] w-[17px]" aria-hidden="true" />
                </a>
              )}

              {finseryUrl && (
                <a
                  href={finseryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Finsery live web platform (opens in new tab)"
                  title="Finsery Live Site"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[var(--text-on-dark)]/80 hover:border-[var(--accent-primary)]/50 hover:bg-[var(--accent-primary)]/12 hover:text-[var(--accent-primary)] hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                >
                  <Globe className="h-[17px] w-[17px]" aria-hidden="true" />
                </a>
              )}

              <a
                href={portfolioConfig.personal.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download Syed Munwar Ali Resume (opens in new tab)"
                title="Download Resume"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[var(--text-on-dark)]/80 hover:border-[var(--accent-primary)]/50 hover:bg-[var(--accent-primary)]/12 hover:text-[var(--accent-primary)] hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
              >
                <FileText className="h-[17px] w-[17px]" aria-hidden="true" />
              </a>
            </div>

            <a
              href={portfolioConfig.personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-[var(--brand-sandal)] hover:border-[var(--accent-primary)]/50 hover:bg-[var(--accent-primary)]/12 hover:text-[var(--text-on-dark)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
            >
              <span>View Resume</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* Minimal Footer Bottom Bar */}
        <div className="relative mt-12 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[var(--text-on-dark)]/65">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
          />
          <p className="font-mono-tech">
            &copy; {currentYear} {portfolioConfig.personal.name}. All rights
            reserved.
          </p>
          <p className="font-mono-tech">
            Designed &amp; built with intention.
          </p>
        </div>
      </div>
    </footer>
  );
}
