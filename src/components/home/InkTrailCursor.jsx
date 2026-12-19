import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import './InkTrailCursor.css';

const TRAIL_MAX_POINTS = 28;
const TRAIL_TTL_MS = 650; // Smoothly fades out within 0.5–0.8s
const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, select, textarea, label, .atelier-item';

export function InkTrailCursor({ active = true }) {
  const reducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);

  const cursorRef = useRef(null);
  const svgTrailRef = useRef(null);
  const posRef = useRef({ x: -100, y: -100 });
  const pointsRef = useRef([]);
  const rafRef = useRef(0);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const hasTouch = () =>
      (typeof navigator !== 'undefined' && navigator.maxTouchPoints > 0) ||
      !finePointer.matches;
    const sync = () => setEnabled(active && !hasTouch() && !reducedMotion);
    sync();
    finePointer.addEventListener('change', sync);
    return () => finePointer.removeEventListener('change', sync);
  }, [active, reducedMotion]);

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove('is-atelier-cursor-hidden');
      return undefined;
    }

    document.body.classList.add('is-atelier-cursor-hidden');

    const handleMove = (event) => {
      if (event.pointerType === 'touch') {
        setVisible(false);
        return;
      }

      const { clientX, clientY, target } = event;
      posRef.current = { x: clientX, y: clientY };
      setVisible(true);

      const isInteractive = Boolean(
        target instanceof Element && target.closest(INTERACTIVE_SELECTOR)
      );
      setHoveringInteractive(isInteractive);

      const now = performance.now();
      const pts = pointsRef.current;
      const last = pts[pts.length - 1];
      const dist = last ? Math.hypot(clientX - last.x, clientY - last.y) : 999;
      if (dist >= 2) {
        // Subdivide fast pointer sweeps into tiny segments for smooth flowing scribble curves
        if (last && dist > 14 && now - last.t < 90) {
          const steps = Math.min(6, Math.floor(dist / 10));
          for (let s = 1; s < steps; s += 1) {
            const k = s / steps;
            pts.push({
              x: last.x + (clientX - last.x) * k,
              y: last.y + (clientY - last.y) * k,
              t: last.t + (now - last.t) * k,
            });
          }
        }
        pts.push({ x: clientX, y: clientY, t: now });
        while (pts.length > TRAIL_MAX_POINTS) {
          pts.shift();
        }
      }
    };

    const handleLeave = () => {
      setVisible(false);
      setHoveringInteractive(false);
    };

    const tick = () => {
      if (cursorRef.current) {
        const { x, y } = posRef.current;
        cursorRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }

      const now = performance.now();
      pointsRef.current = pointsRef.current.filter((pt) => now - pt.t < TRAIL_TTL_MS);

      const svg = svgTrailRef.current;
      if (svg) {
        const pts = pointsRef.current;
        let pathMarkup = '';
        for (let i = 1; i < pts.length; i += 1) {
          const p0 = pts[i - 1];
          const p1 = pts[i];
          const ageRatio = Math.max(0, 1 - (now - p1.t) / TRAIL_TTL_MS);
          const opacity = (ageRatio * ageRatio * 0.56).toFixed(3);
          const width = (0.55 + ageRatio * 1.15).toFixed(2);
          pathMarkup += `<line x1="${p0.x.toFixed(1)}" y1="${p0.y.toFixed(1)}" x2="${p1.x.toFixed(1)}" y2="${p1.y.toFixed(1)}" stroke="#4B2F24" stroke-opacity="${opacity}" stroke-width="${width}" stroke-linecap="round" />`;
        }
        if (svg.innerHTML !== pathMarkup) {
          svg.innerHTML = pathMarkup;
        }
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    rafRef.current = window.requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove('is-atelier-cursor-hidden');
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      window.cancelAnimationFrame(rafRef.current);
    };
  }, [enabled]);

  if (!enabled) {
    return null;
  }

  return (
    <div
      className={`ink-cursor-layer ${visible ? 'is-visible' : ''}`}
      aria-hidden="true"
    >
      <svg ref={svgTrailRef} className="ink-cursor-trail" width="100%" height="100%" />

      <div
        ref={cursorRef}
        className={`ink-cursor-pencil ${hoveringInteractive ? 'is-hovering' : ''}`}
      >
        <span className="ink-cursor-ring" />
        {/* Miniature elegant sage, natural wood & cocoa pencil; nib anchored cleanly at (0,0) */}
        <svg
          className="ink-cursor-pencil__svg"
          width="26"
          height="26"
          viewBox="0 0 28 28"
          fill="none"
        >
          {/* Cocoa graphite nib point right at pointer (0,0) */}
          <path d="M0.4 0.4 L5.4 2.7 L2.7 5.4 Z" fill="#4B2F24" />
          {/* Warm natural wood sharpened cone */}
          <path d="M5.4 2.7 L8.6 4.2 L4.2 8.6 L2.7 5.4 Z" fill="#E3C7AA" />
          {/* Sage matte lacquered pencil barrel */}
          <path
            d="M8.6 4.2 L22.2 17.8 L17.8 22.2 L4.2 8.6 Z"
            fill="#B7C1B1"
            stroke="#4B2F24"
            strokeWidth="0.88"
            strokeLinejoin="round"
          />
          {/* Subtle highlight grain on barrel */}
          <line
            x1="7.2"
            y1="5.8"
            x2="19.6"
            y2="18.2"
            stroke="#DCE4D7"
            strokeWidth="0.7"
            strokeLinecap="round"
          />
          {/* Parchment ferrule */}
          <path
            d="M21.8 17.4 L23.5 19.1 L19.1 23.5 L17.4 21.8 Z"
            fill="#E2D6C9"
            stroke="#4B2F24"
            strokeWidth="0.82"
          />
          {/* Cocoa eraser cap */}
          <path
            d="M23.4 19 L25.5 21.1 C26.3 21.9 26.3 23.3 25.5 24.1 L24.1 25.5 C23.3 26.3 21.9 26.3 21.1 25.5 L19 23.4 Z"
            fill="#C9A3A3"
            stroke="#4B2F24"
            strokeWidth="0.85"
          />
        </svg>
      </div>
    </div>
  );
}
