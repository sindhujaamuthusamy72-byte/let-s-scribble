import './AboutUsPage.css';

function LeftPageLetter() {
  return (
    <div className="journal-page journal-page--left">
      <h1 className="journal-letter__heading">A little note from our founder</h1>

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
  return (
    <article className="about-journal-page" aria-label="About Us — Founder's Letter">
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
    </article>
  );
}
