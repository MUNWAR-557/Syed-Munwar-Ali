import { useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Trophy,
  Cloud,
  Wrench,
  Users,
  Calendar,
  ArrowUpRight,
  Search,
  X,
} from 'lucide-react';
import {
  CertificateItem,
  certificatesSortedNewestFirst,
} from '../data/certificates';
import { CertificateModal } from './CertificateModal';

type AchievementKind = 'All' | 'Awards' | 'Hackathons' | 'Workshops' | 'Activities';

const ACHIEVEMENT_TABS: readonly AchievementKind[] = [
  'All',
  'Awards',
  'Hackathons',
  'Workshops',
  'Activities',
] as const;

function classifyAchievement(
  cert: CertificateItem
): Exclude<AchievementKind, 'All'> {
  if (cert.award) return 'Awards';
  if (cert.id.includes('hackathon')) return 'Hackathons';
  if (cert.id.includes('workshop')) return 'Workshops';
  return 'Activities';
}

function getAchievementIcon(kind: Exclude<AchievementKind, 'All'>) {
  switch (kind) {
    case 'Awards':
      return Trophy;
    case 'Hackathons':
      return Cloud;
    case 'Workshops':
      return Wrench;
    case 'Activities':
      return Users;
  }
}

const SINGLE_LABEL: Record<Exclude<AchievementKind, 'All'>, string> = {
  Awards: 'Award',
  Hackathons: 'Hackathon',
  Workshops: 'Workshop',
  Activities: 'Activity',
};

export function AchievementsSection() {
  const [selectedKind, setSelectedKind] = useState<AchievementKind>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeId, setActiveId] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  // Filter workshops, hackathons, awards, and extracurricular credentials from the verified certificates dataset
  const allAchievements = useMemo(
    () =>
      certificatesSortedNewestFirst.filter(
        (cert) =>
          cert.category === 'Workshops & Hackathons' ||
          cert.category === 'Awards & Activities'
      ),
    []
  );

  const tabCounts = useMemo(() => {
    const counts: Record<AchievementKind, number> = {
      All: allAchievements.length,
      Awards: 0,
      Hackathons: 0,
      Workshops: 0,
      Activities: 0,
    };
    for (const item of allAchievements) {
      counts[classifyAchievement(item)] += 1;
    }
    return counts;
  }, [allAchievements]);

  const filteredAchievements = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return allAchievements.filter((item) => {
      const matchesKind =
        selectedKind === 'All' || classifyAchievement(item) === selectedKind;
      if (!matchesKind) return false;
      if (!query) return true;
      return (
        item.title.toLowerCase().includes(query) ||
        item.issuer.toLowerCase().includes(query) ||
        (item.supportingOrg?.toLowerCase().includes(query) ?? false)
      );
    });
  }, [allAchievements, selectedKind, searchQuery]);

  const activeIndex = useMemo(
    () =>
      activeId
        ? filteredAchievements.findIndex((item) => item.id === activeId)
        : -1,
    [activeId, filteredAchievements]
  );

  const activeCertificate =
    activeIndex >= 0 ? filteredAchievements[activeIndex] : null;

  return (
    <section
      id="achievements"
      className="relative py-16 sm:py-20 bg-[var(--bg-secondary)]/40"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <span className="font-mono-tech text-xs font-medium uppercase tracking-[0.18em] text-[var(--accent-secondary)]">
            06 // Awards, Hackathons &amp; Workshops
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Achievements &amp; Activities
          </h2>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Verified competition awards, 24-hour hackathons, technical
            workshops, and campus leadership activities.
          </p>
        </motion.div>

        {/* Search Bar First, Followed by Tag Filters */}
        <div className="mt-8 space-y-4">
          <div className="relative w-full max-w-2xl">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search achievements by title or organisation"
              placeholder="Search awards, hackathons, workshops, or activities..."
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] pl-10 pr-9 py-2.5 text-xs sm:text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-secondary)] focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear achievements search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 flex h-6 w-6 items-center justify-center rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <div
            role="tablist"
            aria-label="Filter achievements by type"
            className="flex flex-wrap gap-2"
          >
            {ACHIEVEMENT_TABS.map((tab) => {
              const isActive = selectedKind === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedKind(tab)}
                  className={`relative rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[var(--text-on-accent)]'
                      : 'border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="achievement-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-xl"
                      style={{
                        background:
                          'linear-gradient(135deg, var(--accent-primary), var(--accent-primary-hover))',
                      }}
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <span>{tab}</span>
                    <span
                      className={`font-mono-tech text-[10px] ${
                        isActive
                          ? 'text-[var(--text-on-accent)]/85'
                          : 'text-[var(--text-muted)]'
                      }`}
                    >
                      ({tabCounts[tab]})
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Achievements Grid */}
        <motion.div
          layout
          className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredAchievements.map((item, idx) => {
              const kind = classifyAchievement(item);
              const Icon = getAchievementIcon(kind);
              const isAward = kind === 'Awards';

              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={
                    shouldReduceMotion ? false : { opacity: 0, y: 16, scale: 0.98 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    shouldReduceMotion
                      ? undefined
                      : { opacity: 0, y: -8, scale: 0.98 }
                  }
                  transition={{
                    duration: 0.3,
                    delay: shouldReduceMotion ? 0 : Math.min(idx * 0.04, 0.2),
                  }}
                  className={`group flex flex-col justify-between rounded-2xl surface-card p-5 transition-all duration-300 hover:-translate-y-1 ${
                    isAward
                      ? 'border-[var(--accent-secondary)]/45 hover:border-[var(--accent-secondary)]'
                      : 'hover:border-[var(--accent-primary)]/45'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                          isAward
                            ? 'bg-[var(--accent-secondary)]/20 text-[var(--accent-secondary)]'
                            : 'bg-[var(--accent-primary)]/15 text-[var(--accent-secondary)]'
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>

                      <div className="flex flex-wrap items-center justify-end gap-1.5">
                        <span
                          className={`rounded-md px-2 py-0.5 font-mono-tech text-[10px] uppercase tracking-wider ${
                            isAward
                              ? 'bg-[var(--accent-secondary)]/15 font-semibold text-[var(--accent-secondary)] border border-[var(--accent-secondary)]/30'
                              : 'border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--accent-secondary)]'
                          }`}
                        >
                          {item.award ?? SINGLE_LABEL[kind]}
                        </span>
                      </div>
                    </div>

                    <h3 className="mt-4 font-display text-base font-semibold leading-snug text-[var(--text-primary)]">
                      {item.title}
                    </h3>

                    <p className="mt-1.5 font-mono-tech text-[11px] text-[var(--text-secondary)]">
                      {item.issuer}
                      {item.supportingOrg ? ` • ${item.supportingOrg}` : ''}
                    </p>

                    <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)] line-clamp-3">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[var(--text-muted)]">
                      <Calendar className="h-3 w-3" aria-hidden="true" />
                      <span>{item.date}</span>
                    </span>

                    <button
                      type="button"
                      onClick={() => setActiveId(item.id)}
                      className="inline-flex items-center gap-1 font-mono-tech text-[11px] font-medium text-[var(--accent-secondary)] hover:underline cursor-pointer"
                    >
                      <span>View Credential</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Credential Detail Modal */}
      <CertificateModal
        certificate={activeCertificate}
        currentIndex={activeIndex}
        totalCount={filteredAchievements.length}
        onClose={() => setActiveId(null)}
        onPrev={() => {
          if (activeIndex > 0) {
            setActiveId(filteredAchievements[activeIndex - 1].id);
          }
        }}
        onNext={() => {
          if (
            activeIndex >= 0 &&
            activeIndex < filteredAchievements.length - 1
          ) {
            setActiveId(filteredAchievements[activeIndex + 1].id);
          }
        }}
      />
    </section>
  );
}
