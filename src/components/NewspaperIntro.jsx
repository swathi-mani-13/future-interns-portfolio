import { useEffect, useState } from 'react';
import { HERO_DATA, MASTHEAD } from '../data/portfolioData';
import { FourPointStar } from './StarDivider';

/**
 * 5-stage 3D folded newspaper opening sequence:
 * 0: Closed folded newspaper in centre
 * 1: Top horizontal fold lifts open around its crease
 * 2: Right wing unfolds outward
 * 3: Left wing unfolds outward -> full broadsheet open
 * 4: Smooth fade into the live portfolio
 */
export default function NewspaperIntro({ onComplete }) {
  const [stage, setStage] = useState(0);
  const [reducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (reducedMotion) {
      const t1 = setTimeout(() => setStage(4), 120);
      const t2 = setTimeout(() => onComplete(), 480);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }

    const timers = [
      setTimeout(() => setStage(1), 420),   // Stage 2: Top fold lifts
      setTimeout(() => setStage(2), 1220),  // Stage 3a: Right wing unfolds
      setTimeout(() => setStage(3), 1620),  // Stage 3b: Left wing unfolds (full open)
      setTimeout(() => setStage(4), 2750),  // Stage 5: Smoothly enter portfolio
      setTimeout(() => onComplete(), 3350), // Unmount overlay
    ];

    return () => timers.forEach(clearTimeout);
  }, [onComplete, reducedMotion]);

  const handleSkip = () => {
    setStage(4);
    setTimeout(() => onComplete(), 250);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Newspaper portfolio opening"
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[var(--paper)] px-3 py-6 transition-opacity duration-600 ease-out sm:px-8 ${
        stage >= 4 ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      {/* Skip control */}
      <button
        type="button"
        onClick={handleSkip}
        className="fixed top-4 right-4 z-50 border border-[var(--rule-strong)] bg-[var(--paper-alt)] px-3 py-1.5 font-mono-meta text-[11px] uppercase tracking-wider text-[var(--ink)] transition-colors hover:bg-[var(--ink)] hover:text-[var(--paper-alt)] sm:top-6 sm:right-8"
      >
        Skip Intro &rarr;
      </button>

      {/* 3D Perspective Stage */}
      <div className="newspaper-scene w-full max-w-[960px]">
        <div
          className="newspaper-3d-sheet relative mx-auto w-full transition-transform duration-900 ease-out"
          style={{
            transform:
              stage === 0
                ? 'scale(0.82) rotateX(14deg) rotateZ(-1.5deg)'
                : stage === 1
                  ? 'scale(0.88) rotateX(8deg) rotateZ(-0.5deg)'
                  : 'scale(1) rotateX(0deg) rotateZ(0deg)',
          }}
        >
          {/* Multi-layer paper thickness shadow underneath */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-3 -bottom-3 h-6 bg-black/15 blur-md transition-opacity duration-700"
            style={{ opacity: stage >= 3 ? 0.45 : 0.8 }}
          />

          {/* Three-column broadsheet structure: Left Wing + Center Sheet + Right Wing */}
          <div className="newspaper-3d-sheet relative grid grid-cols-12 border border-[var(--rule-strong)] bg-[#efece4] shadow-[0_18px_40px_rgba(0,0,0,0.14)]">
            {/* LEFT WING (folds inward over center initially) */}
            <div
              className="newspaper-3d-sheet relative col-span-4 border-r border-[var(--rule-soft)]"
              style={{
                transformOrigin: 'right center',
                transform: stage < 3 ? 'rotateY(174deg)' : 'rotateY(0deg)',
                transition: 'transform 950ms cubic-bezier(0.22, 1, 0.36, 1)',
                zIndex: stage < 3 ? 30 : 10,
              }}
            >
              {/* Front face of Left Wing (visible when open) */}
              <div className="newspaper-face newspaper-texture flex h-full flex-col justify-between p-3 sm:p-6">
                <div>
                  <p className="font-mono-meta text-[9px] uppercase tracking-widest text-[var(--ink-muted)] sm:text-[10px]">
                    {MASTHEAD.location}
                  </p>
                  <div className="my-2 border-t border-[var(--rule-strong)]" />
                  <p className="font-display text-xl leading-none font-medium tracking-tight text-[var(--ink)] uppercase sm:text-4xl lg:text-5xl">
                    MEET THE
                  </p>
                  <p className="mt-1 font-display text-xl leading-none font-medium tracking-tight text-[var(--ink)] uppercase sm:text-4xl lg:text-5xl">
                    BEHIND
                  </p>
                </div>

                <div className="mt-4 border-t border-[var(--rule-soft)] pt-2">
                  <p className="font-editorial text-[10px] leading-snug text-[var(--ink-muted)] sm:text-xs">
                    B.Tech AI &amp; ML · Practical AI systems, Python &amp; web engineering.
                  </p>
                </div>
              </div>

              {/* Underside / back face of Left Wing (visible while folded & unfolding) */}
              <div className="newspaper-face-back newspaper-texture absolute inset-0 flex flex-col justify-between border border-[var(--rule-strong)] p-3 shadow-inner sm:p-5">
                <div className="flex items-center justify-between border-b border-[var(--rule-strong)] pb-1.5 font-mono-meta text-[8px] uppercase tracking-widest text-[var(--ink-muted)] sm:text-[10px]">
                  <span>Edition 2026</span>
                  <span>Fold I</span>
                </div>
                <div className="my-auto text-center">
                  <p className="font-display text-lg font-medium tracking-tight text-[var(--ink)] uppercase sm:text-3xl">
                    {MASTHEAD.title}
                  </p>
                  <p className="mt-1 font-editorial text-[10px] italic text-[var(--ink-muted)] sm:text-xs">
                    {MASTHEAD.subtitle}
                  </p>
                </div>
                <div className="border-t border-[var(--rule-soft)] pt-1.5 font-mono-meta text-[8px] uppercase tracking-wider text-[var(--ink-subtle)] sm:text-[9px]">
                  {MASTHEAD.kicker}
                </div>
              </div>
            </div>

            {/* CENTER SHEET (with top horizontal fold flap) */}
            <div className="newspaper-3d-sheet relative col-span-4">
              {/* Top Horizontal Fold Flap */}
              <div
                className="newspaper-3d-sheet relative h-full"
                style={{
                  transformOrigin: 'bottom center',
                  transform: stage < 1 ? 'rotateX(-174deg)' : 'rotateX(0deg)',
                  transition: 'transform 850ms cubic-bezier(0.22, 1, 0.36, 1)',
                  zIndex: stage < 1 ? 35 : 10,
                }}
              >
                {/* Front face of Center Sheet */}
                <div className="newspaper-face newspaper-texture flex h-full min-h-[220px] flex-col justify-between p-3 sm:min-h-[320px] sm:p-6">
                  <div>
                    <div className="flex items-center justify-between font-mono-meta text-[8px] uppercase tracking-widest text-[var(--ink-muted)] sm:text-[10px]">
                      <span>{MASTHEAD.title}</span>
                      <span>2026</span>
                    </div>
                    <div className="my-2 border-t border-[var(--rule-strong)]" />
                    <p className="font-display text-xl leading-none font-medium tracking-tight text-[var(--ink)] uppercase sm:text-4xl lg:text-5xl">
                      MIND
                    </p>
                    <p className="mt-1 font-display text-xl leading-none font-medium tracking-tight text-[var(--ink)] uppercase sm:text-4xl lg:text-5xl">
                      THE MACHINE
                    </p>
                  </div>

                  <div className="my-3 flex items-center gap-2">
                    <div className="h-[1px] flex-1 bg-[var(--rule-strong)]" />
                    <FourPointStar className="h-3 w-3" />
                    <div className="h-[1px] flex-1 bg-[var(--rule-strong)]" />
                  </div>

                  <div className="border-t border-[var(--rule-strong)] pt-2 font-mono-meta text-[8px] uppercase tracking-wider text-[var(--ink)] sm:text-[10px]">
                    {MASTHEAD.kicker}
                  </div>
                </div>

                {/* Underside / back face of Top Horizontal Flap (visible when closed) */}
                <div className="newspaper-face-back-x newspaper-texture absolute inset-0 flex flex-col justify-between border border-[var(--rule-strong)] p-3 sm:p-5">
                  <div className="border-b border-[var(--rule-strong)] pb-1.5 font-mono-meta text-[8px] uppercase tracking-widest text-[var(--ink-muted)] sm:text-[10px]">
                    {MASTHEAD.edition}
                  </div>
                  <div className="my-auto text-center">
                    <FourPointStar className="mx-auto mb-2 h-3.5 w-3.5" />
                    <p className="font-display text-base font-medium tracking-tight text-[var(--ink)] uppercase sm:text-2xl">
                      {MASTHEAD.title}
                    </p>
                    <p className="mt-1 font-mono-meta text-[8px] uppercase tracking-widest text-[var(--ink-muted)] sm:text-[10px]">
                      Opening Edition
                    </p>
                  </div>
                  <div className="border-t border-[var(--rule-soft)] pt-1.5 text-center font-editorial text-[9px] italic text-[var(--ink-subtle)]">
                    Unfolding...
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT WING (folds inward over center initially) */}
            <div
              className="newspaper-3d-sheet relative col-span-4 border-l border-[var(--rule-soft)]"
              style={{
                transformOrigin: 'left center',
                transform: stage < 2 ? 'rotateY(-174deg)' : 'rotateY(0deg)',
                transition: 'transform 950ms cubic-bezier(0.22, 1, 0.36, 1)',
                zIndex: stage < 2 ? 28 : 10,
              }}
            >
              {/* Front face of Right Wing (reveals framed portrait) */}
              <div className="newspaper-face newspaper-texture flex h-full flex-col justify-between p-3 sm:p-5">
                <div className="border border-[var(--rule-strong)] bg-white p-1">
                  <img
                    src="/images/profile.jpg"
                    alt={HERO_DATA.bylineName}
                    className="mx-auto block h-auto max-h-[190px] w-full object-contain grayscale contrast-[0.88] brightness-[1.06] sm:max-h-[250px]"
                  />
                </div>
                <p className="mt-2 text-right font-mono-meta text-[8px] uppercase tracking-widest text-[var(--ink-muted)] sm:text-[10px]">
                  {MASTHEAD.edition}
                </p>
              </div>

              {/* Underside / back face of Right Wing */}
              <div className="newspaper-face-back newspaper-texture absolute inset-0 flex flex-col justify-between border border-[var(--rule-strong)] p-3 shadow-inner sm:p-5">
                <div className="flex items-center justify-between border-b border-[var(--rule-strong)] pb-1.5 font-mono-meta text-[8px] uppercase tracking-widest text-[var(--ink-muted)] sm:text-[10px]">
                  <span>Fold II</span>
                  <span>AI &amp; ML</span>
                </div>
                <div className="space-y-1.5 py-2">
                  <div className="h-[1px] bg-[var(--rule-soft)]" />
                  <p className="font-editorial text-[9px] leading-snug text-[var(--ink-muted)] sm:text-xs">
                    Featured Projects · Technical Skills · Experience
                  </p>
                  <div className="h-[1px] bg-[var(--rule-soft)]" />
                </div>
                <div className="font-mono-meta text-[8px] uppercase tracking-widest text-[var(--ink-subtle)] sm:text-[9px]">
                  {MASTHEAD.location}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
