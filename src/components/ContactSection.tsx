import { useState, type FormEvent } from 'react';
import { Mail, Phone, FileText, Copy, Check, Send, Download } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { ResumeModal } from './ResumeModal';

interface FormState {
  name: string;
  email: string;
  message: string;
}

export function ContactSection() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' });
  const [error, setError] = useState<string>('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2200);
    } catch {
      setCopiedField(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please complete your name, email address, and message before sending.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address so I can reply to you.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm({ name: '', email: '', message: '' });
    setError('');
    setSubmitted(false);
  };

  return (
    <section
      id="contact"
      className="border-t border-[#CBB2E8]/45 bg-[#FAF8FC] py-20 md:py-24"
    >
      <div className="mx-auto max-w-[1180px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Inviting Copy & Direct Links */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#6E3B9E]">Get in Touch</p>
            <h2 className="mt-3 font-serif text-3xl leading-[1.2] font-medium tracking-tight text-[#3B185F] [text-wrap:balance] md:text-[36px]">
              Let’s discuss how I can support your team, students, or brand.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#232632]/85">
              Open to opportunities in Operations &amp; HR Assistance, Educational Instruction, Admissions Advising, and Remote Social Media Management.
            </p>

            {/* Clean Contact Action Rows */}
            <div className="mt-9 space-y-3">
              {/* Email Row */}
              <div className="flex items-center justify-between gap-3 rounded-xl border border-[#CBB2E8]/60 bg-white px-5 py-4 transition-colors hover:border-[#6E3B9E]">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex min-w-0 items-center gap-3.5 text-sm font-medium text-[#3B185F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B185F]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#6E3B9E]" aria-hidden="true" />
                  <span className="truncate">{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, 'email')}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#CBB2E8] px-3 py-1.5 text-xs font-semibold text-[#3B185F] whitespace-nowrap shrink-0 transition-colors hover:bg-[#EFE7F8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B185F]"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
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

              {/* Phone Row */}
              <div className="flex items-center justify-between gap-3 rounded-xl border border-[#CBB2E8]/60 bg-white px-5 py-4 transition-colors hover:border-[#6E3B9E]">
                <a
                  href={PROFILE.phoneHref}
                  className="flex min-w-0 items-center gap-3.5 text-sm font-medium tabular-nums text-[#3B185F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B185F]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#6E3B9E]" aria-hidden="true" />
                  <span className="truncate">{PROFILE.phone}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phone, 'phone')}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#CBB2E8] px-3 py-1.5 text-xs font-semibold text-[#3B185F] whitespace-nowrap shrink-0 transition-colors hover:bg-[#EFE7F8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B185F]"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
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

              {/* Resume / PDF CV Row */}
              <div className="flex items-center justify-between gap-3 rounded-xl border border-[#CBB2E8]/60 bg-white px-5 py-3.5 transition-colors hover:border-[#6E3B9E]">
                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="flex min-w-0 items-center gap-3.5 py-1 text-left text-sm font-medium text-[#3B185F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B185F]"
                >
                  <FileText className="h-4 w-4 shrink-0 text-[#6E3B9E]" aria-hidden="true" />
                  <span className="truncate">Curriculum Vitae (CV)</span>
                </button>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setResumeOpen(true)}
                    className="inline-flex min-h-[36px] items-center rounded-lg border border-[#CBB2E8] px-3 py-1.5 text-xs font-semibold text-[#3B185F] whitespace-nowrap transition-colors hover:bg-[#EFE7F8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B185F]"
                  >
                    Preview
                  </button>
                  <a
                    href={PROFILE.cvPdfPath}
                    download="Madiha_Batool_CV.pdf"
                    className="inline-flex min-h-[36px] items-center gap-1 rounded-lg bg-[#3B185F] px-3 py-1.5 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#6E3B9E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B185F]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>PDF</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#CBB2E8]/60 bg-white p-7 md:p-10">
              {submitted ? (
                <div className="py-8 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EFE7F8] text-[#3B185F]">
                    <Check className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-medium text-[#3B185F]">
                    Thank you, {form.name.trim()}.
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#232632]/85">
                    Your message has been received. For urgent inquiries, you can also reach Madiha directly at{' '}
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="font-medium text-[#3B185F] underline decoration-[#CBB2E8] underline-offset-4"
                    >
                      {PROFILE.email}
                    </a>{' '}
                    or <span className="tabular-nums font-medium">{PROFILE.phone}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-7 inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#CBB2E8] bg-white px-5 py-2.5 text-sm font-semibold text-[#3B185F] transition-colors hover:bg-[#EFE7F8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B185F]"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <h3 className="font-serif text-2xl font-medium text-[#3B185F]">
                      Send a Message
                    </h3>
                    <p className="mt-1 text-sm text-[#232632]/75">
                      Share a role, project, or collaboration idea—I typically respond within one business day.
                    </p>
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="rounded-xl border border-[#6E3B9E]/45 bg-[#EFE7F8] px-4 py-3 text-sm font-medium text-[#3B185F]"
                    >
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-[#3B185F]"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your full name"
                        className="mt-2 w-full rounded-xl border border-[#CBB2E8] bg-[#FAF8FC] px-4 py-3 text-sm text-[#232632] placeholder:text-[#232632]/45 transition-colors focus:border-[#3B185F] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-[#3B185F]"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@company.com"
                        className="mt-2 w-full rounded-xl border border-[#CBB2E8] bg-[#FAF8FC] px-4 py-3 text-sm text-[#232632] placeholder:text-[#232632]/45 transition-colors focus:border-[#3B185F] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#3B185F]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell me a little about your team, timeline, or how I can help..."
                      className="mt-2 w-full resize-y rounded-xl border border-[#CBB2E8] bg-[#FAF8FC] px-4 py-3 text-sm text-[#232632] placeholder:text-[#232632]/45 transition-colors focus:border-[#3B185F] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-[#232632]/65">
                      {PROFILE.location}
                    </p>
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#3B185F] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#6E3B9E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B185F]"
                    >
                      <span>Send Message</span>
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </section>
  );
}
