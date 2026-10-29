import React from 'react';
import { Link } from 'react-router-dom';

export default function LotusLogo({
  variant = 'horizontal', // 'horizontal' | 'stacked' | 'icon-only'
  size = 'md', // 'sm' | 'md' | 'lg'
  linkTo = '/',
  className = ''
}) {
  const iconSizes = {
    sm: 'w-6 h-6 sm:w-7 sm:h-7',
    md: 'w-7 h-7 sm:w-9 sm:h-9',
    lg: 'w-10 h-10 sm:w-14 sm:h-14'
  };

  const textSizes = {
    sm: { title: 'text-base sm:text-lg tracking-[0.18em]', sub: 'text-[8px] sm:text-[9px] tracking-[0.2em]' },
    md: { title: 'text-base sm:text-2xl tracking-[0.16em] sm:tracking-[0.25em]', sub: 'text-[8px] sm:text-[10px] tracking-[0.2em] sm:tracking-[0.3em]' },
    lg: { title: 'text-2xl sm:text-4xl tracking-[0.22em] sm:tracking-[0.3em]', sub: 'text-[10px] sm:text-xs tracking-[0.25em] sm:tracking-[0.35em]' }
  };

  const LotusIcon = (
    <svg
      viewBox="0 0 100 100"
      className={`${iconSizes[size]} text-gold shrink-0 drop-shadow-sm transition-transform duration-300 hover:scale-105`}
      fill="currentColor"
    >
      <defs>
        <linearGradient id="lotusGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#DFCAA9" />
          <stop offset="50%" stopColor="#C5A477" />
          <stop offset="100%" stopColor="#A68456" />
        </linearGradient>
      </defs>
      {/* Central Majestic Petal */}
      <path
        d="M50 12 C44 32, 42 58, 50 82 C58 58, 56 32, 50 12 Z"
        fill="url(#lotusGoldGrad)"
      />
      {/* Inner Petals */}
      <path
        d="M48 24 C34 40, 26 62, 45 80 C40 60, 42 42, 48 24 Z"
        fill="url(#lotusGoldGrad)"
        opacity="0.9"
      />
      <path
        d="M52 24 C66 40, 74 62, 55 80 C60 60, 58 42, 52 24 Z"
        fill="url(#lotusGoldGrad)"
        opacity="0.9"
      />
      {/* Outer Curved Petals */}
      <path
        d="M43 42 C18 52, 12 72, 36 84 C28 72, 34 56, 43 42 Z"
        fill="url(#lotusGoldGrad)"
        opacity="0.8"
      />
      <path
        d="M57 42 C82 52, 88 72, 64 84 C72 72, 66 56, 57 42 Z"
        fill="url(#lotusGoldGrad)"
        opacity="0.8"
      />
      {/* Base Calyx Foundation */}
      <path
        d="M28 84 C42 89, 58 89, 72 84 C62 87, 38 87, 28 84 Z"
        fill="url(#lotusGoldGrad)"
      />
      {/* Small Core Seed */}
      <circle cx="50" cy="74" r="2.5" fill="#5A3517" />
    </svg>
  );

  if (variant === 'icon-only') {
    return linkTo ? (
      <Link to={linkTo} className={`inline-block ${className}`} aria-label="ADORNE BY HEEBA Home">
        {LotusIcon}
      </Link>
    ) : (
      <div className={className}>{LotusIcon}</div>
    );
  }

  const content = (
    <div
      className={`flex items-center gap-1.5 sm:gap-3 transition-opacity duration-200 hover:opacity-95 ${
        variant === 'stacked' ? 'flex-col text-center' : ''
      } ${className}`}
    >
      {LotusIcon}
      <div className={`flex flex-col ${variant === 'stacked' ? 'items-center' : 'items-start'}`}>
        <span
          className={`font-serif font-bold text-brown uppercase leading-none ${textSizes[size].title}`}
        >
          ADORNE
        </span>
        <span
          className={`text-gold font-sans font-medium uppercase mt-1 ${textSizes[size].sub}`}
        >
          BY HEEBA
        </span>
      </div>
    </div>
  );

  return linkTo ? (
    <Link to={linkTo} className="inline-block focus:outline-none focus:ring-1 focus:ring-gold rounded" aria-label="ADORNE BY HEEBA">
      {content}
    </Link>
  ) : (
    content
  );
}

