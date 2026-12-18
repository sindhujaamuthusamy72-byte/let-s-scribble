import { Link } from 'react-router-dom';
import './BrandWordmark.css';

export function BrandWordmark({ size = 'md', to = null, className = '' }) {
  const content = (
    <>
      <span className="wordmark__text">let&apos;s scribble.</span>
      <svg
        className="wordmark__underline"
        viewBox="0 0 180 12"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M2 7.5C38 3.2 76 9.8 118 5.2C141 2.7 162 4.8 178 3.6"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    </>
  );

  const classes = `wordmark wordmark--${size} ${className}`.trim();

  if (to) {
    return (
      <Link to={to} className={classes} aria-label="let's scribble. home">
        {content}
      </Link>
    );
  }

  return <span className={classes}>{content}</span>;
}
