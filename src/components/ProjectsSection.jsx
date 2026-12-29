import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/portfolioData';
import { useRevealOnce } from '../hooks/useRevealOnce';
import { SectionHeading } from './StarDivider';

const DRAG_THRESHOLD_PX = 75;

function useIsSmallScreen() {
  const [isSmall, setIsSmall] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth < 640;
  });

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const update = () => setIsSmall(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return isSmall;
}

export default function ProjectsSection() {
  const total = FEATURED_PROJECTS.length;
  const isSmall = useIsSmallScreen();
  const hintRef = useRevealOnce(120);

  // Order of project indices in the stack: order[0] is front, order[1..6] are behind
  const [order, setOrder] = useState(() => FEATURED_PROJECTS.map((_, i) => i));
  const [isDragging, setIsDragging] = useState(false);
  const [dragDx, setDragDx] = useState(0);
  const [ejecting, setEjecting] = useState(null); // { index: number, dir: 1 | -1 } | null

  const dragRef = useRef({
    armed: false,
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    dx: 0,
  });
  const suppressClickRef = useRef(false);
  const isTransitioningRef = useRef(false);
  const timersRef = useRef([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout);
    };
  }, []);

  const frontProjectIndex = order[0];

  const sendFrontBehind = (dir = 1) => {
    if (isTransitioningRef.current) return;
    isTransitioningRef.current = true;

    const currentFront = order[0];
    setEjecting({ index: currentFront, dir });
    setIsDragging(false);
    setDragDx(0);

    // Phase 2: Move ejected card to back of stack so it animates behind all sheets
    const t1 = setTimeout(() => {
      setOrder((prev) => [...prev.slice(1), prev[0]]);
      setEjecting(null);
    }, 240);

    const t2 = setTimeout(() => {
      isTransitioningRef.current = false;
    }, 600);

    timersRef.current.push(t1, t2);
  };

  const bringBackToFront = () => {
    if (isTransitioningRef.current) return;
    isTransitioningRef.current = true;

    setOrder((prev) => [prev[prev.length - 1], ...prev.slice(0, -1)]);

    const t = setTimeout(() => {
      isTransitioningRef.current = false;
    }, 580);

    timersRef.current.push(t);
  };

  const handlePointerDown = (e) => {
    if (isTransitioningRef.current) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (e.target instanceof Element && e.target.closest('a, button')) return;

    dragRef.current = {
      armed: true,
      active: false,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      dx: 0,
    };
    suppressClickRef.current = false;
  };

  const handlePointerMove = (e) => {
    const d = dragRef.current;
    if (!d.armed || e.pointerId !== d.pointerId) return;

    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;

    if (!d.active) {
      // Allow normal vertical page scrolling if gesture is primarily vertical
      if (Math.abs(dy) > Math.abs(dx) * 1.3 && Math.abs(dy) > 8) {
        d.armed = false;
        return;
      }
      if (Math.abs(dx) > 6) {
        d.active = true;
        d.dx = dx;
        suppressClickRef.current = true;
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // Ignore if pointer capture is unavailable
        }
        setIsDragging(true);
        setDragDx(dx);
      }
      return;
    }

    d.dx = dx;
    setDragDx(dx);
  };

  const handlePointerEnd = (e) => {
    const d = dragRef.current;
    if (!d.armed || e.pointerId !== d.pointerId) return;

    const wasActive = d.active;
    const finalDx = d.dx;

    d.armed = false;
    d.active = false;
    d.pointerId = null;
    d.dx = 0;

    try {
      if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore
    }

    setIsDragging(false);

    if (wasActive && Math.abs(finalDx) >= DRAG_THRESHOLD_PX) {
      sendFrontBehind(finalDx > 0 ? 1 : -1);
    } else {
      setDragDx(0);
    }

    setTimeout(() => {
      suppressClickRef.current = false;
    }, 60);
  };

  return (
    <section
      id="projects"
      className="mx-auto max-w-[1380px] border-t border-[var(--rule-strong)] px-4 py-8 sm:px-8 sm:py-10"
    >
      {/* Section Header + Editorial Counter */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex-1">
          <SectionHeading>Featured Projects</SectionHeading>
        </div>
        <div className="font-mono-meta text-xs uppercase tracking-[0.16em] text-[var(--ink)] sm:pl-6">
          {String(frontProjectIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </div>
      </div>

      <p
        ref={hintRef}
        className="reveal-body mt-2 font-editorial text-sm italic text-[var(--ink-muted)]"
      >
        Click and drag (or double-tap and drag) the front paper left or right to move it behind the stack.
      </p>

      {/* Draggable Paper Stack Stage */}
      <div className="mt-6">
        <div
          className="relative mx-auto max-w-4xl pr-6 pb-12 sm:pr-20 sm:pb-14"
          aria-live="polite"
        >
          <div className="relative min-h-[430px] sm:min-h-[390px]">
            {FEATURED_PROJECTS.map((project, projectIdx) => {
              const stackPos = order.indexOf(projectIdx);
              const isFront = stackPos === 0;
              const isEjecting = ejecting?.index === projectIdx;

              let transform = 'translate3d(0, 0, 0) scale(1) rotate(0deg)';
              let opacity = 1;
              let zIndex = 20;

              if (isEjecting) {
                const exitX = ejecting.dir * (isSmall ? 210 : 320);
                const exitRot = ejecting.dir * 5;
                transform = `translate3d(${exitX}px, 10px, 0) scale(0.96) rotate(${exitRot}deg)`;
                opacity = 0.85;
                zIndex = 25;
              } else if (isFront && isDragging) {
                const rot = Math.max(-6, Math.min(6, dragDx * 0.025));
                transform = `translate3d(${dragDx}px, 0, 0) scale(1) rotate(${rot}deg)`;
                opacity = 1;
                zIndex = 25;
              } else if (!isFront) {
                const xStep = isSmall ? 4 : 12;
                const yStep = isSmall ? 6 : 8;
                const scaleStep = 0.02;
                transform = `translate3d(${stackPos * xStep}px, ${stackPos * yStep}px, 0) scale(${
                  1 - stackPos * scaleStep
                }) rotate(0deg)`;
                opacity = Math.max(0.45, 1 - stackPos * 0.09);
                zIndex = 20 - stackPos;
              }

              return (
                <article
                  key={project.name}
                  aria-hidden={!isFront}
                  onDragStart={(e) => e.preventDefault()}
                  onPointerDown={isFront ? handlePointerDown : undefined}
                  onPointerMove={isFront ? handlePointerMove : undefined}
                  onPointerUp={isFront ? handlePointerEnd : undefined}
                  onPointerCancel={isFront ? handlePointerEnd : undefined}
                  onClickCapture={(e) => {
                    if (suppressClickRef.current) {
                      e.preventDefault();
                      e.stopPropagation();
                    }
                  }}
                  style={{
                    transform,
                    opacity,
                    zIndex,
                    pointerEvents: isFront ? 'auto' : 'none',
                    touchAction: isFront ? 'pan-y' : 'auto',
                    transition:
                      isFront && isDragging
                        ? 'none'
                        : 'transform 540ms cubic-bezier(0.22, 1, 0.36, 1), opacity 540ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                  className={`stacked-deck-card absolute inset-0 flex flex-col justify-between border border-[var(--rule-strong)] bg-[var(--paper-alt)] p-5 sm:p-8 ${
                    isFront ? 'select-none cursor-grab active:cursor-grabbing' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-[var(--rule-soft)] pb-3 font-mono-meta text-[11px] uppercase tracking-widest text-[var(--ink-muted)]">
                      <span>Project {project.number}</span>
                      <span>{project.category}</span>
                    </div>

                    <h3
                      className="mt-4 font-display text-2xl font-medium tracking-tight text-[var(--ink)] transition-opacity duration-500 sm:text-4xl"
                      style={{ opacity: isFront ? 1 : 0.7 }}
                    >
                      {project.name}
                    </h3>
                    <p
                      className="mt-1 font-editorial text-sm italic text-[var(--ink-muted)] transition-opacity duration-500 sm:text-base"
                      style={{ opacity: isFront ? 1 : 0.65 }}
                    >
                      {project.subtitle}
                    </p>

                    <p
                      className="mt-4 max-w-2xl font-editorial text-base leading-relaxed text-[var(--ink)] transition-opacity duration-600"
                      style={{ opacity: isFront ? 1 : 0.6 }}
                    >
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[var(--rule-soft)] pt-4">
                    {project.tech.length > 0 && (
                      <div className="mb-4">
                        <p className="mb-2 font-mono-meta text-[10px] uppercase tracking-widest text-[var(--ink-subtle)]">
                          Technologies
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {project.tech.map((item, techIdx) => (
                            <span
                              key={item}
                              style={{
                                transitionDelay: isFront ? `${techIdx * 35}ms` : '0ms',
                              }}
                              className="border border-[var(--rule-soft)] bg-[var(--paper)] px-2 py-0.5 font-mono-meta text-[11px] text-[var(--ink)] transition-opacity duration-500"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-3">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          tabIndex={isFront ? 0 : -1}
                          className="btn-editorial inline-flex items-center gap-1.5 border border-[var(--rule-strong)] bg-[var(--ink)] px-4 py-2 font-mono-meta text-xs uppercase tracking-wider text-[var(--paper-alt)] transition-colors duration-300 hover:bg-transparent hover:text-[var(--ink)]"
                        >
                          <span className="btn-label">Live Demo</span>
                          <ArrowUpRight className="btn-arrow h-3.5 w-3.5" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          tabIndex={isFront ? 0 : -1}
                          className="btn-editorial inline-flex items-center gap-1.5 border border-[var(--rule-strong)] bg-[var(--paper-alt)] px-4 py-2 font-mono-meta text-xs uppercase tracking-wider text-[var(--ink)] transition-colors duration-300 hover:bg-[var(--ink)] hover:text-[var(--paper-alt)]"
                        >
                          <span className="btn-label">GitHub</span>
                          <ArrowUpRight className="btn-arrow h-3.5 w-3.5" />
                        </a>
                      )}
                      {!project.liveUrl && !project.githubUrl && project.statusNote && (
                        <span className="font-mono-meta text-[11px] uppercase tracking-wider text-[var(--ink-subtle)]">
                          {project.statusNote}
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Previous / Next Paper Stack Controls */}
        <div className="mx-auto mt-2 flex max-w-4xl items-center justify-between border-t border-[var(--rule-soft)] pt-4">
          <button
            type="button"
            onClick={bringBackToFront}
            aria-label="Bring previous project paper to front"
            className="btn-editorial inline-flex items-center gap-2 border border-[var(--rule-strong)] bg-[var(--paper-alt)] px-4 py-2 font-mono-meta text-xs uppercase tracking-wider text-[var(--ink)] transition-colors duration-300 hover:bg-[var(--ink)] hover:text-[var(--paper-alt)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="btn-label">Previous</span>
          </button>

          <span className="font-mono-meta text-xs uppercase tracking-[0.16em] text-[var(--ink-muted)]">
            {String(frontProjectIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>

          <button
            type="button"
            onClick={() => sendFrontBehind(1)}
            aria-label="Move current paper behind stack"
            className="btn-editorial inline-flex items-center gap-2 border border-[var(--rule-strong)] bg-[var(--ink)] px-4 py-2 font-mono-meta text-xs uppercase tracking-wider text-[var(--paper-alt)] transition-colors duration-300 hover:bg-transparent hover:text-[var(--ink)]"
          >
            <span className="btn-label">Next</span>
            <ArrowRight className="btn-arrow h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
