import { ACHIEVEMENTS, CERTIFICATIONS } from '../data/portfolioData';
import { useRevealOnce } from '../hooks/useRevealOnce';
import { SectionHeading } from './StarDivider';

function CredentialItem({ text, delayMs }) {
  const ref = useRevealOnce(delayMs);

  return (
    <li
      ref={ref}
      className="reveal-body py-3 font-editorial text-base leading-snug text-[var(--ink)] transition-transform duration-300 hover:translate-x-1"
    >
      {text}
    </li>
  );
}

export default function AchievementsSection() {
  const certHeadRef = useRevealOnce(60);
  const achHeadRef = useRevealOnce(120);

  return (
    <section
      id="achievements"
      className="mx-auto max-w-[1380px] border-t border-[var(--rule-strong)] px-4 py-8 sm:px-8 sm:py-10"
    >
      <SectionHeading>Achievements &amp; Certifications</SectionHeading>

      <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-0">
        <div className="lg:col-span-6 lg:border-r lg:border-[var(--rule-strong)] lg:pr-8">
          <h3
            ref={certHeadRef}
            className="reveal-heading border-b border-[var(--rule-strong)] pb-2 font-mono-meta text-xs font-medium uppercase tracking-widest text-[var(--ink)]"
          >
            Certifications
          </h3>
          <ul className="mt-2 divide-y divide-[var(--rule-soft)]">
            {CERTIFICATIONS.map((cert, idx) => (
              <CredentialItem key={cert} text={cert} delayMs={100 + idx * 90} />
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6 lg:pl-8">
          <h3
            ref={achHeadRef}
            className="reveal-heading border-b border-[var(--rule-strong)] pb-2 font-mono-meta text-xs font-medium uppercase tracking-widest text-[var(--ink)]"
          >
            Achievements &amp; Activities
          </h3>
          <ul className="mt-2 divide-y divide-[var(--rule-soft)]">
            {ACHIEVEMENTS.map((item, idx) => (
              <CredentialItem key={item} text={item} delayMs={120 + idx * 90} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
