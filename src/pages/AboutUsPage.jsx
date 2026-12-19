import { useEffect, useRef } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { gsap, ScrollTrigger } from '@/utils/gsap';
import './AboutUsPage.css';

const BRAND_STORY_LINES = [
  "In 2024, Let's Scribble began with a blank notebook and a quiet wish.",
  'We wanted everyday stationery to feel warm, personal, and genuinely joyful.',
  'From tactile papers to gentle pastels, every piece is chosen with intention.',
  'Built for students, daydreamers, artists, and makers at every desk.',
];

function LeftPageLetter() {
  return (
    <div className="journal-page journal-page--left">
      <h2 className="journal-letter__heading">A little note from our founder</h2>

      <p className="journal-letter__salutation">Dear fellow daydreamer,</p>

      <div className="journal-letter__body">
        <p>
          In 2024, Let&apos;s Scribble began with a blank notebook, a handful of pens and a simple
          thought — why shouldn&apos;t the things we use every day bring us a little joy?
        </p>
        <p>
          I&apos;ve always loved the quiet excitement of opening a fresh notebook, the comfort of
          handwritten words and the endless possibilities of a blank page.
        </p>
        <p>
          That love became Let&apos;s Scribble, a little world dedicated to the beauty of everyday
          stationery.
        </p>
      </div>
    </div>
  );
}

function RightPageLetter() {
  return (
    <div className="journal-page journal-page--right">
      <div className="journal-letter__body">
        <p>
          What began as a small idea grew into a desire to make creativity accessible, affordable
          and personal.
        </p>
        <p>
          Today, every little treasure in our collection is thoughtfully chosen for students,
          artists, planners and anyone who finds happiness in creating.
        </p>
        <p>I hope Let&apos;s Scribble becomes a small part of your biggest dreams.</p>
        <p>After all, every beautiful story begins with a little scribble.</p>
      </div>

      <div className="journal-letter__signoff">
        <p className="journal-letter__closing">With love and a little ink,</p>
        <p className="journal-letter__signature">Alex</p>
        <p className="journal-letter__title">Founder, Let&apos;s Scribble.</p>
      </div>
    </div>
  );
}

export function AboutUsPage() {
  const reducedMotion = useReducedMotion();
  const storyHeroRef = useRef(null);
  const ribbonStageRef = useRef(null);
  const ribbonMainPathRef = useRef(null);
  const ribbonHighlightPathRef = useRef(null);
  const mottoRef = useRef(null);
  const storyColRef = useRef(null);
  const storyLineRefs = useRef([]);
  const scribbyRef = useRef(null);
  const portraitWrapRef = useRef(null);
  const sketchRef = useRef(null);
  const photoRef = useRef(null);
  const doodleRef = useRef(null);

  useEffect(() => {
    const heroEl = storyHeroRef.current;
    const ribbonMain = ribbonMainPathRef.current;
    const ribbonSheen = ribbonHighlightPathRef.current;
    const mottoEl = mottoRef.current;
    const storyColEl = storyColRef.current;
    const scribbyEl = scribbyRef.current;
    const portraitWrap = portraitWrapRef.current;
    const sketchEl = sketchRef.current;
    const photoEl = photoRef.current;
    const doodleEl = doodleRef.current;
    const lines = storyLineRefs.current.filter(Boolean);

    if (
      !heroEl ||
      !ribbonMain ||
      !ribbonSheen ||
      !mottoEl ||
      !storyColEl ||
      !scribbyEl ||
      !portraitWrap ||
      !sketchEl ||
      !photoEl ||
      !doodleEl ||
      lines.length === 0
    ) {
      return undefined;
    }

    if (reducedMotion) {
      gsap.set(mottoEl, { autoAlpha: 1, y: 0 });
      gsap.set(lines, { clipPath: 'inset(0 0% 0 0)', autoAlpha: 1 });
      gsap.set(sketchEl, { autoAlpha: 0 });
      gsap.set(photoEl, { autoAlpha: 1 });
      gsap.set([scribbyEl, doodleEl], { autoAlpha: 0 });
      gsap.set([ribbonMain, ribbonSheen], { opacity: 0.28, strokeDashoffset: 0 });
      return undefined;
    }

    let ctx;
    try {
      ctx = gsap.context(() => {
        const isMobile = window.innerWidth <= 860;
        const ribbonLen = ribbonMain.getTotalLength();

        // Initial states
        gsap.set([ribbonMain, ribbonSheen], {
          strokeDasharray: `${ribbonLen} ${ribbonLen * 2}`,
          strokeDashoffset: ribbonLen,
          autoAlpha: 1,
        });
        gsap.set(mottoEl, { autoAlpha: 0, y: 12 });
        gsap.set(lines, { clipPath: 'inset(0 100% 0 0)' });
        gsap.set(sketchEl, { clipPath: 'inset(0 0 100% 0)', autoAlpha: 1 });
        gsap.set(photoEl, { autoAlpha: 0 });
        gsap.set([scribbyEl, doodleEl], { autoAlpha: 0 });

        const playScribbyStory = () => {
          const colRect = storyColEl.getBoundingClientRect();
          const lineMeasures = lines.map((el) => {
            const r = el.getBoundingClientRect();
            return {
              el,
              left: r.left - colRect.left,
              right: r.right - colRect.left,
              top: r.top - colRect.top + r.height * 0.5,
            };
          });

          const storyTl = gsap.timeline();
          if (lineMeasures.length === 0) return storyTl;

          storyTl.fromTo(
            scribbyEl,
            {
              x: Math.max(-18, lineMeasures[0].left - 18),
              y: lineMeasures[0].top,
              autoAlpha: 0,
              rotation: -10,
            },
            {
              autoAlpha: 1,
              duration: 0.22,
              ease: 'power2.out',
            }
          );

          lineMeasures.forEach((m, idx) => {
            const sweepDur = isMobile ? 0.52 : 0.46;
            if (idx > 0) {
              storyTl.to(scribbyEl, {
                x: m.left,
                y: m.top,
                rotation: -12,
                duration: 0.16,
                ease: 'power2.inOut',
              });
            }
            storyTl.to(
              m.el,
              {
                clipPath: 'inset(0 0% 0 0)',
                duration: sweepDur,
                ease: 'none',
              },
              '>'
            );
            storyTl.to(
              scribbyEl,
              {
                x: m.right + 6,
                y: m.top,
                rotation: -5,
                duration: sweepDur,
                ease: 'none',
              },
              '<'
            );
          });

          // Exit Scribby gracefully after finishing
          const last = lineMeasures[lineMeasures.length - 1];
          storyTl.to(scribbyEl, {
            x: last.right + 56,
            y: last.top - 16,
            rotation: 10,
            autoAlpha: 0,
            duration: 0.42,
            ease: 'power2.in',
          });

          return storyTl;
        };

        const playDoodlePortrait = () => {
          const pw = portraitWrap.clientWidth || 300;
          const ph = portraitWrap.clientHeight || 376;

          const drawTl = gsap.timeline();
          drawTl.fromTo(
            doodleEl,
            { x: pw * 0.18, y: ph * 0.08, autoAlpha: 0, rotation: -6 },
            { autoAlpha: 1, duration: 0.24, ease: 'power2.out' }
          );

          // Progressive sketch reveal top-to-bottom as Doodle traces zigzag strokes across portrait
          drawTl.to(
            sketchEl,
            {
              clipPath: 'inset(0 0 0% 0)',
              duration: 1.75,
              ease: 'power1.inOut',
            },
            0.15
          );

          const passes = [
            { x: pw * 0.78, y: ph * 0.18, r: 6 },
            { x: pw * 0.2, y: ph * 0.36, r: -8 },
            { x: pw * 0.82, y: ph * 0.56, r: 6 },
            { x: pw * 0.24, y: ph * 0.78, r: -7 },
            { x: pw * 0.72, y: ph * 0.9, r: 5 },
          ];
          passes.forEach((p, idx) => {
            drawTl.to(
              doodleEl,
              {
                x: p.x,
                y: p.y,
                rotation: p.r,
                duration: 0.35,
                ease: 'sine.inOut',
              },
              0.15 + idx * 0.35
            );
          });

          // Smooth crossfade from completed sketch to founder photograph
          drawTl.to(
            photoEl,
            {
              autoAlpha: 1,
              duration: 0.7,
              ease: 'power2.out',
            },
            '>-0.05'
          );
          drawTl.to(
            sketchEl,
            {
              autoAlpha: 0,
              duration: 0.7,
              ease: 'power2.out',
            },
            '<'
          );

          // Exit Doodle gracefully towards right
          drawTl.to(
            doodleEl,
            {
              x: pw + 46,
              y: ph * 0.84,
              rotation: 12,
              autoAlpha: 0,
              duration: 0.45,
              ease: 'power2.in',
            },
            '<-0.15'
          );

          return drawTl;
        };

        // 1. One-shot motto reveal & one-shot mascot choreography (never restarted on ribbon loops)
        gsap.to(mottoEl, {
          autoAlpha: 1,
          y: 0,
          duration: 0.55,
          delay: 0.85,
          ease: 'power2.out',
        });

        gsap.delayedCall(2.65, () => {
          if (isMobile) {
            playDoodlePortrait();
            ScrollTrigger.create({
              trigger: storyColEl,
              start: 'top 84%',
              once: true,
              onEnter: () => playScribbyStory(),
            });
          } else {
            playScribbyStory();
            playDoodlePortrait();
          }
        });

        // 2. Seamlessly looping cranberry ribbon sequence (enter & heart -> 2s hold -> exit right -> 1s pause)
        const ribbonLoopTl = gsap.timeline({
          repeat: -1,
          repeatDelay: 1,
        });
        ribbonLoopTl
          .fromTo(
            [ribbonMain, ribbonSheen],
            { strokeDashoffset: ribbonLen },
            { strokeDashoffset: 0, duration: 1.15, ease: 'power2.inOut' }
          )
          .to({}, { duration: 2 })
          .to([ribbonMain, ribbonSheen], {
            strokeDashoffset: -ribbonLen,
            duration: 1.15,
            ease: 'power2.inOut',
          });

        // Pause the looping ribbon whenever its stage scrolls out of the viewport
        if (ribbonStageRef.current) {
          ScrollTrigger.create({
            trigger: ribbonStageRef.current,
            start: 'top bottom',
            end: 'bottom top',
            onEnter: () => ribbonLoopTl.play(),
            onEnterBack: () => ribbonLoopTl.play(),
            onLeave: () => ribbonLoopTl.pause(),
            onLeaveBack: () => ribbonLoopTl.pause(),
          });
        }
      }, storyHeroRef);
    } catch {
      // Accessibility fallback: ensure content & photo always stay visible if animations fail
      gsap.set(mottoEl, { autoAlpha: 1, y: 0 });
      gsap.set(lines, { clipPath: 'inset(0 0% 0 0)', autoAlpha: 1 });
      gsap.set(sketchEl, { autoAlpha: 0 });
      gsap.set(photoEl, { autoAlpha: 1 });
      gsap.set([scribbyEl, doodleEl], { autoAlpha: 0 });
    }

    return () => {
      if (ctx) ctx.revert();
    };
  }, [reducedMotion]);

  return (
    <article className="about-page" aria-label="About Us — Story & Founder's Letter">
      {/* Section 1: Cranberry Ribbon Heart Intro + Brand Story & Founder Portrait */}
      <section ref={storyHeroRef} className="about-story-hero">
        <div ref={ribbonStageRef} className="about-ribbon-stage">
          <svg
            className="about-ribbon-svg"
            viewBox="0 0 960 210"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="cranberryRibbonMain" x1="0%" y1="50%" x2="100%" y2="50%">
                <stop offset="0%" stopColor="#750E1B" />
                <stop offset="28%" stopColor="#A91729" />
                <stop offset="50%" stopColor="#C8283B" />
                <stop offset="74%" stopColor="#941322" />
                <stop offset="100%" stopColor="#6D0C18" />
              </linearGradient>
              <linearGradient id="cranberryRibbonSheen" x1="20%" y1="0%" x2="80%" y2="100%">
                <stop offset="0%" stopColor="#E46B78" stopOpacity="0.45" />
                <stop offset="50%" stopColor="#F5A7B0" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#B82234" stopOpacity="0.3" />
              </linearGradient>
            </defs>

            {/* Continuous cranberry satin path: enters left -> crosses into centered heart -> unravels & exits right */}
            <path
              ref={ribbonMainPathRef}
              d="M -20 144 C 130 138 265 162 405 148 C 468 140 525 106 534 66 C 542 32 504 20 480 56 C 456 20 418 32 426 66 C 435 106 492 140 555 148 C 695 162 830 138 980 144"
              stroke="url(#cranberryRibbonMain)"
              strokeWidth="12"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              ref={ribbonHighlightPathRef}
              d="M -20 144 C 130 138 265 162 405 148 C 468 140 525 106 534 66 C 542 32 504 20 480 56 C 456 20 418 32 426 66 C 435 106 492 140 555 148 C 695 162 830 138 980 144"
              stroke="url(#cranberryRibbonSheen)"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <h1 ref={mottoRef} className="about-ribbon-motto">
            Every story begins with a scribble.
          </h1>
        </div>

        <div className="about-showcase-container">
          <div className="about-showcase-grid">
            {/* LEFT (Desktop) / BOTTOM (Mobile): Brand Story lines revealed left-to-right by Scribby */}
            <div ref={storyColRef} className="about-story-col">
              <p className="about-story__eyebrow">THE STORY BEHIND LET&apos;S SCRIBBLE.</p>
              <h2 className="about-story__heading">Quiet craft, made for everyday joy.</h2>

              <div className="about-story__lines">
                {BRAND_STORY_LINES.map((line, index) => (
                  <p key={line} className="about-story__paragraph">
                    <span
                      ref={(el) => {
                        storyLineRefs.current[index] = el;
                      }}
                      className="about-reveal-line"
                    >
                      {line}
                    </span>
                  </p>
                ))}
              </div>

              <img
                ref={scribbyRef}
                src="/images/hero/scribby-leaning.png"
                alt=""
                className="about-mascot about-mascot--scribby"
                aria-hidden="true"
                draggable="false"
              />
            </div>

            {/* RIGHT (Desktop) / TOP (Mobile): Founder Portrait Sketch -> Photo crossfade drawn by Doodle */}
            <div className="about-portrait-col">
              <div ref={portraitWrapRef} className="founder-portrait-frame">
                <img
                  ref={sketchRef}
                  src="/images/about/founder-sketch.png"
                  alt=""
                  className="founder-portrait__sketch"
                  aria-hidden="true"
                  draggable="false"
                />
                <img
                  ref={photoRef}
                  src="/images/about/founder-portrait.jpg"
                  alt="Alex, founder of Let's Scribble"
                  className="founder-portrait__photo"
                  draggable="false"
                />
                <img
                  ref={doodleRef}
                  src="/images/hero/doodle-walking.png"
                  alt=""
                  className="about-mascot about-mascot--doodle"
                  aria-hidden="true"
                  draggable="false"
                />
              </div>
              <p className="founder-portrait__caption">Alex — Founder, Let&apos;s Scribble.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Preserved Open Two-Page Founder's Letter */}
      <section className="about-journal-page" aria-label="Founder's Letter">
        {/* Desktop & Wide Tablet: Open two-page photographed journal */}
        <div className="journal-spread-wrapper">
          <div className="journal-canvas">
            <img
              src="/images/about/journal-scene.webp"
              alt="An open cream-coloured journal resting on a warm wooden surface beside a dried cream rose, framed by blush and ivory linen"
              className="journal-canvas__bg"
            />

            <div className="journal-pages-overlay">
              <LeftPageLetter />
              <RightPageLetter />
            </div>
          </div>
        </div>

        {/* Narrow Tablet & Mobile: Readable vertically stacked journal sheets */}
        <div className="journal-mobile-stack">
          <div className="journal-mobile-banner" aria-hidden="true">
            <img src="/images/about/journal-scene.webp" alt="" />
          </div>

          <div className="journal-mobile-sheets">
            <div className="journal-mobile-sheet">
              <LeftPageLetter />
            </div>
            <div className="journal-mobile-sheet">
              <RightPageLetter />
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
