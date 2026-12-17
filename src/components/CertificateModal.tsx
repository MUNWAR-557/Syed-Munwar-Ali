import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Download,
  ExternalLink,
  Award,
  Building2,
  Calendar,
  Clock,
  Hash,
  QrCode,
  FileImage,
  CheckCircle2,
} from 'lucide-react';
import { CertificateItem } from '../data/certificates';

interface CertificateModalProps {
  certificate: CertificateItem | null;
  currentIndex: number;
  totalCount: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function CertificateModal({
  certificate,
  currentIndex,
  totalCount,
  onClose,
  onPrev,
  onNext,
}: CertificateModalProps) {
  const [zoom, setZoom] = useState(1);
  const [failedId, setFailedId] = useState<string | null>(null);
  const [loadedId, setLoadedId] = useState<string | null>(null);

  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex >= 0 && currentIndex < totalCount - 1;

  // Reset zoom cleanly whenever switching certificates
  useEffect(() => {
    setZoom(1);
  }, [certificate?.id]);

  // Body scroll lock & keyboard navigation (Escape, Left/Right arrows)
  useEffect(() => {
    if (!certificate) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && hasPrev) {
        onPrev();
      } else if (e.key === 'ArrowRight' && hasNext) {
        onNext();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [certificate, hasPrev, hasNext, onClose, onPrev, onNext]);

  const isImageReady =
    Boolean(certificate) &&
    loadedId === certificate?.id &&
    failedId !== certificate?.id;

  const handleZoomIn = () => setZoom((z) => Math.min(2.5, Number((z + 0.35).toFixed(2))));
  const handleZoomOut = () => setZoom((z) => Math.max(1, Number((z - 0.35).toFixed(2))));
  const handleResetZoom = () => setZoom(1);

  return (
    <AnimatePresence>
      {certificate && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 14 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl surface-card shadow-2xl"
          >
            {/* Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 sm:px-6 py-3.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="rounded-lg border border-[var(--accent-secondary)]/30 bg-[var(--accent-secondary)]/10 px-2.5 py-1 font-mono-tech text-[11px] font-medium text-[var(--accent-secondary)]">
                  {certificate.category}
                </span>
                <span className="font-mono-tech text-xs text-[var(--text-secondary)]">
                  {currentIndex + 1} / {totalCount}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {/* Previous / Next Navigation */}
                <button
                  type="button"
                  onClick={onPrev}
                  disabled={!hasPrev}
                  aria-label="Previous certificate"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[var(--border-strong)] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  disabled={!hasNext}
                  aria-label="Next certificate"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[var(--border-strong)] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-colors"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close certificate modal"
                  className="ml-1 flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] cursor-pointer transition-colors"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Body Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 overflow-y-auto">
              {/* Left: Certificate Image Viewer with Zoom */}
              <div className="lg:col-span-7 flex flex-col border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)] bg-[var(--bg-main)]">
                {/* Zoom Controls Bar */}
                <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] px-4 py-2.5">
                  <span className="font-mono-tech text-[11px] text-[var(--text-secondary)]">
                    Certificate Preview (PDF p.{certificate.pdfPage})
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handleZoomOut}
                      disabled={!isImageReady || zoom <= 1}
                      aria-label="Zoom out certificate"
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                    >
                      <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <span className="w-11 text-center font-mono-tech text-[11px] text-[var(--text-primary)]">
                      {Math.round(zoom * 100)}%
                    </span>
                    <button
                      type="button"
                      onClick={handleZoomIn}
                      disabled={!isImageReady || zoom >= 2.5}
                      aria-label="Zoom in certificate"
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                    >
                      <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={handleResetZoom}
                      disabled={!isImageReady || zoom === 1}
                      aria-label="Reset certificate zoom"
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Image Viewport */}
                <div className="relative flex-1 min-h-[260px] sm:min-h-[380px] max-h-[55vh] lg:max-h-[68vh] overflow-auto p-4 sm:p-6 flex items-center justify-center">
                  {failedId !== certificate.id ? (
                    <img
                      src={certificate.imagePath}
                      alt={`${certificate.title} — ${certificate.issuer}`}
                      onLoad={() => setLoadedId(certificate.id)}
                      onError={() => setFailedId(certificate.id)}
                      onClick={() =>
                        isImageReady &&
                        setZoom((z) => (z > 1 ? 1 : 1.75))
                      }
                      style={{
                        width: zoom === 1 ? '100%' : `${zoom * 100}%`,
                        maxWidth: zoom === 1 ? '100%' : 'none',
                      }}
                      className={`rounded-xl border border-[var(--border-subtle)] object-contain shadow-lg transition-all duration-200 ${
                        isImageReady ? 'cursor-zoom-in' : 'opacity-0'
                      }`}
                    />
                  ) : (
                    <div className="w-full max-w-md rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-card)]/70 p-6 text-center space-y-3">
                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--accent-primary)]/15 text-[var(--accent-secondary)]">
                        <FileImage className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <div className="space-y-1">
                        <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
                          Original Scan File Not Placed Yet
                        </p>
                        <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                          Place the extracted scan from{' '}
                          <span className="font-mono-tech text-[var(--text-primary)]">
                            All Certificates.pdf
                          </span>{' '}
                          (page {certificate.pdfPage}) at:
                        </p>
                        <p className="mt-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-main)] px-3 py-1.5 font-mono-tech text-[11px] text-[var(--accent-secondary)] break-all">
                          public{certificate.imagePath}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Right: Complete Credential Details */}
              <div className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between space-y-6">
                <div className="space-y-5">
                  <div>
                    <h3
                      id="certificate-modal-title"
                      className="font-display text-xl sm:text-2xl font-bold leading-snug text-[var(--text-primary)]"
                    >
                      {certificate.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {certificate.description}
                    </p>
                  </div>

                  {/* Metadata List */}
                  <dl className="space-y-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60 p-4 text-xs">
                    <div className="flex items-start gap-2.5">
                      <Building2
                        className="h-4 w-4 shrink-0 text-[var(--accent-secondary)] mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                          Issuing Organisation
                        </dt>
                        <dd className="mt-0.5 font-medium text-[var(--text-primary)]">
                          {certificate.issuer}
                        </dd>
                        {certificate.supportingOrg && (
                          <dd className="mt-0.5 text-[var(--text-secondary)]">
                            {certificate.supportingOrg}
                          </dd>
                        )}
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Calendar
                        className="h-4 w-4 shrink-0 text-[var(--accent-secondary)] mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                          Date / Period
                        </dt>
                        <dd className="mt-0.5 font-medium text-[var(--text-primary)]">
                          {certificate.date}
                        </dd>
                      </div>
                    </div>

                    {certificate.duration && (
                      <div className="flex items-start gap-2.5">
                        <Clock
                          className="h-4 w-4 shrink-0 text-[var(--accent-secondary)] mt-0.5"
                          aria-hidden="true"
                        />
                        <div>
                          <dt className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                            Duration
                          </dt>
                          <dd className="mt-0.5 font-medium text-[var(--text-primary)]">
                            {certificate.duration}
                          </dd>
                        </div>
                      </div>
                    )}

                    {(certificate.score ||
                      certificate.award ||
                      certificate.credentialType) && (
                      <div className="flex items-start gap-2.5">
                        <Award
                          className="h-4 w-4 shrink-0 text-[var(--accent-secondary)] mt-0.5"
                          aria-hidden="true"
                        />
                        <div>
                          <dt className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                            Result / Recognition
                          </dt>
                          <dd className="mt-0.5 font-medium text-[var(--text-primary)]">
                            {[
                              certificate.award,
                              certificate.score
                                ? `Score: ${certificate.score}`
                                : null,
                              certificate.credentialType,
                            ]
                              .filter(Boolean)
                              .join(' • ')}
                          </dd>
                        </div>
                      </div>
                    )}

                    {certificate.certificateId && (
                      <div className="flex items-start gap-2.5">
                        <Hash
                          className="h-4 w-4 shrink-0 text-[var(--accent-secondary)] mt-0.5"
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <dt className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                            Certificate ID
                          </dt>
                          <dd className="mt-0.5 font-mono-tech text-[11px] font-medium text-[var(--text-primary)] break-all">
                            {certificate.certificateId}
                          </dd>
                        </div>
                      </div>
                    )}

                    {certificate.verificationNote && (
                      <div className="flex items-start gap-2.5">
                        <QrCode
                          className="h-4 w-4 shrink-0 text-[var(--accent-secondary)] mt-0.5"
                          aria-hidden="true"
                        />
                        <div>
                          <dt className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                            Verification
                          </dt>
                          <dd className="mt-0.5 text-[var(--text-secondary)]">
                            {certificate.verificationNote}
                          </dd>
                        </div>
                      </div>
                    )}
                  </dl>

                  {/* Activities (e.g., Forage AI Virtual Experience) */}
                  {certificate.activities && certificate.activities.length > 0 && (
                    <div>
                      <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)] mb-2">
                        Activities Completed
                      </p>
                      <ul className="space-y-1.5">
                        {certificate.activities.map((activity) => (
                          <li
                            key={activity}
                            className="flex items-center gap-2 text-xs text-[var(--text-secondary)]"
                          >
                            <CheckCircle2
                              className="h-3.5 w-3.5 shrink-0 text-[var(--accent-secondary)]"
                              aria-hidden="true"
                            />
                            <span>{activity}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Modal Action Buttons */}
                <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap gap-3">
                  {isImageReady ? (
                    <a
                      href={certificate.imagePath}
                      download={`${certificate.id}.jpg`}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-secondary)]/60 transition-colors"
                    >
                      <Download className="h-3.5 w-3.5 text-[var(--accent-secondary)]" aria-hidden="true" />
                      <span>Download Image</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      title="Place the certificate scan JPG in public/certificates to enable download"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50 px-4 py-2.5 text-xs font-medium text-[var(--text-muted)] cursor-not-allowed"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Image Scan Pending</span>
                    </button>
                  )}

                  {certificate.verificationUrl && (
                    <a
                      href={certificate.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-[var(--text-on-accent)] transition-all hover:brightness-110"
                      style={{
                        background:
                          'linear-gradient(135deg, var(--accent-primary), var(--accent-primary-hover))',
                      }}
                    >
                      <span>Verify Credential</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
