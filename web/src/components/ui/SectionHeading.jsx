import React from 'react';
import Reveal from './Reveal';

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  action,
  className = '',
}) {
  const centered = align === 'center';

  return (
    <Reveal
      className={`flex flex-col ${
        centered
          ? 'items-center text-center'
          : 'md:flex-row md:items-end md:justify-between gap-6'
      } ${className}`}
    >
      <div className={centered ? 'max-w-2xl' : 'max-w-xl'}>
        {eyebrow && (
          <div
            className={`inline-flex items-center gap-3 mb-4 ${
              centered ? 'justify-center' : ''
            }`}
          >
            <span className="h-px w-8 bg-gold/70" />
            <span className="text-[11px] font-futuristic uppercase tracking-[0.28em] text-gold">
              {eyebrow}
            </span>
            {centered && <span className="h-px w-8 bg-gold/70" />}
          </div>
        )}
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-normal tracking-wide text-ivory leading-[1.08]">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-4 text-sm sm:text-base text-ash leading-relaxed font-light">
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </Reveal>
  );
}
