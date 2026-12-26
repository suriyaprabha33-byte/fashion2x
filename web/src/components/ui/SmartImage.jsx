import React, { useState } from 'react';

export default function SmartImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  loading = 'lazy',
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-carbon via-obsidian to-[#11100b] text-ash ${containerClassName} ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="opacity-50 mb-2"
        >
          <polygon
            points="16,2 30,10 30,22 16,30 2,22 2,10"
            stroke="#D4AF37"
            strokeWidth="1"
          />
          <path d="M10 11L16 22L22 11" stroke="#C0C0C0" strokeWidth="1.2" />
        </svg>
        <span className="text-[10px] font-futuristic uppercase tracking-[0.26em] text-silver/60">
          VOGUE 3D
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
