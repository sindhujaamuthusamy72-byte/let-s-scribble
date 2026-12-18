import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './KitBuilderBanner.css';

function DoubleNotchedBorder() {
  return (
    <svg
      className="kit-banner__border-svg"
      viewBox="0 0 1200 540"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Outer hairline champagne-brown frame with curved notched corners */}
      <path
        d="M34 14 H1166 A20 20 0 0 0 1186 34 V506 A20 20 0 0 0 1166 526 H34 A20 20 0 0 0 14 506 V34 A20 20 0 0 0 34 14 Z"
        stroke="rgba(138, 104, 72, 0.42)"
        strokeWidth="1.2"
      />
      {/* Inner inset hairline frame */}
      <path
        d="M40 20 H1160 A26 26 0 0 0 1180 40 V500 A26 26 0 0 0 1160 520 H40 A26 26 0 0 0 20 500 V40 A26 26 0 0 0 40 20 Z"
        stroke="rgba(138, 104, 72, 0.28)"
        strokeWidth="0.9"
      />
    </svg>
  );
}

function DaintyBow() {
  return (
    <svg
      className="kit-banner__bow"
      viewBox="0 0 120 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M60 15C50 4 36 4 36 12C36 19 49 18 60 15Z"
        stroke="#6B4C35"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M60 15C70 4 84 4 84 12C84 19 71 18 60 15Z"
        stroke="#6B4C35"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M58 16C48 27 30 28 16 37"
        stroke="#6B4C35"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M62 16C72 27 90 28 104 37"
        stroke="#6B4C35"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function HeartDivider() {
  return (
    <div className="kit-banner__heart-row" aria-hidden="true">
      <span className="kit-banner__heart-line" />
      <svg
        className="kit-banner__heart-svg"
        viewBox="0 0 24 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 19.5C12 19.5 3.5 13.8 3.5 7.9C3.5 4.9 5.8 2.8 8.4 2.8C10.1 2.8 11.4 3.7 12 5C12.6 3.7 13.9 2.8 15.6 2.8C18.2 2.8 20.5 4.9 20.5 7.9C20.5 13.8 12 19.5 12 19.5Z"
          stroke="#6B4C35"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="kit-banner__heart-line" />
    </div>
  );
}

export function KitBuilderBanner() {
  return (
    <section className="kit-banner-section" aria-labelledby="kit-banner-heading">
      <div className="kit-banner">
        <DoubleNotchedBorder />

        <div className="kit-banner__media">
          <img
            src="/images/kit/boxed-favourites.jpg"
            alt="Open champagne stationery gift box with spiral bow notebook, pastel pens, memo pad, floral washi tape, gold binder clips, and champagne satin ribbon"
            className="kit-banner__photo"
            loading="lazy"
          />
        </div>

        <div className="kit-banner__content">
          <DaintyBow />

          <h2 id="kit-banner-heading" className="kit-banner__heading">
            Your favourites,
            <br />
            <em>beautifully boxed.</em>
          </h2>

          <p className="kit-banner__subtitle">
            Curated stationery kits at ₹200.
            <br />
            Swap, customise and make it yours.
          </p>

          <HeartDivider />

          <Link to="/why-choose-us#build-your-kit" className="kit-banner__cta">
            <span>Build Your Own Kit</span>
            <ArrowRight size={15} strokeWidth={1.65} className="kit-banner__arrow" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
