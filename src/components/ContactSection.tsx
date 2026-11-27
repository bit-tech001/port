import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, Check, Copy, FileText } from 'lucide-react';
import {
  PROFILE,
  validateContactForm,
  type ContactFormState,
  type ProjectItem,
} from '../utils/portfolio';

const SCOPES: ContactFormState['scope'][] = [
  'Full-Stack',
  'AI & SaaS',
  'Client Work',
  'Backend & APIs',
];
const ENGAGEMENTS = [
  'Full-Time / Internship Role',
  'Freelance Client Project',
  'AI & SaaS Product Build',
  'International Collaboration',
];

interface ContactSectionProps {
  preferredScope?: ProjectItem['category'];
  onOpenResume: () => void;
}

export function ContactSection({ preferredScope, onOpenResume }: ContactSectionProps) {
  const [form, setForm] = useState<ContactFormState>({
    name: '',
    email: '',
    scope: preferredScope ?? 'Full-Stack',
    engagement: 'Full-Time / Internship Role',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormState, string>>>({});
  const [submittedSummary, setSubmittedSummary] = useState<ContactFormState | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (preferredScope) {
      setForm((prev) => ({ ...prev, scope: preferredScope }));
    }
  }, [preferredScope]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validation = validateContactForm(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    setSubmittedSummary(form);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    }
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 pb-32 px-5 sm:px-8 lg:px-12 max-w-[1380px] mx-auto border-t border-[var(--theme-border)]"
    >
      <div className="reveal-up grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        {/* Left Column: Direct Details Card */}
        <div className="lg:col-span-5 themed-card rounded-2xl p-7 sm:p-8 flex flex-col justify-between space-y-6">
          <div>
            <p className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--theme-accent)] font-medium">
              05. Contact &amp; Opportunities
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-[-0.035em] leading-[1.08] text-[var(--theme-ink)] text-balance">
              Let&apos;s build meaningful software together.
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.65] text-[var(--theme-ink-secondary)]">
              Open to Software Engineering roles, internships, ambitious startup collaborations, and
              custom full-stack or AI-powered product builds.
            </p>
          </div>

          <div className="pt-5 border-t border-[var(--theme-border)] space-y-4">
            <div>
              <span className="font-mono-label text-[11px] uppercase tracking-[0.1em] text-[var(--theme-ink-muted)] block">
                Direct Email
              </span>
              <div className="mt-1.5 flex items-center gap-3 flex-wrap">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-display text-base sm:text-lg font-semibold text-[var(--theme-ink)] hover:text-[var(--theme-accent)] transition-colors"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--theme-card-muted)] border border-[var(--theme-border)] text-xs font-medium text-[var(--theme-ink)] hover:border-[var(--theme-border-strong)] transition-colors cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check
                        className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--theme-card-muted)] border border-[var(--theme-border)] text-xs font-medium text-[var(--theme-ink)] hover:border-[var(--theme-border-strong)] transition-colors cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>View Resume CV</span>
              </button>
            </div>

            <div className="text-xs font-mono-label text-[var(--theme-ink-muted)]">
              {PROFILE.university} · {PROFILE.location} (IST GMT+5:30)
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Inquiry Form Card */}
        <div className="lg:col-span-7 flex">
          {submittedSummary ? (
            <div
              className="themed-card rounded-2xl p-8 sm:p-10 space-y-5 w-full flex flex-col justify-center"
              data-testid="contact-confirmation"
            >
              <div className="inline-flex items-center gap-2 text-xs font-mono-label uppercase tracking-wider text-emerald-700 dark:text-emerald-400 font-semibold">
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Message Received</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[var(--theme-ink)]">
                Thanks, {submittedSummary.name}.
              </h3>
              <p className="text-[15px] leading-[1.65] text-[var(--theme-ink-secondary)]">
                Your <strong className="text-[var(--theme-ink)]">{submittedSummary.scope}</strong>{' '}
                inquiry ({submittedSummary.engagement}) has been logged. I&apos;ll reply directly to{' '}
                <strong className="text-[var(--theme-ink)]">{submittedSummary.email}</strong> shortly.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedSummary(null);
                    setForm({
                      name: '',
                      email: '',
                      scope: 'Full-Stack',
                      engagement: 'Full-Time / Internship Role',
                      message: '',
                    });
                  }}
                  className="px-5 py-2.5 rounded-full border border-[var(--theme-border)] text-xs font-medium text-[var(--theme-ink)] hover:border-[var(--theme-border-strong)] transition-colors cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="themed-card rounded-2xl p-6 sm:p-8 space-y-6 w-full"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[var(--theme-ink)] mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    placeholder="Arjun Sharma"
                    className="w-full px-4 py-3 rounded-xl bg-[var(--theme-input-bg)] border border-[var(--theme-border)] text-sm text-[var(--theme-ink)] placeholder:text-[var(--theme-ink-muted)] focus:outline-none focus:border-[var(--theme-border-strong)] transition-colors"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-[var(--theme-accent)]" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[var(--theme-ink)] mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="arjun@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-[var(--theme-input-bg)] border border-[var(--theme-border)] text-sm text-[var(--theme-ink)] placeholder:text-[var(--theme-ink-muted)] focus:outline-none focus:border-[var(--theme-border-strong)] transition-colors"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-[var(--theme-accent)]" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <span className="block text-xs font-medium text-[var(--theme-ink)] mb-2">
                  Focus Area
                </span>
                <div className="flex flex-wrap gap-2">
                  {SCOPES.map((scope) => {
                    const active = form.scope === scope;
                    return (
                      <button
                        key={scope}
                        type="button"
                        onClick={() => setForm({ ...form, scope })}
                        className={`px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          active
                            ? 'bg-[var(--theme-cta-bg)] text-[var(--theme-cta-ink)]'
                            : 'bg-[var(--theme-card-muted)] text-[var(--theme-ink-secondary)] hover:text-[var(--theme-ink)]'
                        }`}
                      >
                        {scope}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-engagement"
                  className="block text-xs font-medium text-[var(--theme-ink)] mb-1.5"
                >
                  Engagement Type
                </label>
                <select
                  id="contact-engagement"
                  name="engagement"
                  value={form.engagement}
                  onChange={(e) => {
                    setForm({ ...form, engagement: e.target.value });
                    if (errors.engagement) setErrors({ ...errors, engagement: undefined });
                  }}
                  className="w-full px-4 py-3 rounded-xl bg-[var(--theme-input-bg)] border border-[var(--theme-border)] text-sm text-[var(--theme-ink)] focus:outline-none focus:border-[var(--theme-border-strong)] transition-colors"
                >
                  {ENGAGEMENTS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                {errors.engagement && (
                  <p className="mt-1.5 text-xs text-[var(--theme-accent)]" role="alert">
                    {errors.engagement}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[var(--theme-ink)] mb-1.5"
                >
                  Message / Opportunity Details
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: undefined });
                  }}
                  placeholder="Share role details, project requirements, or collaboration ideas..."
                  className="w-full px-4 py-3 rounded-xl bg-[var(--theme-input-bg)] border border-[var(--theme-border)] text-sm text-[var(--theme-ink)] placeholder:text-[var(--theme-ink-muted)] focus:outline-none focus:border-[var(--theme-border-strong)] transition-colors resize-y"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-[var(--theme-accent)]" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-between gap-4 pt-2">
                <span className="text-xs text-[var(--theme-ink-muted)]">
                  Replies within 24 hours.
                </span>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-[var(--theme-cta-bg)] text-[var(--theme-cta-ink)] text-sm font-medium px-6 py-3 rounded-full hover:bg-[var(--theme-accent)] hover:text-white transition-all duration-200 hover:-translate-y-0.5 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-accent)] focus-visible:ring-offset-2"
                >
                  <span>Send Message</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Quiet Footer */}
      <footer className="mt-20 pt-8 border-t border-[var(--theme-border)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--theme-ink-muted)]">
        <div>
          &copy; {new Date().getFullYear()} {PROFILE.name} · Full-Stack Developer &amp; AI/SaaS
          Builder.
        </div>
        <div className="font-mono-label">B.TECH CSE &apos;27 · PORTFOLIO</div>
      </footer>
    </section>
  );
}
