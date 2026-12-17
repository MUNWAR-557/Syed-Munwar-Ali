import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Download,
  Send,
  Copy,
  Check,
  AlertCircle,
  Info,
  Loader2,
} from 'lucide-react';
import { portfolioConfig } from '../data/portfolio';
import { MagneticWrapper } from './MagneticWrapper';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const initialValues: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const shouldReduceMotion = useReducedMotion();
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [socialNotice, setSocialNotice] = useState<string | null>(null);
  const [submitState, setSubmitState] = useState<
    | { type: 'idle' }
    | { type: 'submitting' }
    | { type: 'sent'; message: string }
    | { type: 'draft_opened'; message: string }
    | { type: 'error'; message: string }
  >({ type: 'idle' });

  const hasFormEndpoint = Boolean(portfolioConfig.contact.formEndpoint.trim());

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (data.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!emailPattern.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (data.subject.trim().length < 3) {
      nextErrors.subject = 'Please provide a brief subject (at least 3 characters).';
    }
    if (data.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (
    field: keyof FormValues,
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitState.type !== 'idle') {
      setSubmitState({ type: 'idle' });
    }
  };

  const formatDraftBody = (data: FormValues) =>
    `Name: ${data.name.trim()}\nEmail: ${data.email.trim()}\n\n${data.message.trim()}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioConfig.personal.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setSocialNotice(`Email: ${portfolioConfig.personal.email}`);
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(portfolioConfig.personal.phone);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2200);
    } catch {
      setSocialNotice(`Phone: ${portfolioConfig.personal.phone}`);
    }
  };

  const handleCopyDraft = async () => {
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    const draftText = `To: ${portfolioConfig.personal.email}\nSubject: ${values.subject.trim()}\n\n${formatDraftBody(values)}`;
    try {
      await navigator.clipboard.writeText(draftText);
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2400);
    } catch {
      setSubmitState({
        type: 'error',
        message: 'Unable to copy to clipboard in this browser.',
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Only post to backend if a real endpoint is configured in src/data/portfolio.ts
    if (hasFormEndpoint) {
      setSubmitState({ type: 'submitting' });
      try {
        const res = await fetch(portfolioConfig.contact.formEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: values.name.trim(),
            email: values.email.trim(),
            _replyto: values.email.trim(),
            _subject: `Portfolio Inquiry: ${values.subject.trim()}`,
            subject: values.subject.trim(),
            message: values.message.trim(),
            _template: 'table',
          }),
        });

        const payload = await res.json().catch(() => null);
        const serverMsg =
          typeof payload?.message === 'string' ? payload.message : '';

        if (
          !res.ok ||
          payload?.success === false ||
          payload?.success === 'false'
        ) {
          if (serverMsg.toLowerCase().includes('activat')) {
            setSubmitState({
              type: 'draft_opened',
              message: `First-time FormSubmit activation required: check ${portfolioConfig.personal.email} (and Spam) for the "Activate Form" email, then try again. You can also click "Open in Email App" below.`,
            });
            return;
          }
          throw new Error(serverMsg || `HTTP ${res.status}`);
        }

        setValues(initialValues);
        setSubmitState({
          type: 'sent',
          message: `Thank you! Your message has been sent to ${portfolioConfig.personal.email}.`,
        });
      } catch (err) {
        const reason =
          err instanceof Error && err.message ? ` (${err.message})` : '';
        setSubmitState({
          type: 'error',
          message: `Direct form delivery could not complete${reason}. Note: FormSubmit may block localhost or require first-time email activation—please click "Open in Email App" below or email ${portfolioConfig.personal.email} directly.`,
        });
      }
      return;
    }

    // Honest non-backend flow: compose a pre-filled mailto draft without pretending server delivery
    const mailtoUrl = `mailto:${portfolioConfig.personal.email}?subject=${encodeURIComponent(
      values.subject.trim()
    )}&body=${encodeURIComponent(formatDraftBody(values))}`;

    window.location.href = mailtoUrl;
    setSubmitState({
      type: 'draft_opened',
      message:
        'Opened your default email client with your pre-filled draft (no backend form server is connected). You can also use "Copy Draft" below.',
    });
  };

  const handleMissingProfile = (platform: string) => {
    setSocialNotice(
      `${platform} URL placeholder — set ${platform.toLowerCase()}Url in src/data/portfolio.ts.`
    );
    window.setTimeout(() => setSocialNotice(null), 4000);
  };

  return (
    <section id="contact" className="relative overflow-hidden py-20 sm:py-24">
      {/* Subtle Ambient Orbs Behind Glass Cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute left-1/4 top-1/3 h-80 w-80 rounded-full blur-3xl opacity-55"
          style={{
            background:
              'radial-gradient(circle, rgba(243, 140, 43, 0.16), transparent 70%)',
          }}
        />
        <div
          className="absolute right-1/5 bottom-12 h-96 w-96 rounded-full blur-3xl opacity-55"
          style={{
            background:
              'radial-gradient(circle, rgba(231, 215, 186, 0.34), transparent 72%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <span className="font-mono-tech text-xs font-medium uppercase tracking-[0.18em] text-[var(--accent-secondary)]">
            07 // Get In Touch
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            {portfolioConfig.contact.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
            {portfolioConfig.contact.description}
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Details & Action Links */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="rounded-3xl surface-glass-premium p-6 sm:p-7 space-y-5">
              <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                Direct Contact Information
              </h3>

              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3 rounded-2xl glass-tile p-3.5 transition-all duration-200 hover:border-[var(--accent-primary)]/35">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-primary)]/15 text-[var(--accent-secondary)]">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                        Email
                      </p>
                      <a
                        href={`mailto:${portfolioConfig.personal.email}`}
                        className="block truncate text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-secondary)] transition-colors"
                      >
                        {portfolioConfig.personal.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    {copiedEmail ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-2xl glass-tile p-3.5 transition-all duration-200 hover:border-[var(--accent-primary)]/35">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-primary)]/15 text-[var(--accent-secondary)]">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                        Phone
                      </p>
                      <a
                        href={`tel:${portfolioConfig.personal.phone.replace(/\s+/g, '')}`}
                        className="text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-secondary)] transition-colors"
                      >
                        {portfolioConfig.personal.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyPhone}
                    aria-label="Copy phone number"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    {copiedPhone ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3 rounded-2xl glass-tile p-3.5 transition-all duration-200 hover:border-[var(--accent-primary)]/35">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-primary)]/15 text-[var(--accent-secondary)]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      Location
                    </p>
                    <p className="text-sm font-medium text-[var(--text-primary)]">
                      {portfolioConfig.personal.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons: Email Me, LinkedIn, GitHub, Resume */}
              <div className="pt-2 space-y-3">
                <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Quick Actions &amp; Profile Links
                </p>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={`mailto:${portfolioConfig.personal.email}`}
                    className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-[var(--text-on-accent)] transition-all hover:brightness-110"
                    style={{
                      background:
                        'linear-gradient(135deg, var(--accent-primary), var(--accent-primary-hover))',
                    }}
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Email Me</span>
                  </a>

                  <a
                    href={portfolioConfig.personal.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl glass-tile px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)]/45 transition-all"
                  >
                    <Download className="h-3.5 w-3.5 text-[var(--accent-secondary)]" aria-hidden="true" />
                    <span>Resume</span>
                  </a>

                  {portfolioConfig.links.linkedinUrl ? (
                    <a
                      href={portfolioConfig.links.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl glass-tile px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)]/45 transition-all"
                    >
                      <Linkedin className="h-3.5 w-3.5 text-[var(--accent-secondary)]" aria-hidden="true" />
                      <span>LinkedIn</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleMissingProfile('LinkedIn')}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-secondary)]/50 px-4 py-2.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                    >
                      <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>LinkedIn (Add URL)</span>
                    </button>
                  )}

                  {portfolioConfig.links.githubUrl ? (
                    <a
                      href={portfolioConfig.links.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl glass-tile px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)]/45 transition-all"
                    >
                      <Github className="h-3.5 w-3.5 text-[var(--accent-secondary)]" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleMissingProfile('GitHub')}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-secondary)]/50 px-4 py-2.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>GitHub (Add URL)</span>
                    </button>
                  )}
                </div>

                {socialNotice && (
                  <p
                    role="status"
                    className="flex items-start gap-2 rounded-xl border border-[var(--accent-secondary)]/30 bg-[var(--bg-secondary)] p-2.5 text-[11px] text-[var(--text-secondary)]"
                  >
                    <Info
                      className="h-3.5 w-3.5 shrink-0 text-[var(--accent-secondary)] mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{socialNotice}</span>
                  </p>
                )}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Validated Contact Form */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="lg:col-span-7 rounded-3xl surface-glass-premium p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-[var(--border-subtle)]">
              <div>
                <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                  Send a Message
                </h3>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                  {hasFormEndpoint
                    ? 'Form submissions go directly to the configured email endpoint.'
                    : 'Validated email draft composer — opens your email client or copies a formatted message.'}
                </p>
              </div>
              <span className="rounded-lg glass-tile px-2.5 py-1 font-mono-tech text-[10px] text-[var(--accent-secondary)]">
                {hasFormEndpoint ? 'Direct API Connected' : 'Mailto Draft Mode'}
              </span>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[var(--text-primary)] mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    placeholder="Recruiter or Engineer Name"
                    className="w-full rounded-xl glass-input px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none transition-all"
                  />
                  {errors.name && (
                    <p
                      id="error-name"
                      role="alert"
                      className="mt-1 flex items-center gap-1 text-xs text-rose-400"
                    >
                      <AlertCircle className="h-3 w-3 shrink-0" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[var(--text-primary)] mb-1.5"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    placeholder="you@company.com"
                    className="w-full rounded-xl glass-input px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none transition-all"
                  />
                  {errors.email && (
                    <p
                      id="error-email"
                      role="alert"
                      className="mt-1 flex items-center gap-1 text-xs text-rose-400"
                    >
                      <AlertCircle className="h-3 w-3 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-[var(--text-primary)] mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={values.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                  placeholder="Software Developer / AI Opportunity"
                  className="w-full rounded-xl glass-input px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none transition-all"
                />
                {errors.subject && (
                  <p
                    id="error-subject"
                    role="alert"
                    className="mt-1 flex items-center gap-1 text-xs text-rose-400"
                  >
                    <AlertCircle className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[var(--text-primary)] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  placeholder="Share role details, project questions, or interview availability..."
                  className="w-full rounded-xl glass-input px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none transition-all resize-y"
                />
                {errors.message && (
                  <p
                    id="error-message"
                    role="alert"
                    className="mt-1 flex items-center gap-1 text-xs text-rose-400"
                  >
                    <AlertCircle className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              {/* Honest Submission Status Feedback */}
              {submitState.type === 'sent' && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3.5 text-xs text-[var(--text-primary)]"
                >
                  <Check
                    className="h-4 w-4 shrink-0 text-emerald-500 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{submitState.message}</span>
                </div>
              )}

              {submitState.type === 'draft_opened' && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-[var(--accent-secondary)]/45 bg-[var(--accent-secondary)]/10 p-3.5 text-xs text-[var(--text-primary)]"
                >
                  <Info
                    className="h-4 w-4 shrink-0 text-[var(--accent-secondary)] mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{submitState.message}</span>
                </div>
              )}

              {submitState.type === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3.5 text-xs text-[var(--text-primary)]"
                >
                  <AlertCircle
                    className="h-4 w-4 shrink-0 text-rose-500 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{submitState.message}</span>
                </div>
              )}

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <MagneticWrapper>
                  <button
                    type="submit"
                    disabled={submitState.type === 'submitting'}
                    className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-xs font-semibold text-[var(--text-on-accent)] transition-all hover:brightness-110 disabled:opacity-60 cursor-pointer"
                    style={{
                      background:
                        'linear-gradient(135deg, var(--accent-primary), var(--accent-primary-hover))',
                    }}
                  >
                    {submitState.type === 'submitting' ? (
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    ) : (
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>
                      {hasFormEndpoint
                        ? 'Send Message'
                        : 'Compose Email Draft'}
                    </span>
                  </button>
                </MagneticWrapper>

                {!hasFormEndpoint ? (
                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className="inline-flex items-center gap-2 rounded-xl glass-tile px-4 py-3 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)]/45 transition-all cursor-pointer"
                  >
                    {copiedDraft ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                        <span>Draft Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[var(--accent-secondary)]" aria-hidden="true" />
                        <span>Copy Draft</span>
                      </>
                    )}
                  </button>
                ) : (
                  <a
                    href={`mailto:${portfolioConfig.personal.email}?subject=${encodeURIComponent(
                      values.subject.trim() || 'Opportunity for Syed Munwar Ali'
                    )}&body=${encodeURIComponent(
                      values.message.trim() ? formatDraftBody(values) : ''
                    )}`}
                    className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-4 py-3 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-secondary)]/60 transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5 text-[var(--accent-secondary)]" aria-hidden="true" />
                    <span>Open in Email App</span>
                  </a>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
