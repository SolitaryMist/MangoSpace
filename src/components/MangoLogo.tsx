import React from "react";

interface MangoLogoProps {
  size?: number;
  className?: string;
}

export function MangoLogo({ size = 40, className = "" }: MangoLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Cute Leaf */}
      <path
        d="M35 12C39 5 48 5 51 11C47 16 40 17 35 14Z"
        fill="#64B85B"
        stroke="#3D2618"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Stem */}
      <path
        d="M33 15C33 11 35 8 38 7"
        stroke="#7A4B2A"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      {/* Plump Mango Body */}
      <path
        d="M34 15C46 15 53 24 51 37C49 49 39 57 26 57C16 57 11 50 13 40C15 31 19 25 22 20C25 16 29 15 34 15Z"
        fill="url(#mangoGrad)"
        stroke="#3D2618"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* Gloss Highlight */}
      <ellipse
        cx="26"
        cy="26"
        rx="3.2"
        ry="6.5"
        transform="rotate(24 26 26)"
        fill="#FFF5CC"
        opacity="0.75"
      />
      {/* Happy Eyes */}
      <circle cx="27" cy="37" r="2.7" fill="#3D2618" />
      <circle cx="39" cy="37" r="2.7" fill="#3D2618" />
      <circle cx="28" cy="36" r="0.9" fill="#FFFFFF" />
      <circle cx="40" cy="36" r="0.9" fill="#FFFFFF" />
      {/* Rosy Cheeks */}
      <ellipse cx="22.5" cy="41.5" rx="3.2" ry="2" fill="#FF8599" opacity="0.75" />
      <ellipse cx="43.5" cy="41.5" rx="3.2" ry="2" fill="#FF8599" opacity="0.75" />
      {/* Sweet Smile */}
      <path
        d="M30.5 41.5C31.8 43.8 34.4 43.8 35.7 41.5"
        stroke="#3D2618"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient id="mangoGrad" x1="18" y1="16" x2="48" y2="56" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFE169" />
          <stop offset="0.58" stopColor="#FFB627" />
          <stop offset="1" stopColor="#FF8E47" />
        </linearGradient>
      </defs>
    </svg>
  );
}
