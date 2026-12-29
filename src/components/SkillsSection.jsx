import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../data/portfolioData';

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const shouldReduceMotion = useReducedMotion();

  const visibleCategories =
    selectedCategory === 'All'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((group) => group.category === selectedCategory);

  return (
    <section
      id="skills"
      className="mx-auto max-w-7xl border-t-2 border-[var(--rule-strong)] px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="mb-3 flex items-center justify-between font-mono-meta text-xs uppercase tracking-widest text-[var(--ink-muted)]">
        <span>Section 03 · Capabilities</span>
        <span>Technical Index</span>
      </div>

      <div className="flex flex-col justify-between gap-4 border-b border-[var(--rule-soft)] pb-5 md:flex-row md:items-end">
        <div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
            Technical Skills
          </h2>
          <p className="mt-2 max-w-2xl font-editorial text-base text-[var(--ink-muted)]">
            Core languages, AI/ML foundations, web technologies, databases, and development tools.
          </p>
        </div>

        {/* Interactive category filter */}
        <div
          role="tablist"
          aria-label="Filter technical skills by category"
          className="flex flex-wrap gap-1.5"
        >
          {['All', ...SKILL_CATEGORIES.map((c) => c.category)].map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`border px-2.5 py-1 font-mono-meta text-[11px] uppercase tracking-wider transition-colors ${
                  active
                    ? 'border-[var(--rule-strong)] bg-[var(--ink)] text-[var(--paper-alt)]'
                    : 'border-[var(--rule-soft)] bg-[var(--paper-alt)] text-[var(--ink-muted)] hover:border-[var(--rule-strong)] hover:text-[var(--ink)]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Clean newspaper column index — no percentages or progress bars */}
      <div
        className={`mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 ${
          visibleCategories.length === 1 ? 'lg:grid-cols-1 max-w-md' : 'lg:grid-cols-5'
        }`}
      >
        {visibleCategories.map((group, idx) => (
          <motion.div
            key={group.category}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: idx * 0.05, ease: 'easeOut' }}
            className={
              idx < visibleCategories.length - 1 ? 'lg:pr-5 col-rule-right' : ''
            }
          >
            <h3 className="border-b border-[var(--rule-strong)] pb-2 font-mono-meta text-xs font-medium uppercase tracking-widest text-[var(--ink)]">
              {group.category}
            </h3>
            <ul className="mt-3 divide-y divide-[var(--rule-soft)]">
              {group.items.map((skill) => (
                <li
                  key={skill}
                  className="py-2 font-editorial text-base text-[var(--ink)] transition-transform duration-150 hover:translate-x-1"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
