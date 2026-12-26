import React from 'react';
import { Link } from 'react-router-dom';

const VARIANTS = {
  primary:
    'bg-gold text-obsidian border border-gold hover:bg-gold-light hover:shadow-gold',
  outline:
    'bg-transparent text-ivory border border-white/25 hover:border-gold hover:text-gold',
  goldOutline:
    'bg-obsidian/40 text-gold border border-gold/60 hover:bg-gold hover:text-obsidian hover:shadow-gold',
  ghost:
    'bg-transparent text-silver hover:text-ivory border border-transparent',
};

const SIZES = {
  sm: 'px-4 py-2 text-[11px] tracking-[0.2em]',
  md: 'px-6 py-3 text-[11px] tracking-[0.22em]',
  lg: 'px-8 py-3.5 text-xs tracking-[0.24em]',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  className = '',
  type = 'button',
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-2.5 uppercase font-futuristic font-medium transition-all duration-300 cursor-pointer disabled:opacity-40 disabled:pointer-events-none whitespace-nowrap ${VARIANTS[variant] || VARIANTS.primary} ${SIZES[size] || SIZES.md} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
