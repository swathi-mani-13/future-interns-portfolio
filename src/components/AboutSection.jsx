import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ABOUT_DATA } from '../data/portfolioData';

export default function AboutSection() {
  const headingRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: headingRef,
    offset: ['start 92%', 'start 45%'],
  });

  // Opposite horizontal entrance + opacity reveal tied to scroll position
  const line1X = useTransform(scrollYProgress, [0, 1], [-48, 0]);
  const line2X = useTransform(scrollYProgress, [0, 1], [48, 0]);
  const headingOpacity = useTransform(scrollYProgress, [0, 1], [0.15, 1]);

  return (
    <section
      id="about"
      className="mx-auto max-w-7xl border-t-2 border-[var(--rule-strong)] px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="mb-3 flex items-center justify-between font-mono-meta text-xs uppercase tracking-widest text-[var(--ink-muted)]">
        <span>Section 02 · Profile</span>
        <span>About Me</span>
      </div>

      {/* Two-line animated section heading */}
      <div ref={headingRef} className="overflow-x-clip border-b border-[var(--rule-soft)] pb-6">
        <motion.h2
          style={shouldReduceMotion ? undefined : { opacity: headingOpacity }}
          className="font-display text-3xl leading-[1.08] font-bold tracking-tight text-[var(--ink)] sm:text-5xl"
        >
          <motion.span
            style={shouldReduceMotion ? undefined : { x: line1X }}
            className="block will-change-transform"
          >
            {ABOUT_DATA.headingLine1}
          </motion.span>
          <motion.span
            style={shouldReduceMotion ? undefined : { x: line2X }}
            className="block will-change-transform"
          >
            {ABOUT_DATA.headingLine2}
          </motion.span>
        </motion.h2>
        <p className="mt-2 font-editorial text-sm italic text-[var(--ink-muted)]">
          {ABOUT_DATA.byline}
        </p>
      </div>

      {/* Multi-column editorial body with subtle staggered viewport reveals */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:col-span-8 lg:pr-6 col-rule-right"
        >
          <div className="space-y-4">
            <p className="font-editorial text-base leading-relaxed text-[var(--ink)] first-letter:float-left first-letter:mr-2 first-letter:font-display first-letter:text-4xl first-letter:leading-none first-letter:font-bold">
              {ABOUT_DATA.paragraphs[0]}
            </p>
            <p className="font-editorial text-base leading-relaxed text-[var(--ink)]">
              {ABOUT_DATA.paragraphs[1]}
            </p>
          </div>
          <div>
            <p className="font-editorial text-base leading-relaxed text-[var(--ink)]">
              {ABOUT_DATA.paragraphs[2]}
            </p>
          </div>
        </motion.div>

        {/* Right fact sheet column */}
        <motion.aside
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.1, ease: 'easeOut' }}
          className="border border-[var(--rule-soft)] bg-[var(--paper-alt)] p-5 lg:col-span-4"
        >
          <h3 className="border-b border-[var(--rule-strong)] pb-2 font-mono-meta text-xs uppercase tracking-widest text-[var(--ink)]">
            Academic &amp; Profile Record
          </h3>
          <dl className="divide-y divide-[var(--rule-soft)]">
            {ABOUT_DATA.highlights.map((item) => (
              <div key={item.label} className="py-3">
                <dt className="font-mono-meta text-[11px] uppercase tracking-wider text-[var(--ink-subtle)]">
                  {item.label}
                </dt>
                <dd className="mt-1 font-editorial text-sm font-medium text-[var(--ink)]">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </motion.aside>
      </div>
    </section>
  );
}
