import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { CONTACT_DATA, MASTHEAD } from '../data/portfolioData';
import { useRevealOnce } from '../hooks/useRevealOnce';
import { SectionHeading } from './StarDivider';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const titleRef = useRevealOnce(60);
  const descRef = useRevealOnce(140);
  const cardRef = useRevealOnce(160);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_DATA.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <footer
      id="contact"
      className="mx-auto max-w-[1380px] border-t border-[var(--rule-strong)] px-4 pt-8 pb-8 sm:px-8 sm:pt-10"
    >
      <SectionHeading>Contact</SectionHeading>

      <div className="mt-7 grid grid-cols-1 gap-8 border-b border-[var(--rule-strong)] pb-8 lg:grid-cols-12">
        <div className="lg:col-span-7 lg:border-r lg:border-[var(--rule-strong)] lg:pr-8">
          <h3
            ref={titleRef}
            className="reveal-heading font-display text-3xl font-medium tracking-tight text-[var(--ink)] sm:text-4xl"
          >
            Let&apos;s Connect
          </h3>
          <p
            ref={descRef}
            className="reveal-body mt-3 max-w-xl font-editorial text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg"
          >
            {CONTACT_DATA.availability}
          </p>
          <p className="mt-3 font-mono-meta text-xs uppercase tracking-wider text-[var(--ink-subtle)]">
            Location: {CONTACT_DATA.location}
          </p>
        </div>

        <div ref={cardRef} className="reveal-body lg:col-span-5">
          <div className="divide-y divide-[var(--rule-soft)] border border-[var(--rule-strong)] bg-[var(--paper-alt)] px-4">
            <div className="flex items-center justify-between gap-2 py-3">
              <a
                href={`mailto:${CONTACT_DATA.email}`}
                className="group flex min-w-0 flex-1 items-center justify-between font-editorial text-base text-[var(--ink)] transition-colors duration-300 hover:text-[var(--ink-muted)]"
              >
                <span className="truncate">
                  <span className="block font-mono-meta text-[10px] uppercase tracking-wider text-[var(--ink-subtle)]">
                    Email
                  </span>
                  {CONTACT_DATA.email}
                </span>
                <Mail className="ml-2 h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5" />
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="btn-editorial ml-2 inline-flex shrink-0 items-center gap-1 border border-[var(--rule-strong)] px-2 py-1 font-mono-meta text-[10px] uppercase tracking-wider text-[var(--ink)] transition-colors duration-300 hover:bg-[var(--ink)] hover:text-[var(--paper-alt)]"
              >
                {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                <span className="btn-label">{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <a
              href={CONTACT_DATA.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between py-3 font-editorial text-base text-[var(--ink)] transition-colors duration-300 hover:text-[var(--ink-muted)]"
            >
              <span>
                <span className="block font-mono-meta text-[10px] uppercase tracking-wider text-[var(--ink-subtle)]">
                  LinkedIn
                </span>
                linkedin.com/in/swathi-m-42b07941a
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={CONTACT_DATA.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between py-3 font-editorial text-base text-[var(--ink)] transition-colors duration-300 hover:text-[var(--ink-muted)]"
            >
              <span>
                <span className="block font-mono-meta text-[10px] uppercase tracking-wider text-[var(--ink-subtle)]">
                  GitHub
                </span>
                github.com/swathi-mani-13
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-col items-center justify-between gap-2 font-mono-meta text-xs uppercase tracking-wider text-[var(--ink-subtle)] sm:flex-row">
        <span>
          {MASTHEAD.title} · {MASTHEAD.subtitle}
        </span>
        <a
          href="#home"
          className="text-[var(--ink)] underline underline-offset-4 transition-colors duration-300 hover:text-[var(--ink-muted)]"
        >
          Back to Top &uarr;
        </a>
      </div>
    </footer>
  );
}
