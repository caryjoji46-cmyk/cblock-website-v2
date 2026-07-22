import React from "react";

interface LogoProps {
  className?: string;
}

export default function Logo({ className = "" }: LogoProps) {
  return (
    <svg
      viewBox="0 0 130 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} h-auto transition-all duration-300`}
    >
      <defs>
        {/* Clip path inside the crescent shape of "C" */}
        <clipPath id="logo-c-clip">
          <path
            d="M 79.7 23.2 A 40 40 0 1 0 79.7 76.8 L 67.8 66.1 A 24 24 0 1 1 67.8 33.9 Z"
            fillRule="evenodd"
          />
        </clipPath>
      </defs>

      {/* Main "C" Crescent Shape */}
      <path
        d="M 79.7 23.2 A 40 40 0 1 0 79.7 76.8 L 67.8 66.1 A 24 24 0 1 1 67.8 33.9 Z"
        fill="#FAF9F6" /* Elegant Off-White */
        className="group-hover:fill-accent transition-colors duration-300"
      />

      {/* Stylized Scribbles / Graffiti clipped inside "C" */}
      <g clipPath="url(#logo-c-clip)">
        {/* Artistic background lines and strokes to mimic the hand-drawn texture */}
        <path d="M 30 15 Q 45 40 32 85" stroke="#121212" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.95" />
        <path d="M 15 45 Q 50 35 25 75" stroke="#121212" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.9" />
        <path d="M 45 20 C 25 35 30 65 55 80" stroke="#121212" strokeWidth="2.2" fill="none" strokeLinecap="round" opacity="0.85" />
        <path d="M 65 25 Q 25 50 65 75" stroke="#121212" strokeWidth="2.2" fill="none" strokeLinecap="round" opacity="0.85" />
        <path d="M 35 25 L 50 45 L 35 65" stroke="#121212" strokeWidth="1.8" fill="none" strokeLinecap="round" opacity="0.8" />
        <path d="M 55 30 Q 35 55 60 65" stroke="#121212" strokeWidth="2.0" fill="none" strokeLinecap="round" opacity="0.9" />
        <path d="M 22 35 C 38 25 45 75 28 65" stroke="#121212" strokeWidth="2.0" fill="none" strokeLinecap="round" opacity="0.85" />
        
        {/* Stylized handwriting shapes simulating graffiti letters "CBLOCK" */}
        {/* C */}
        <path d="M 68 28 Q 58 22 55 35" stroke="#121212" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        {/* B */}
        <path d="M 42 32 Q 48 35 44 42 Q 50 45 42 48" stroke="#121212" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        {/* L */}
        <path d="M 32 45 L 32 58 L 38 58" stroke="#121212" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        {/* O */}
        <path d="M 38 62 C 44 62 44 70 38 70 C 32 70 32 62 38 62" stroke="#121212" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        {/* C */}
        <path d="M 50 65 Q 44 70 52 75" stroke="#121212" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        {/* K */}
        <path d="M 64 64 L 64 74 M 64 69 L 70 64 M 64 69 L 70 74" stroke="#121212" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      </g>

      {/* Accent circle to the right */}
      <circle
        cx="105"
        cy="50"
        r="8"
        fill="#FAF9F6" /* Matching Off-White */
        className="group-hover:fill-accent group-hover:scale-105 transition-all duration-300 origin-[105px_50px]"
      />
      
      {/* Inner organic stroke within the accent circle */}
      <path
        d="M 101.5 48.5 Q 105 52 108.5 48.5"
        stroke="#121212"
        strokeWidth="1.8"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}
