import { EXPERIENCE_ITEMS } from '../data/portfolioData';
import { useRevealOnce } from '../hooks/useRevealOnce';
import { SectionHeading } from './StarDivider';

function ExperienceRow({ item, delayMs }) {
  const rowRef = useRevealOnce(delayMs);

  return (
    <article
      ref={rowRef}
      className="reveal-body grid grid-cols-1 gap-3 px-2 py-5 transition-colors duration-300 hover:bg-[var(--paper-alt)] md:grid-cols-12 md:gap-6"
    >
      <div className="md:col-span-4">
        <span className="inline-block border border-[var(--rule-soft)] bg-[var(--paper-alt)] px-2 py-0.5 font-mono-meta text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
          {item.period}
        </span>
        <h3 className="mt-2 font-display text-xl font-medium text-[var(--ink)]">
          {item.organization}
        </h3>
      </div>

      <div className="md:col-span-8">
        <p className="font-editorial text-base font-semibold italic text-[var(--ink)]">
          {item.role}
        </p>
        <p className="mt-1.5 font-editorial text-base leading-relaxed text-[var(--ink-muted)]">
          {item.description}
        </p>
      </div>
    </article>
  );
}

export default function ExperienceSection() {
  const subtitleRef = useRevealOnce(100);

  return (
    <section
      id="experience"
      className="mx-auto max-w-[1380px] border-t border-[var(--rule-strong)] px-4 py-8 sm:px-8 sm:py-10"
    >
      <SectionHeading>Experience</SectionHeading>
      <p
        ref={subtitleRef}
        className="reveal-body mt-2 font-editorial text-sm italic text-[var(--ink-muted)]"
      >
        Verified internships and technical training engagements.
      </p>

      <div className="mt-6 divide-y divide-[var(--rule-soft)] border-t border-b border-[var(--rule-strong)]">
        {EXPERIENCE_ITEMS.map((item, idx) => (
          <ExperienceRow
            key={`${item.organization}-${item.role}`}
            item={item}
            delayMs={idx * 100}
          />
        ))}
      </div>
    </section>
  );
}
