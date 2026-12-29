import { useEffect, useRef } from 'react';

const STEP_COOLDOWN_MS = 1100;
const SCROLL_DURATION_MS = 900;

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function useControlledScroll(enabled = true) {
  const rafRef = useRef(null);
  const lastStepRef = useRef(0);
  const touchStartYRef = useRef(null);

  useEffect(() => {
    if (!enabled) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const animateTo = (targetY) => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);

      const startY = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const clampedTarget = Math.max(0, Math.min(maxScroll, targetY));
      const distance = clampedTarget - startY;

      if (Math.abs(distance) < 2) return;

      const startTime = performance.now();

      const step = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / SCROLL_DURATION_MS);
        const eased = easeInOutCubic(progress);
        window.scrollTo(0, startY + distance * eased);

        if (progress < 1) {
          rafRef.current = requestAnimationFrame(step);
        } else {
          rafRef.current = null;
        }
      };

      rafRef.current = requestAnimationFrame(step);
    };

    const getNextTarget = (direction) => {
      const currentY = window.scrollY;
      const vh = window.innerHeight;

      // Inside sticky #projects section, step smoothly in ~0.55vh increments
      const projectsEl = document.getElementById('projects');
      if (projectsEl) {
        const rect = projectsEl.getBoundingClientRect();
        const top = rect.top + currentY;
        const bottom = top + projectsEl.offsetHeight;
        if (currentY >= top - 20 && currentY <= bottom - vh + 20) {
          const stepSize = Math.round(vh * 0.55);
          const candidate = currentY + direction * stepSize;
          if (direction > 0 && candidate < bottom - vh + 10) return candidate;
          if (direction < 0 && candidate > top - 10) return candidate;
        }
      }

      const anchors = Array.from(
        document.querySelectorAll('section[id], footer[id]')
      ).map((el) => Math.max(0, el.getBoundingClientRect().top + currentY - 56));

      if (direction > 0) {
        const next = anchors.find((y) => y > currentY + 24);
        return next !== undefined ? next : document.documentElement.scrollHeight - vh;
      } else {
        const prev = [...anchors].reverse().find((y) => y < currentY - 24);
        return prev !== undefined ? prev : 0;
      }
    };

    const triggerStep = (direction) => {
      const now = performance.now();
      if (now - lastStepRef.current < STEP_COOLDOWN_MS) return;
      lastStepRef.current = now;
      animateTo(getNextTarget(direction));
    };

    const isBlockedContext = (target) => {
      if (document.querySelector('[role="dialog"]')) return true;
      if (target instanceof Element && target.closest('input, textarea, select, [data-horizontal-scroll]')) {
        return true;
      }
      return false;
    };

    const onWheel = (e) => {
      if (isBlockedContext(e.target)) return;
      if (Math.abs(e.deltaY) < 8) return;
      e.preventDefault();
      triggerStep(e.deltaY > 0 ? 1 : -1);
    };

    const onKeyDown = (e) => {
      if (isBlockedContext(e.target)) return;
      if (e.key === 'ArrowDown' || e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey)) {
        e.preventDefault();
        triggerStep(1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp' || (e.key === ' ' && e.shiftKey)) {
        e.preventDefault();
        triggerStep(-1);
      }
    };

    const onTouchStart = (e) => {
      if (e.touches.length === 1) {
        touchStartYRef.current = e.touches[0].clientY;
      }
    };

    const onTouchEnd = (e) => {
      if (touchStartYRef.current === null || isBlockedContext(e.target)) return;
      const endY = e.changedTouches[0]?.clientY;
      if (typeof endY !== 'number') return;
      const deltaY = touchStartYRef.current - endY;
      touchStartYRef.current = null;
      if (Math.abs(deltaY) > 42) {
        triggerStep(deltaY > 0 ? 1 : -1);
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [enabled]);
}
