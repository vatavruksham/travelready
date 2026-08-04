import { useId } from 'react';
import { Link } from 'react-router-dom';

export default function Logo({ className = '', showText = true }) {
  const gradientId = useId();

  return (
    <Link to="/" className={`flex items-center gap-2.5 ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        {/* Suitcase body */}
        <rect x="12" y="22" width="40" height="30" rx="6" fill={`url(#${gradientId})`} />
        {/* Handle */}
        <path
          d="M24 22 V16 C24 13.2 26.2 11 29 11 H35 C37.8 11 40 13.2 40 16 V22"
          stroke={`url(#${gradientId})`}
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
        />
        {/* Checklist lines */}
        <rect x="20" y="30" width="4" height="4" rx="1" fill="white" opacity="0.85" />
        <rect x="27" y="31" width="16" height="2" rx="1" fill="white" opacity="0.75" />
        <rect x="20" y="38" width="4" height="4" rx="1" fill="white" opacity="0.6" />
        <rect x="27" y="39" width="14" height="2" rx="1" fill="white" opacity="0.55" />
        <rect x="20" y="46" width="4" height="4" rx="1" fill="white" opacity="0.45" />
        <rect x="27" y="47" width="10" height="2" rx="1" fill="white" opacity="0.4" />
        {/* Sparkle */}
        <path d="M50 8 L51.5 4 L53 8 L57 9.5 L53 11 L51.5 15 L50 11 L46 9.5 Z" fill="#38bdf8" />
        <defs>
          <linearGradient
            id={gradientId}
            x1="8"
            y1="8"
            x2="56"
            y2="56"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#0d9488" />
            <stop offset="1" stopColor="#38bdf8" />
          </linearGradient>
        </defs>
      </svg>

      {showText && (
        <span className="text-xl font-display font-bold gradient-text tracking-tight">
          TravelReady
        </span>
      )}
    </Link>
  );
}
