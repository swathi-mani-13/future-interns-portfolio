import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  Brain,
  Code2,
  Coffee,
  Cpu,
  Database,
  FileCode,
  GitBranch,
  Layers,
  Palette,
  Sparkles,
  Terminal,
  Wrench,
} from 'lucide-react';
import { ABOUT_DATA } from '../data/portfolioData';
import { FourPointStar, SectionHeading } from './StarDivider';

const EASE = [0.22, 1, 0.36, 1];

const LEFT_SKILLS = [
  { name: 'Python', Icon: Terminal },
  { name: 'Java', Icon: Coffee },
  { name: 'Artificial Intelligence', Icon: Cpu },
  { name: 'Machine Learning', Icon: Brain },
  { name: 'Generative AI', Icon: Sparkles },
  { name: 'Deep Learning', Icon: Layers },
  { name: 'HTML', Icon: FileCode },
];

const RIGHT_SKILLS = [
  { name: 'CSS', Icon: Palette },
  { name: 'JavaScript', Icon: Code2 },
  { name: 'React', Icon: Bot },
  { name: 'SQL / SQLite', Icon: Database },
  { name: 'Git and GitHub', Icon: GitBranch },
  { name: 'VS Code', Icon: Code2 },
  { name: 'Antigravity', Icon: Wrench },
];

export default function AboutSkillsSpread() {
  const [workspaceMissing, setWorkspaceMissing] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="mx-auto max-w-[1380px] overflow-x-clip px-4 py-8 sm:px-8 sm:py-10">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-0">
        {/* LEFT COLUMN: ABOUT ME + Workspace Photograph */}
        <motion.div
          id="about"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.18 }}
          transition={{ duration: 0.85, ease: EASE }}
          className="lg:col-span-8 lg:border-r lg:border-[var(--rule-strong)] lg:pr-8"
        >
          <SectionHeading>About Me</SectionHeading>

          <div className="mt-6 grid grid-cols-1 items-start gap-6 md:grid-cols-12">
            {/* About text + Know More button */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.85, delay: 0.08, ease: EASE }}
              className="md:col-span-6"
            >
              <p className="font-editorial text-[16px] leading-relaxed text-[var(--ink)]">
                {ABOUT_DATA.paragraphs[0]}
              </p>
              <p className="mt-4 font-editorial text-[16px] leading-relaxed text-[var(--ink)]">
                {ABOUT_DATA.paragraphs[1]}
              </p>

              <div className="mt-6">
                <a
                  href="#experience"
                  className="inline-flex items-center gap-3 border border-[var(--rule-strong)] bg-[var(--ink)] px-5 py-2.5 font-editorial text-sm font-medium text-[var(--paper-alt)] transition-colors hover:bg-transparent hover:text-[var(--ink)]"
                >
                  <span>Know More</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>

            {/* Grayscale workspace photograph with directional entrance */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.9, delay: 0.14, ease: EASE }}
              className="md:col-span-6"
            >
              <figure className="border border-[var(--rule-strong)] bg-[var(--paper-alt)] p-1.5">
                <div className="aspect-[16/10] w-full overflow-hidden bg-[var(--paper)]">
                  {workspaceMissing ? (
                    <div className="flex h-full w-full flex-col items-center justify-center border border-dashed border-[var(--rule-soft)] p-4 text-center">
                      <Code2 className="h-7 w-7 text-[var(--ink-muted)]" strokeWidth={1.5} />
                      <p className="mt-2 font-mono-meta text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
                        Workspace Plate · AI &amp; ML Desk
                      </p>
                      <p className="mt-1 font-editorial text-xs italic text-[var(--ink-subtle)]">
                        Add public/images/workspace.jpg
                      </p>
                    </div>
                  ) : (
                    <img
                      src="/images/workspace.jpg"
                      alt="Soft light-shaded grayscale developer workspace"
                      onError={() => setWorkspaceMissing(true)}
                      className="h-full w-full object-cover grayscale contrast-[0.78] brightness-[1.12] opacity-90"
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                </div>
              </figure>
            </motion.div>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: TECHNICAL SKILLS (2-column list with icons) */}
        <motion.div
          id="skills"
          initial={shouldReduceMotion ? false : { opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.18 }}
          transition={{ duration: 0.85, delay: 0.1, ease: EASE }}
          className="lg:col-span-4 lg:pl-8"
        >
          <div className="flex items-center gap-3 border-b border-[var(--rule-strong)] pb-2.5">
            <FourPointStar className="h-4 w-4" />
            <h2 className="font-display text-2xl font-medium tracking-tight text-[var(--ink)] uppercase">
              Technical Skills
            </h2>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3">
            <ul className="space-y-3">
              {LEFT_SKILLS.map(({ name, Icon }, idx) => (
                <motion.li
                  key={name}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.04, ease: EASE }}
                  className="flex items-center gap-2.5"
                >
                  <Icon className="h-4 w-4 shrink-0 text-[var(--ink)]" strokeWidth={1.75} />
                  <span className="font-editorial text-[15px] leading-tight text-[var(--ink)]">
                    {name}
                  </span>
                </motion.li>
              ))}
            </ul>

            <ul className="space-y-3">
              {RIGHT_SKILLS.map(({ name, Icon }, idx) => (
                <motion.li
                  key={name}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: 0.08 + idx * 0.04, ease: EASE }}
                  className="flex items-center gap-2.5"
                >
                  <Icon className="h-4 w-4 shrink-0 text-[var(--ink)]" strokeWidth={1.75} />
                  <span className="font-editorial text-[15px] leading-tight text-[var(--ink)]">
                    {name}
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
