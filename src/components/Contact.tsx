import { useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { SectionHeader } from './SectionHeader';

export function Contact() {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback if clipboard API is unavailable in restricted contexts
      setCopied(false);
    }
  };

  const handleComposeSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${senderName.trim() || 'Visitor'}`
    );
    const bodyLines = [
      senderName.trim() ? `Hi Shrinivas,\n\nMy name is ${senderName.trim()}.` : 'Hi Shrinivas,',
      '',
      message.trim() || 'I would love to connect regarding an AI / Full-Stack opportunity.',
    ];
    const mailBody = encodeURIComponent(bodyLines.join('\n'));
    window.location.href = `mailto:${PORTFOLIO_PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <section
      id="contact"
      ref={ref}
      className={`reveal-section relative overflow-x-clip py-20 sm:py-28 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(137,87,229,0.16)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Contact"
          title="Let's build intelligent software together."
          description="Open to AI engineering, Generative AI, and full-stack development conversations, collaborations, and opportunities."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Links & Email Card */}
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <div className="glass-panel min-w-0 rounded-2xl p-5 sm:p-7">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#8957E5]/40 bg-[#8957E5]/18 text-[#B69AFF]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    Direct Email
                  </h3>
                  <p className="font-mono text-[11px] text-[#9E99B5]">
                    {PORTFOLIO_PROFILE.emailIsPlaceholder
                      ? 'Editable placeholder — update in src/data/portfolio.ts'
                      : 'Preferred contact channel'}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex min-w-0 items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#0B0A15] px-3.5 py-2.5">
                <span className="min-w-0 flex-1 truncate font-mono text-xs text-[#E5DFFF]">
                  {PORTFOLIO_PROFILE.email}
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#B69AFF]/20 bg-[#161426] px-2.5 py-1 font-mono text-[11px] text-[#D4C2FF] transition-colors hover:border-[#8957E5] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8957E5]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <a
                href={`mailto:${PORTFOLIO_PROFILE.email}`}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8957E5] to-[#7443D3] px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_-10px_rgba(137,87,229,0.7)] transition-all duration-200 hover:-translate-y-0.5 hover:from-[#9666EE] hover:to-[#8252DE] hover:shadow-[0_16px_34px_-10px_rgba(137,87,229,0.85)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B69AFF]"
              >
                <Mail className="h-4 w-4" />
                Contact via Email
              </a>
            </div>

            {/* Social Profile Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <a
                href={PORTFOLIO_PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card group flex items-center justify-between rounded-2xl p-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8957E5]"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#B69AFF]/20 bg-[#131122] text-[#B69AFF]">
                    <Github className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-semibold text-white">
                      GitHub
                    </p>
                    <p className="truncate font-mono text-xs text-[#9E99B5]">
                      github.com/Shree0106
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#9E99B5] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              </a>

              <a
                href={PORTFOLIO_PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card group flex items-center justify-between rounded-2xl p-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8957E5]"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#B69AFF]/20 bg-[#131122] text-[#B69AFF]">
                    <Linkedin className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-semibold text-white">
                      LinkedIn
                    </p>
                    <p className="truncate font-mono text-xs text-[#9E99B5]">
                      shrinivas-pampatwar
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#9E99B5] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              </a>
            </div>
          </div>

          {/* Right Column: Static Mailto Draft Composer */}
          <div className="min-w-0 lg:col-span-7">
            <form
              onSubmit={handleComposeSubmit}
              className="glass-panel rounded-2xl p-5 sm:p-8"
            >
              <h3 className="font-display text-xl font-semibold text-white">
                Send a Quick Note
              </h3>
              <p className="mt-1.5 text-sm text-[#A19DB5]">
                Prepare your message below and open it directly in your default email client.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-xs text-[#D4C2FF]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="w-full rounded-xl border border-[#B69AFF]/18 bg-[#0A0914] px-4 py-2.5 text-sm text-white placeholder-[#6A6680] transition-colors focus:border-[#8957E5] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block font-mono text-xs text-[#D4C2FF]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="AI Engineering Opportunity"
                    className="w-full rounded-xl border border-[#B69AFF]/18 bg-[#0A0914] px-4 py-2.5 text-sm text-white placeholder-[#6A6680] transition-colors focus:border-[#8957E5] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-xs text-[#D4C2FF]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about your project, team, or role..."
                  className="w-full resize-y rounded-xl border border-[#B69AFF]/18 bg-[#0A0914] px-4 py-3 text-sm text-white placeholder-[#6A6680] transition-colors focus:border-[#8957E5] focus:outline-none"
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <span className="font-mono text-xs text-[#8D88A3]">
                  Static site — opens your configured mail app
                </span>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#8957E5]/60 bg-[#8957E5]/22 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#8957E5]/38 hover:shadow-[0_10px_24px_-10px_rgba(137,87,229,0.65)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B69AFF]"
                >
                  <Send className="h-4 w-4 text-[#B69AFF]" />
                  Open Email Draft
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
