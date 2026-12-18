export function BrandMark({ size = 28, className = '', decorative = true }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden={decorative ? 'true' : undefined}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : "let's scribble. brand mark"}
    >
      <path
        d="M16 4.5L22 14.5L18.4 22H13.6L10 14.5L16 4.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M16 4.5V13.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <circle cx="16" cy="14.75" r="1.25" fill="currentColor" />
      <path
        d="M8.5 26.25C12.75 24.75 18.75 27.25 23.5 25.25"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
