import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ShortCursiveUnderline } from '@/components/home/HandwrittenAccents';
import { ProductLayerSlot } from '@/components/home/ProductLayerSlot';
import { Container } from '@/components/ui/Container';
import { STAIRCASE_FINALE, STAIRCASE_STAGES } from '@/data/staircaseStages';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { gsap, ScrollTrigger } from '@/utils/gsap';
import './StaircaseShowcase.css';

// Midpoints of each crossfade out of total timeline duration 2.56 (3 stages + finale)
function getActiveStageFromProgress(progress) {
  if (progress < 0.184) return 0; // ~0.47 / 2.56 -> Notebooks
  if (progress < 0.473) return 1; // ~1.21 / 2.56 -> Art Supplies
  if (progress < 0.762) return 2; // ~1.95 / 2.56 -> Desk Essentials
  return 3; // Final Reveal
}

function getHeaderHeight() {
  const header = document.querySelector('.site-header');
  return header ? Math.round(header.getBoundingClientRect().height) : 76;
}

function StageCopy({ stage, HeadingTag, isInteractive = true }) {
  return (
    <>
      <div className="stair-heading-wrap">
        <HeadingTag className="stair-heading">
          <span className="stair-heading__serif">{stage.serifPart}</span>{' '}
          <span className="stair-heading__script-wrap">
            <span className="stair-heading__script">{stage.scriptPart}</span>
          </span>
        </HeadingTag>
      </div>

      <p className="stair-quote">{stage.quote}</p>

      <div className="stair-link-group">
        <Link
          to={stage.linkTo}
          className="stair-link"
          tabIndex={isInteractive ? 0 : -1}
        >
          <span>{stage.linkLabel}</span>
          <ArrowRight size={18} strokeWidth={1.35} className="stair-link__arrow" aria-hidden="true" />
        </Link>
        <ShortCursiveUnderline className="stair-link__underline" />
      </div>
    </>
  );
}

export function StaircaseShowcase() {
  const reducedMotion = useReducedMotion();
  const stageRef = useRef(null);
  const monolithRef = useRef(null);
  const stepRefs = useRef([]);
  const productRefs = useRef([]);
  const copyRefs = useRef([]);
  const finaleRef = useRef(null);

  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    if (reducedMotion || !stageRef.current || !monolithRef.current) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const monolith = monolithRef.current;
      const steps = stepRefs.current;
      const products = productRefs.current;
      const copies = copyRefs.current;
      const finale = finaleRef.current;

      const stageStyles = getComputedStyle(stageRef.current);
      const stepDx = parseFloat(stageStyles.getPropertyValue('--step-dx')) || 56;
      const stepRise = parseFloat(stageStyles.getPropertyValue('--step-rise')) || 72;

      // Initial state: full 3-step staircase visible, ONLY Step 01 notebooks & copy active
      gsap.set(monolith, { x: 0, y: 0 });
      gsap.set(steps, { autoAlpha: 1 });
      gsap.set(products[0], { autoAlpha: 1, y: 0 });
      gsap.set(copies[0], { autoAlpha: 1, y: 0 });

      for (let i = 1; i < STAIRCASE_STAGES.length; i += 1) {
        gsap.set(products[i], { autoAlpha: 0, y: 14 });
        gsap.set(copies[i], { autoAlpha: 0, y: 14 });
      }

      gsap.set(finale, { autoAlpha: 0, y: 18 });

      const tl = gsap.timeline({
        defaults: { ease: 'power1.inOut' },
        scrollTrigger: {
          trigger: stageRef.current,
          start: () => `top ${getHeaderHeight()}px`,
          end: () => `+=${Math.round(window.innerHeight * 2.8)}`,
          pin: true,
          pinSpacing: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const nextStage = getActiveStageFromProgress(self.progress);
            setActiveStage((prev) => (prev === nextStage ? prev : nextStage));
          },
        },
      });

      // Immediate subtle response on first scroll movement (0.00 -> 0.28)
      tl.to(monolith, { x: -4, y: -3, duration: 0.28, ease: 'none' }, 0);

      // Step transitions: 0 -> 1 (Notebooks -> Art Supplies), 1 -> 2 (Art Supplies -> Desk Essentials)
      const transitionStarts = [0.28, 1.02];

      transitionStarts.forEach((startAt, idx) => {
        const targetX = -(idx + 1) * stepDx;
        const targetY = -(idx + 1) * stepRise;

        tl.to(monolith, { x: targetX, y: targetY, duration: 0.38 }, startAt)
          .to(steps[idx], { autoAlpha: 0, duration: 0.34 }, startAt + 0.04)
          .to(products[idx], { autoAlpha: 0, y: -12, duration: 0.24 }, startAt)
          .to(copies[idx], { autoAlpha: 0, y: -12, duration: 0.17 }, startAt)
          .to(products[idx + 1], { autoAlpha: 1, y: 0, duration: 0.28 }, startAt + 0.1)
          .to(copies[idx + 1], { autoAlpha: 1, y: 0, duration: 0.2 }, startAt + 0.2);
      });

      // Step 03 (index 2) -> Final Editorial Reveal (1.76 -> 2.56)
      tl.to(
        monolith,
        {
          x: -2.5 * stepDx,
          y: -2.5 * stepRise,
          duration: 0.38,
        },
        1.76
      )
        .to(steps[2], { autoAlpha: 0, duration: 0.34 }, 1.78)
        .to(products[2], { autoAlpha: 0, y: -12, duration: 0.24 }, 1.76)
        .to(copies[2], { autoAlpha: 0, y: -12, duration: 0.18 }, 1.76)
        .to(finale, { autoAlpha: 1, y: 0, duration: 0.36 }, 1.98)
        .to({}, { duration: 0.22 }, 2.34);
    }, stageRef);

    let cancelled = false;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) {
          ScrollTrigger.refresh();
        }
      });
    }

    return () => {
      cancelled = true;
      ctx.revert();
    };
  }, [reducedMotion]);

  if (reducedMotion) {
    return (
      <section className="staircase-reduced" aria-label="Stationery staircase showcase">
        {STAIRCASE_STAGES.map((stage, index) => {
          const HeadingTag = index === 0 ? 'h1' : 'h2';

          return (
            <article key={stage.id} className="staircase-reduced__band">
              <Container className="staircase-reduced__grid">
                <div className="staircase-reduced__media">
                  <ProductLayerSlot asset={stage.asset} />
                </div>

                <div className="staircase-reduced__copy">
                  <StageCopy stage={stage} HeadingTag={HeadingTag} isInteractive />
                </div>
              </Container>
            </article>
          );
        })}

        <Container className="staircase-reduced__finale">
          <h2 className="staircase-finale__heading">
            <span className="stair-heading__serif">{STAIRCASE_FINALE.serifPart}</span>{' '}
            <span className="stair-heading__script">{STAIRCASE_FINALE.scriptPart}</span>
          </h2>
          <Link to={STAIRCASE_FINALE.ctaTo} className="staircase-finale__cta">
            <span>{STAIRCASE_FINALE.ctaLabel}</span>
            <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </Container>
      </section>
    );
  }

  return (
    <section className="staircase-wrapper" aria-label="Stationery staircase showcase">
      <div ref={stageRef} className="staircase-stage">
        <div className="staircase-sunlight" aria-hidden="true" />
        <div className="staircase-botanical-shadows" aria-hidden="true" />

        <img
          src="/images/staircase/leaves.png"
          alt=""
          className="staircase-foliage"
          aria-hidden="true"
        />

        <div className="staircase-floor" aria-hidden="true" />

        {/* Continuous 3-Step Architectural Staircase */}
        <div className="staircase-clip-zone">
          <div ref={monolithRef} className="staircase-monolith">
            {STAIRCASE_STAGES.map((stage, index) => (
              <div
                key={stage.id}
                ref={(el) => {
                  stepRefs.current[index] = el;
                }}
                className="stair-step-slice"
                style={{ '--step-index': index }}
              >
                <div className="stair-step-slice__tread" aria-hidden="true" />
                <div className="stair-step-slice__cheek" aria-hidden="true" />
                <div className="stair-step-slice__front" aria-hidden="true" />

                <div
                  ref={(el) => {
                    productRefs.current[index] = el;
                  }}
                  className={`stair-step-slice__product stair-step-product--${stage.id}`}
                  aria-hidden={activeStage !== index}
                >
                  <ProductLayerSlot asset={stage.asset} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right-Side Quotations & Category Links */}
        <div className="staircase-copies">
          {STAIRCASE_STAGES.map((stage, index) => {
            const isActive = activeStage === index;
            const HeadingTag = index === 0 ? 'h1' : 'h2';

            return (
              <article
                key={stage.id}
                ref={(el) => {
                  copyRefs.current[index] = el;
                }}
                className={`staircase-copy-slot ${isActive ? 'is-active' : ''}`.trim()}
                aria-hidden={!isActive}
              >
                <StageCopy stage={stage} HeadingTag={HeadingTag} isInteractive={isActive} />
              </article>
            );
          })}
        </div>

        {/* Final Reveal (interactive only after Step 03 dissolves) */}
        <div
          ref={finaleRef}
          className={`staircase-finale ${activeStage === 3 ? 'is-active' : ''}`.trim()}
          aria-hidden={activeStage !== 3}
        >
          <h2 className="staircase-finale__heading">
            <span className="stair-heading__serif">{STAIRCASE_FINALE.serifPart}</span>{' '}
            <span className="stair-heading__script">{STAIRCASE_FINALE.scriptPart}</span>
          </h2>
          <Link
            to={STAIRCASE_FINALE.ctaTo}
            className="staircase-finale__cta"
            tabIndex={activeStage === 3 ? 0 : -1}
          >
            <span>{STAIRCASE_FINALE.ctaLabel}</span>
            <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>

        <div className="staircase-plaster-grain" aria-hidden="true" />
      </div>
    </section>
  );
}
