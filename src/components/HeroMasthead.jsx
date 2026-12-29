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
import { ABOUT_DATA, HERO_DATA, MASTHEAD } from '../data/portfolioData';
import { useRevealOnce } from '../hooks/useRevealOnce';
import { FourPointStar, SectionHeading } from './StarDivider';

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

function SkillItem({ name, Icon, delayMs }) {
  const ref = useRevealOnce(delayMs);

  return (
    <li
      ref={ref}
      className="reveal-body group flex items-center gap-2.5"
    >
      <Icon
        className="h-4 w-4 shrink-0 text-[var(--ink)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        strokeWidth={1.75}
      />
      <span className="font-editorial text-[15px] leading-tight text-[var(--ink)] transition-opacity duration-300 group-hover:opacity-80">
        {name}
      </span>
    </li>
  );
}

export default function HeroMasthead() {
  const heroHeadingRef = useRevealOnce(40);
  const infoStripRef = useRevealOnce(150);
  const aboutP1Ref = useRevealOnce(100);
  const aboutP2Ref = useRevealOnce(200);
  const skillsHeadingRef = useRevealOnce(80);

  return (
    <section id="home" className="mx-auto max-w-[1380px] px-4 pt-5 pb-8 sm:px-8 sm:pt-6">
      <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
        {/* LEFT COLUMN (Upper Hero + Lower About Me & Technical Skills) */}
        <div className="lg:col-span-8">
          {/* Upper Left: Hero Headline + Star Divider + Info Strip */}
          <div>
            <h1
              ref={heroHeadingRef}
              className="reveal-heading font-display text-[clamp(1.65rem,4.05vw,3.75rem)] leading-[1.06] font-medium tracking-[-0.01em] text-[var(--ink)] uppercase"
            >
              <span className="block whitespace-nowrap">{HERO_DATA.headlineLine1}</span>
              <span className="block whitespace-nowrap">{HERO_DATA.headlineLine2}</span>
            </h1>

            {/* Thin horizontal divider with centered 4-point star */}
            <div className="mt-4 flex items-center gap-3">
              <div className="h-[1px] flex-1 bg-[var(--rule-strong)]" />
              <FourPointStar className="h-3.5 w-3.5" />
              <div className="h-[1px] flex-1 bg-[var(--rule-strong)]" />
            </div>

            {/* Newspaper Information Strip directly below */}
            <div ref={infoStripRef} className="reveal-body mt-4 border-t border-[var(--rule-strong)]">
              <div className="flex flex-col items-center justify-between gap-1 py-2 font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[var(--ink)] sm:flex-row">
                <span>{MASTHEAD.location}</span>
                <span className="text-center font-medium">{MASTHEAD.kicker}</span>
                <span>{MASTHEAD.edition}</span>
              </div>
              <div className="rule-double" />
            </div>
          </div>

          {/* Lower Left: Two-Column About Me (Left) + Technical Skills (Right) */}
          <div className="mt-6 grid grid-cols-1 gap-7 md:grid-cols-12 md:gap-0">
            {/* About Me */}
            <div
              id="about"
              className="md:col-span-6 md:border-r md:border-[var(--rule-strong)] md:pr-6"
            >
              <SectionHeading>About Me</SectionHeading>

              <p
                ref={aboutP1Ref}
                className="reveal-body mt-4 font-editorial text-[16px] leading-relaxed text-[var(--ink)]"
              >
                {ABOUT_DATA.paragraphs[0]}
              </p>
              <p
                ref={aboutP2Ref}
                className="reveal-body mt-3 font-editorial text-[16px] leading-relaxed text-[var(--ink)]"
              >
                {ABOUT_DATA.paragraphs[1]}
              </p>

              <div className="mt-5">
                <a
                  href="#experience"
                  className="btn-editorial inline-flex items-center gap-3 border border-[var(--rule-strong)] bg-[var(--ink)] px-5 py-2.5 font-editorial text-sm font-medium text-[var(--paper-alt)] transition-colors duration-300 hover:bg-transparent hover:text-[var(--ink)]"
                >
                  <span className="btn-label">Know More</span>
                  <ArrowRight className="btn-arrow h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Technical Skills (beside About Me) */}
            <div id="skills" className="md:col-span-6 md:pl-6">
              <div className="flex items-center gap-3 border-b border-[var(--rule-strong)] pb-2.5">
                <FourPointStar className="h-4 w-4" />
                <h2
                  ref={skillsHeadingRef}
                  className="reveal-heading font-display text-2xl font-medium tracking-tight text-[var(--ink)] uppercase"
                >
                  Technical Skills
                </h2>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
                <ul className="space-y-2.5">
                  {LEFT_SKILLS.map((skill, idx) => (
                    <SkillItem
                      key={skill.name}
                      name={skill.name}
                      Icon={skill.Icon}
                      delayMs={100 + idx * 55}
                    />
                  ))}
                </ul>

                <ul className="space-y-2.5">
                  {RIGHT_SKILLS.map((skill, idx) => (
                    <SkillItem
                      key={skill.name}
                      name={skill.name}
                      Icon={skill.Icon}
                      delayMs={140 + idx * 55}
                    />
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Portrait Photograph hugging its natural aspect ratio */}
        <div className="lg:col-span-4">
          <figure className="mx-auto w-full max-w-sm border border-[var(--rule-strong)] bg-white p-1.5 lg:max-w-none">
            <img
              src="/images/profile.jpg"
              alt="Swathi M, AI and Machine Learning Developer"
              className="mx-auto block h-auto w-full object-contain grayscale contrast-[0.88] brightness-[1.06]"
              loading="eager"
              decoding="async"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
