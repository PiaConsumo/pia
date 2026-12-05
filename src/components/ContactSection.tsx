import {FormEvent, useState} from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Mail,
  Send,
} from 'lucide-react';
import {PORTFOLIO_PROFILE} from '../data/portfolioData';
import {SectionHeader} from './SectionHeader';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [error, setError] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedSubject = form.subject.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please complete your name, email address, and message.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError(null);
    setSubmittedData({
      name: trimmedName,
      email: trimmedEmail,
      subject: trimmedSubject || 'Portfolio Inquiry',
      message: trimmedMessage,
    });
    setForm(INITIAL_FORM);
  };

  const buildMailtoHref = (data: FormState) => {
    const subject = encodeURIComponent(data.subject);
    const body = encodeURIComponent(
      `From: ${data.name} (${data.email})\n\n${data.message}`,
    );
    return `mailto:${PORTFOLIO_PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          indexLabel="05"
          title="Contact Me"
          description="Reach out for internship opportunities, software collaborations, or technical discussions."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-zinc-800/80 bg-[#111315] p-6 sm:p-8">
              <h3 className="text-base font-semibold text-zinc-50">
                Direct Channels
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Replace these placeholder links in{' '}
                <code className="font-mono text-xs text-zinc-300">
                  src/data/portfolioData.ts
                </code>{' '}
                with your active contact accounts.
              </p>

              <div className="mt-6 space-y-4">
                <div className="rounded-xl border border-zinc-800/80 bg-[#0C0E10] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 text-xs font-medium text-zinc-400">
                      <Mail className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                      <span>Email Address</span>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex min-h-[32px] items-center gap-1.5 rounded-md border border-zinc-800 bg-[#15181C] px-2.5 py-1 text-xs font-medium text-zinc-200 transition-colors hover:border-emerald-500/50 hover:text-emerald-300 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <a
                    href={`mailto:${PORTFOLIO_PROFILE.email}`}
                    className="mt-2 block font-mono text-sm text-zinc-100 transition-colors hover:text-emerald-400 break-all"
                  >
                    {PORTFOLIO_PROFILE.email}
                  </a>
                </div>

                <a
                  href={PORTFOLIO_PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 rounded-xl border border-zinc-800/80 bg-[#0C0E10] p-4 transition-colors hover:border-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-zinc-400">
                      <Github className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                      <span>GitHub Profile</span>
                    </div>
                    <p className="mt-1.5 font-mono text-sm text-zinc-100">
                      {PORTFOLIO_PROFILE.githubHandle}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-7 border-t border-zinc-800/80 pt-6">
                <h4 className="text-xs font-semibold tracking-wide text-zinc-400">
                  Social Media Links
                </h4>
                <ul className="mt-3 divide-y divide-zinc-800/60">
                  {PORTFOLIO_PROFILE.socialLinks.map((social) => (
                    <li key={social.id}>
                      <a
                        href={social.url}
                        target={social.url.startsWith('#') ? undefined : '_blank'}
                        rel={
                          social.url.startsWith('#')
                            ? undefined
                            : 'noopener noreferrer'
                        }
                        className="flex min-h-[44px] items-center justify-between gap-4 py-2 text-sm transition-colors hover:text-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                      >
                        <span className="font-medium text-zinc-200">
                          {social.label}
                        </span>
                        <span className="flex items-center gap-1.5 font-mono text-xs text-zinc-400">
                          <span>{social.handle}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-zinc-800/80 bg-[#111315] p-6 sm:p-8">
              <h3 className="text-base font-semibold text-zinc-50">
                Send a Message
              </h3>
              <p className="mt-1.5 text-sm text-zinc-400">
                Fill out the form below to compose an inquiry directly.
              </p>

              {submittedData ? (
                <div
                  role="status"
                  className="mt-6 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-6"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="text-sm font-semibold text-zinc-50">
                        Message Ready to Send
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
                        Thank you, {submittedData.name}. Because this is a
                        static portfolio template without a mail server, you can
                        open your prepared message in your email client or compose
                        another note.
                      </p>

                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        <a
                          href={buildMailtoHref(submittedData)}
                          className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-emerald-400 whitespace-nowrap shrink-0"
                        >
                          <Mail className="h-4 w-4" aria-hidden="true" />
                          <span>Open in Email Client</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => setSubmittedData(null)}
                          className="inline-flex min-h-[42px] items-center rounded-lg border border-zinc-700 bg-[#121417] px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-zinc-500 whitespace-nowrap shrink-0"
                        >
                          Send Another Message
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  {error && (
                    <div
                      role="alert"
                      className="flex items-center gap-2.5 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-200"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-zinc-300"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) =>
                          setForm((prev) => ({...prev, name: e.target.value}))
                        }
                        placeholder="Jane Doe"
                        className="mt-2 w-full min-h-[44px] rounded-lg border border-zinc-800 bg-[#0C0E10] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 transition-colors focus:border-emerald-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-zinc-300"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) =>
                          setForm((prev) => ({...prev, email: e.target.value}))
                        }
                        placeholder="jane@example.com"
                        className="mt-2 w-full min-h-[44px] rounded-lg border border-zinc-800 bg-[#0C0E10] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 transition-colors focus:border-emerald-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-medium text-zinc-300"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={form.subject}
                      onChange={(e) =>
                        setForm((prev) => ({...prev, subject: e.target.value}))
                      }
                      placeholder="Internship opportunity or project collaboration"
                      className="mt-2 w-full min-h-[44px] rounded-lg border border-zinc-800 bg-[#0C0E10] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 transition-colors focus:border-emerald-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-zinc-300"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={form.message}
                      onChange={(e) =>
                        setForm((prev) => ({...prev, message: e.target.value}))
                      }
                      placeholder="Write your message here..."
                      className="mt-2 w-full rounded-lg border border-zinc-800 bg-[#0C0E10] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 transition-colors focus:border-emerald-500 focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-zinc-500">
                      Fields marked with name, email, and message are required.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-emerald-500 px-6 py-2.5 text-sm font-semibold text-zinc-950 transition-colors duration-150 hover:bg-emerald-400 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
