import React from 'react';
import { Link } from 'react-router-dom';

export default function VogueLogo({ className = '', showTagline = false, size = 'md' }) {
  const sizes = {
    sm: 'text-sm tracking-[0.28em]',
    md: 'text-base sm:text-lg tracking-[0.3em]',
    lg: 'text-2xl sm:text-3xl tracking-[0.32em]',
  };

  return (
    <Link
      to="/"
      className={`group inline-flex flex-col items-start focus:outline-none ${className}`}
      aria-label="VOGUE 3D Home"
    >
      <span className="inline-flex items-center gap-2.5">
        <svg
          width={size === 'lg' ? 30 : 22}
          height={size === 'lg' ? 30 : 22}
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="shrink-0 transition-transform duration-500 group-hover:rotate-12"
          aria-hidden="true"
        >
          <polygon
            points="16,2 30,10 30,22 16,30 2,22 2,10"
            stroke="#D4AF37"
            strokeWidth="1.25"
            fill="rgba(212,175,55,0.06)"
          />
          <path d="M9.5 11L16 22.5L22.5 11" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="square" />
          <path d="M12.5 11L16 17.5L19.5 11" stroke="#D4AF37" strokeWidth="1" strokeLinecap="square" />
        </svg>
        <span className={`font-futuristic font-medium text-ivory whitespace-nowrap ${sizes[size]}`}>
          VOGUE <span className="text-gold">3D</span>
        </span>
      </span>
      {showTagline && (
        <span className="mt-1.5 text-[10px] tracking-[0.24em] uppercase text-ash">
          Wear the Future. Define Your Style.
        </span>
      )}
    </Link>
  );
}
