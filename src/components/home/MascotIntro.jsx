import { useCallback, useEffect, useRef } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { gsap } from '@/utils/gsap';
import './MascotIntro.css';

let introPlayedOnCurrentLoad = false;

export function hasSeenIntroThisSession() {
  return introPlayedOnCurrentLoad;
}

export function markIntroSeenThisSession() {
  introPlayedOnCurrentLoad = true;
}

export function MascotIntro({ isOpen, onRevealHero, onComplete }) {
  const reducedMotion = useReducedMotion();
  const rootRef = useRef(null);
  const scribbyRef = useRef(null);
  const doodleRef = useRef(null);
  const promptRef = useRef(null);
  const handClaspRef = useRef(null);
  const previewsRef = useRef([]);
  const tlRef = useRef(null);

  const finishIntro = useCallback(() => {
    markIntroSeenThisSession();
    onRevealHero?.();
    onComplete?.();
  }, [onRevealHero, onComplete]);

  const handleSkip = useCallback(() => {
    if (tlRef.current) {
      tlRef.current.kill();
    }
    if (!rootRef.current) {
      finishIntro();
      return;
    }
    markIntroSeenThisSession();
    onRevealHero?.();
    gsap.to(rootRef.current, {
      autoAlpha: 0,
      duration: 0.35,
      ease: 'power2.out',
      onComplete: () => {
        onComplete?.();
      },
    });
  }, [finishIntro, onRevealHero, onComplete]);

  useEffect(() => {
    if (!isOpen) return undefined;

    if (reducedMotion) {
      finishIntro();
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const ctx = gsap.context(() => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const isCompact = vw < 768;

      gsap.set(previewsRef.current, { autoAlpha: 0, scale: 0.82, y: 14 });
      gsap.set(promptRef.current, { autoAlpha: 0, y: 12 });
      gsap.set(handClaspRef.current, { autoAlpha: 0, scale: 0.65 });

      const meetOffset = isCompact ? 54 : 84;
      const spreadX = isCompact ? Math.min(vw * 0.28, 118) : Math.min(vw * 0.24, 240);
      const spreadY = isCompact ? -48 : -32;
      const exitX = vw * 0.56 + 150;
      const exitY = vh * 0.56 + 150;

      gsap.set(scribbyRef.current, {
        x: -meetOffset - 36,
        y: -(vh * 0.44),
        rotation: -8,
        autoAlpha: 0,
      });
      gsap.set(doodleRef.current, {
        x: meetOffset + 36,
        y: vh * 0.44,
        rotation: 8,
        autoAlpha: 0,
      });

      const tl = gsap.timeline({
        defaults: { ease: 'power2.inOut' },
        onComplete: () => {
          document.body.style.overflow = previousOverflow;
          finishIntro();
        },
      });
      tlRef.current = tl;

      // Scene 1 — Arrival
      tl.to(
        scribbyRef.current,
        { y: -12, rotation: -4, autoAlpha: 1, duration: 0.85, ease: 'power3.out' },
        0.05
      )
        .to(
          doodleRef.current,
          { y: 10, rotation: 4, autoAlpha: 1, duration: 0.85, ease: 'power3.out' },
          0.1
        )
        .to(
          promptRef.current,
          { autoAlpha: 1, y: 0, duration: 0.55, ease: 'power2.out' },
          0.45
        );

      // Scene 2 — Creative Partnership (curved glide separation without artificial trails)
      tl.to(
        scribbyRef.current,
        { x: -meetOffset, y: 0, rotation: 6, duration: 0.36, ease: 'power2.inOut' },
        1.05
      )
        .to(
          doodleRef.current,
          { x: meetOffset, y: 0, rotation: -6, duration: 0.36, ease: 'power2.inOut' },
          1.05
        )
        .to(
          handClaspRef.current,
          { autoAlpha: 1, scale: 1.08, duration: 0.2, ease: 'power2.out' },
          1.34
        )
        .to(
          [promptRef.current, handClaspRef.current],
          { autoAlpha: 0, y: -8, duration: 0.25 },
          1.56
        )
        .to(
          scribbyRef.current,
          {
            duration: 0.72,
            rotation: -14,
            ease: 'power2.inOut',
            motionPath: {
              path: [
                { x: -meetOffset - spreadX * 0.45, y: spreadY * 1.45 },
                { x: -spreadX, y: spreadY },
              ],
              curviness: 1.4,
            },
          },
          1.62
        )
        .to(
          doodleRef.current,
          {
            duration: 0.72,
            rotation: 12,
            ease: 'power2.inOut',
            motionPath: {
              path: [
                { x: meetOffset + spreadX * 0.45, y: isCompact ? 76 : 64 },
                { x: spreadX, y: isCompact ? 42 : -22 },
              ],
              curviness: 1.4,
            },
          },
          1.62
        );

      // Scene 3 — Actual stationery products reveal smoothly through fade & scale
      tl.to(
        previewsRef.current,
        {
          autoAlpha: 1,
          scale: 1,
          y: 0,
          duration: 0.62,
          stagger: 0.1,
          ease: 'power3.out',
        },
        2.25
      ).call(() => onRevealHero?.(), [], 2.95);

      // Scene 4 — Graceful mascot exit into The Floating Atelier
      tl.to(
        previewsRef.current,
        { autoAlpha: 0, scale: 1.08, duration: 0.42, ease: 'power2.in' },
        3.55
      )
        .to(
          scribbyRef.current,
          {
            x: -exitX,
            y: -exitY * 0.72,
            rotation: -26,
            autoAlpha: 0,
            duration: 0.56,
            ease: 'power2.in',
          },
          3.52
        )
        .to(
          doodleRef.current,
          {
            x: exitX,
            y: exitY * 0.72,
            rotation: 24,
            autoAlpha: 0,
            duration: 0.56,
            ease: 'power2.in',
          },
          3.52
        )
        .to(
          rootRef.current,
          { autoAlpha: 0, duration: 0.45, ease: 'power2.out' },
          3.85
        );
    }, rootRef);

    return () => {
      document.body.style.overflow = previousOverflow;
      ctx.revert();
    };
  }, [isOpen, reducedMotion, finishIntro, onRevealHero]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      ref={rootRef}
      className="mascot-intro"
      role="dialog"
      aria-label="Let's Scribble animated introduction"
    >
      <button type="button" className="mascot-intro__skip" onClick={handleSkip}>
        Skip Intro
      </button>

      {/* Scene 3: Direct stationery product fades without outline sketches */}
      <div className="mascot-intro__morph-stage" aria-hidden="true">
        <div className="mascot-intro__morph-slot mascot-intro__morph-slot--notebook">
          <img
            ref={(el) => {
              previewsRef.current[0] = el;
            }}
            src="/images/hero/sage-notebook.png"
            alt=""
            className="mascot-intro__preview-img"
          />
        </div>

        <div className="mascot-intro__morph-slot mascot-intro__morph-slot--pen">
          <img
            ref={(el) => {
              previewsRef.current[1] = el;
            }}
            src="/images/hero/champagne-pen.png"
            alt=""
            className="mascot-intro__preview-img mascot-intro__preview-img--pen"
          />
        </div>

        <div className="mascot-intro__morph-slot mascot-intro__morph-slot--sticky">
          <img
            ref={(el) => {
              previewsRef.current[2] = el;
            }}
            src="/images/hero/curled-sticky.png"
            alt=""
            className="mascot-intro__preview-img"
          />
        </div>

        <div className="mascot-intro__morph-slot mascot-intro__morph-slot--washi">
          <img
            ref={(el) => {
              previewsRef.current[3] = el;
            }}
            src="/images/hero/washi-tape.png"
            alt=""
            className="mascot-intro__preview-img"
          />
        </div>
      </div>

      {/* Scene 1 & 2 Copy */}
      <div className="mascot-intro__center">
        <p ref={promptRef} className="mascot-intro__prompt">
          Shall we scribble?
        </p>
        <div ref={handClaspRef} className="mascot-intro__spark" aria-hidden="true">
          <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
            <path
              d="M13 2 L15 10.5 L23.5 13 L15 15.5 L13 24 L11 15.5 L2.5 13 L11 10.5 Z"
              fill="#C9A3A3"
            />
          </svg>
        </div>
      </div>

      {/* Mascots */}
      <img
        ref={scribbyRef}
        src="/images/hero/scribby.png"
        alt="Scribby pencil companion"
        className="mascot-intro__character mascot-intro__character--scribby"
      />
      <img
        ref={doodleRef}
        src="/images/hero/doodle.png"
        alt="Doodle pencil companion"
        className="mascot-intro__character mascot-intro__character--doodle"
      />
    </div>
  );
}
