import './BackgroundDoodles.css';

export function BackgroundDoodles() {
  return (
    <div className="background-doodles" aria-hidden="true">
      {/* 1. Paper plane with curved dotted trail */}
      <svg
        className="doodle-item doodle-item--taupe doodle-item--plane doodle-item--float-a"
        viewBox="0 0 116 54"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M4 18C18 42 42 44 62 27C66 23 70 21 73 22"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeDasharray="3 4.5"
        />
        <path
          d="M75 20L111 9L91 35L83 25L75 20Z"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M111 9L83 25L86 34"
          stroke="currentColor"
          strokeWidth="1.55"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* 2. Four-point sparkles */}
      <svg
        className="doodle-item doodle-item--taupe doodle-item--sparkles doodle-item--float-b"
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M16 4C16.6 11.4 18.6 13.4 26 14C18.6 14.6 16.6 16.6 16 24C15.4 16.6 13.4 14.6 6 14C13.4 13.4 15.4 11.4 16 4Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M33 25C33.35 29 34.4 30.05 38.4 30.4C34.4 30.75 33.35 31.8 33 35.8C32.65 31.8 31.6 30.75 27.6 30.4C31.6 30.05 32.65 29 33 25Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>

      {/* 3. Delicate ribbon bow */}
      <svg
        className="doodle-item doodle-item--rose doodle-item--bow"
        viewBox="0 0 54 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M26.5 17C19.5 9 8.5 7.5 6.8 14C5.2 20.5 16 23 26.5 18.2C37 23 47.8 20.5 46.2 14C44.5 7.5 33.5 9 26.5 17Z"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M25 19.2L17 34M28 19.2L36 34"
          stroke="currentColor"
          strokeWidth="1.55"
          strokeLinecap="round"
        />
      </svg>

      {/* 4. Playful handwritten swirl */}
      <svg
        className="doodle-item doodle-item--olive doodle-item--swirl"
        viewBox="0 0 78 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M4 21C11 9 20 8 19 18C18 26 28 25 35 13C40 4 47 7 45 17C43 25 53 24 61 13C66 7 72 10 74 16"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* 5. Small wildflower */}
      <svg
        className="doodle-item doodle-item--taupe doodle-item--wildflower doodle-item--float-c"
        viewBox="0 0 44 58"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M22 54C21.5 41 22.5 30 22 20"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M22 41C15.5 37.5 12 33 12 29.5C16.5 30 20.5 34 22 41Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M22 33C28 29.5 31.5 25.5 31 22.5C27 23 23.5 27 22 33Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M22 14C19.8 7.5 24.2 7.5 22 14ZM22 14C28.2 11 29.2 15.6 22 14ZM22 14C27 19 23 22 22 14ZM22 14C17 19 21 22 22 14ZM22 14C15.8 11 14.8 15.6 22 14Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>

      {/* 6. Tiny freehand heart */}
      <svg
        className="doodle-item doodle-item--rose doodle-item--heart"
        viewBox="0 0 26 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M13 6.8C11 2.6 5.5 2.4 3.4 5.9C1.3 9.4 3.6 14.8 12.2 20.8C20.2 15.8 23.6 10.9 22.3 6.5C21 2.3 15.1 2.7 13 6.8Z"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
