import { useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Search,
  X,
  Calendar,
  Clock,
  ExternalLink,
  Maximize2,
  FileImage,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import {
  CERTIFICATE_CATEGORIES,
  CertificateCategory,
  CertificateItem,
  certificatesSectionContent,
  certificatesSortedNewestFirst,
} from '../data/certificates';
import { CertificateModal } from './CertificateModal';
import { MagneticWrapper } from './MagneticWrapper';

function CertificateCardThumbnail({ cert }: { cert: CertificateItem }) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-center bg-tech-grid px-4 text-center">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--accent-secondary)]">
          <FileImage className="h-5 w-5" aria-hidden="true" />
        </div>
        <p className="mt-2 font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
          PDF Page {cert.pdfPage}
        </p>
        <p className="mt-0.5 font-mono-tech text-[10px] text-[var(--text-muted)] truncate max-w-full">
          {cert.imagePath}
        </p>
      </div>
    );
  }

  return (
    <img
      src={cert.imagePath}
      alt={`${cert.title} certificate from ${cert.issuer}`}
      loading="lazy"
      decoding="async"
      onError={() => setHasError(true)}
      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
    />
  );
}

const INITIAL_VISIBLE_COUNT = 6; // 2 rows on 3-column desktop grid
const LOAD_MORE_STEP = 6;

export function CertificatesSection() {
  const [selectedCategory, setSelectedCategory] = useState<
    'All Certificates' | CertificateCategory
  >('All Certificates');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);
  const [activeCertificateId, setActiveCertificateId] = useState<string | null>(
    null
  );
  const shouldReduceMotion = useReducedMotion();

  const totalCount = certificatesSortedNewestFirst.length;

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      'All Certificates': totalCount,
    };
    for (const cert of certificatesSortedNewestFirst) {
      counts[cert.category] = (counts[cert.category] ?? 0) + 1;
    }
    return counts;
  }, [totalCount]);

  const filteredCertificates = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return certificatesSortedNewestFirst.filter((cert) => {
      const matchesCategory =
        selectedCategory === 'All Certificates' ||
        cert.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;

      return (
        cert.title.toLowerCase().includes(query) ||
        cert.issuer.toLowerCase().includes(query) ||
        (cert.supportingOrg?.toLowerCase().includes(query) ?? false) ||
        (cert.certificateId?.toLowerCase().includes(query) ?? false)
      );
    });
  }, [selectedCategory, searchQuery]);

  const visibleCertificates = useMemo(
    () => filteredCertificates.slice(0, visibleCount),
    [filteredCertificates, visibleCount]
  );

  const remainingCount = Math.max(
    0,
    filteredCertificates.length - visibleCertificates.length
  );

  const activeIndex = useMemo(
    () =>
      activeCertificateId
        ? filteredCertificates.findIndex((c) => c.id === activeCertificateId)
        : -1,
    [activeCertificateId, filteredCertificates]
  );

  const activeCertificate =
    activeIndex >= 0 ? filteredCertificates[activeIndex] : null;

  const handleCategoryChange = (
    category: 'All Certificates' | CertificateCategory
  ) => {
    setSelectedCategory(category);
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  };

  const handleReset = () => {
    setSelectedCategory('All Certificates');
    setSearchQuery('');
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  };

  const handleLoadMore = () => {
    setVisibleCount((prev) =>
      Math.min(prev + LOAD_MORE_STEP, filteredCertificates.length)
    );
  };

  const handleShowLess = () => {
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  };

  return (
    <section
      id="certificates"
      className="relative py-20 sm:py-24 bg-[var(--bg-secondary)]/40"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl"
        >
          <span className="font-mono-tech text-xs font-medium uppercase tracking-[0.18em] text-[var(--accent-secondary)]">
            {certificatesSectionContent.eyebrow}
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            {certificatesSectionContent.heading}
          </h2>
          <p className="mt-2 font-display text-base sm:text-lg font-medium text-[var(--accent-secondary)]">
            {certificatesSectionContent.subheading}
          </p>
          <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[var(--text-secondary)]">
            {certificatesSectionContent.introduction}
          </p>
        </motion.div>

        {/* Search Bar First, Followed by Tag Filters */}
        <div className="mt-10 space-y-4">
          {/* Search Input */}
          <div className="relative w-full max-w-2xl">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              aria-label="Search certificates by title, issuing organisation, or ID"
              placeholder="Search certificates by title, issuer, or certificate ID..."
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] pl-10 pr-9 py-3 text-xs sm:text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-secondary)] focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => handleSearchChange('')}
                aria-label="Clear search query"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 flex h-6 w-6 items-center justify-center rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter certificates by category"
            className="flex flex-wrap gap-2"
          >
            {CERTIFICATE_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              const count = categoryCounts[category] ?? 0;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(category)}
                  className={`relative rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[var(--text-on-accent)]'
                      : 'border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="cert-filter-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 360,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-xl"
                      style={{
                        background:
                          'linear-gradient(135deg, var(--accent-primary), var(--accent-primary-hover))',
                      }}
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <span>{category}</span>
                    <span
                      className={`font-mono-tech text-[10px] ${
                        isActive
                          ? 'text-[var(--text-on-accent)]/85'
                          : 'text-[var(--text-muted)]'
                      }`}
                    >
                      ({count})
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Results Summary */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-secondary)]">
            <p className="font-mono-tech text-[11px]">
              Showing{' '}
              <span className="font-semibold text-[var(--text-primary)]">
                {visibleCertificates.length}
              </span>{' '}
              of {filteredCertificates.length} credentials
              {filteredCertificates.length !== totalCount
                ? ` (${totalCount} total)`
                : ''}{' '}
              • Sorted newest first
            </p>

            {(selectedCategory !== 'All Certificates' || searchQuery) && (
              <button
                type="button"
                onClick={handleReset}
                className="font-mono-tech text-[11px] font-medium text-[var(--accent-secondary)] hover:underline cursor-pointer"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>

        {/* Certificate Cards Grid */}
        {visibleCertificates.length > 0 ? (
          <>
            <motion.div
              layout
              className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              <AnimatePresence mode="popLayout">
                {visibleCertificates.map((cert, index) => (
                  <motion.article
                    key={cert.id}
                    layout
                    initial={
                      shouldReduceMotion
                        ? false
                        : { opacity: 0, y: 20, scale: 0.97 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={
                      shouldReduceMotion
                        ? undefined
                        : { opacity: 0, y: -10, scale: 0.97 }
                    }
                    transition={{
                      duration: 0.32,
                      delay: shouldReduceMotion
                        ? 0
                        : (index % LOAD_MORE_STEP) * 0.045,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group flex flex-col overflow-hidden rounded-2xl surface-card transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent-primary)]/50"
                  >
                    {/* Clickable Card Surface */}
                    <button
                      type="button"
                      onClick={() => setActiveCertificateId(cert.id)}
                      className="flex flex-1 flex-col text-left cursor-pointer rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-secondary)]"
                    >
                      {/* Certificate Preview Image */}
                      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-main)]">
                        <CertificateCardThumbnail cert={cert} />

                        {/* Hover Expand Indicator */}
                        <div className="pointer-events-none absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-lg surface-glass opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                          <Maximize2
                            className="h-3.5 w-3.5 text-[var(--text-primary)]"
                            aria-hidden="true"
                          />
                        </div>
                      </div>

                      {/* Card Content */}
                      <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2 py-0.5 font-mono-tech text-[10px] font-medium uppercase tracking-wider text-[var(--accent-secondary)]">
                              {cert.category}
                            </span>
                            <span className="inline-flex items-center gap-1 font-mono-tech text-[11px] text-[var(--text-muted)]">
                              <Calendar className="h-3 w-3" aria-hidden="true" />
                              <span>{cert.date}</span>
                            </span>
                          </div>

                          <h3 className="font-display text-base font-semibold leading-snug text-[var(--text-primary)] group-hover:text-[var(--accent-secondary)] transition-colors">
                            {cert.title}
                          </h3>

                          <p className="text-xs font-medium text-[var(--text-primary)]/90">
                            {cert.issuer}
                            {cert.supportingOrg ? (
                              <span className="font-normal text-[var(--text-secondary)]">
                                {' '}
                                • {cert.supportingOrg}
                              </span>
                            ) : null}
                          </p>

                          <p className="text-xs leading-relaxed text-[var(--text-secondary)] line-clamp-3">
                            {cert.description}
                          </p>
                        </div>

                        {/* Footer Badges */}
                        <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            {cert.duration && (
                              <span className="inline-flex items-center gap-1 rounded-md bg-[var(--bg-secondary)] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--text-secondary)]">
                                <Clock className="h-2.5 w-2.5" aria-hidden="true" />
                                <span>{cert.duration}</span>
                              </span>
                            )}
                            {cert.score && (
                              <span className="rounded-md bg-[var(--accent-primary)]/15 px-2 py-0.5 font-mono-tech text-[10px] font-semibold text-[var(--accent-secondary)]">
                                Score: {cert.score}
                              </span>
                            )}
                            {cert.award && (
                              <span className="rounded-md bg-[var(--accent-secondary)]/15 px-2 py-0.5 font-mono-tech text-[10px] font-semibold text-[var(--accent-secondary)]">
                                {cert.award}
                              </span>
                            )}
                          </div>

                          <span className="inline-flex items-center gap-1 font-mono-tech text-[11px] font-medium text-[var(--accent-secondary)]">
                            <span>View</span>
                            {cert.verificationUrl && (
                              <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            )}
                          </span>
                        </div>
                      </div>
                    </button>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>

            {/* Animated Load More / Show Less Controls */}
            {(remainingCount > 0 || visibleCount > INITIAL_VISIBLE_COUNT) && (
              <motion.div
                layout
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="mt-10 flex flex-wrap items-center justify-center gap-3"
              >
                {remainingCount > 0 && (
                  <MagneticWrapper>
                    <motion.button
                      type="button"
                      onClick={handleLoadMore}
                      whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                      className="group inline-flex items-center gap-2.5 rounded-xl px-6 py-3 text-xs sm:text-sm font-semibold text-[var(--text-on-accent)] shadow-lg transition-all hover:brightness-110 cursor-pointer"
                      style={{
                        background:
                          'linear-gradient(135deg, var(--accent-primary), var(--accent-primary-hover))',
                        boxShadow: 'var(--shadow-glow)',
                      }}
                    >
                      <span>
                        Load More Certificates ({remainingCount} remaining)
                      </span>
                      <ChevronDown
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                        aria-hidden="true"
                      />
                    </motion.button>
                  </MagneticWrapper>
                )}

                {visibleCount > INITIAL_VISIBLE_COUNT && (
                  <MagneticWrapper>
                    <motion.button
                      type="button"
                      onClick={handleShowLess}
                      whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                      className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 py-3 text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent-secondary)]/60 transition-colors cursor-pointer"
                    >
                      <span>Show Less</span>
                      <ChevronUp className="h-4 w-4 text-[var(--accent-secondary)]" aria-hidden="true" />
                    </motion.button>
                  </MagneticWrapper>
                )}
              </motion.div>
            )}
          </>
        ) : (
          <div className="mt-10 rounded-3xl surface-card p-10 text-center space-y-3">
            <p className="font-display text-lg font-semibold text-[var(--text-primary)]">
              No matching certificates found
            </p>
            <p className="text-sm text-[var(--text-secondary)]">
              Try clearing the search query or switching back to all categories.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-secondary)] transition-colors cursor-pointer"
            >
              Show All {totalCount} Certificates
            </button>
          </div>
        )}
      </div>

      {/* Certificate Detail Modal */}
      <CertificateModal
        certificate={activeCertificate}
        currentIndex={activeIndex}
        totalCount={filteredCertificates.length}
        onClose={() => setActiveCertificateId(null)}
        onPrev={() => {
          if (activeIndex > 0) {
            setActiveCertificateId(filteredCertificates[activeIndex - 1].id);
          }
        }}
        onNext={() => {
          if (
            activeIndex >= 0 &&
            activeIndex < filteredCertificates.length - 1
          ) {
            setActiveCertificateId(filteredCertificates[activeIndex + 1].id);
          }
        }}
      />
    </section>
  );
}
