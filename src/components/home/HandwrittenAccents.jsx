/**
 * Delicate hand-drawn editorial ink details matching the reference blueprint:
 * tiny heart, small sparkle, subtle heading flourish, and short cursive link underline.
 */

export function TinyHeart({ className = '' }) {
  return (
    <svg
      className={className}
      width="20"
      height="19"
      viewBox="0 0 20 19"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M10 5.3C8.5 2.2 4.4 2.1 2.7 4.7C1 7.3 2.8 11.4 9.2 16.1C15.4 12.3 18.1 8.5 17.1 5.1C16.1 1.9 11.6 2.2 10 5.3Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TinySparkle({ className = '' }) {
  return (
    <svg
      className={className}
      width="19"
      height="19"
      viewBox="0 0 19 19"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M9 1.5C9.4 6 10.5 7.1 15 7.5C10.5 7.9 9.4 9 9 13.5C8.6 9 7.5 7.9 3 7.5C7.5 7.1 8.6 6 9 1.5Z"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path
        d="M15.4 12.8C15.55 14.2 15.9 14.55 17.3 14.7C15.9 14.85 15.55 15.2 15.4 16.6C15.25 15.2 14.9 14.85 13.5 14.7C14.9 14.55 15.25 14.2 15.4 12.8Z"
        stroke="currentColor"
        strokeWidth="1.05"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TinyFlourish({ className = '' }) {
  return (
    <svg
      className={className}
      width="44"
      height="10"
      viewBox="0 0 44 10"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M2 6.5C14 3.5 29 3.2 42 5.8"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ShortCursiveUnderline({ className = '' }) {
  return (
    <svg
      className={className}
      width="210"
      height="14"
      viewBox="0 0 210 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M3 7.5C52 3.2 132 11.2 207 5.8"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
    </svg>
  );
}
