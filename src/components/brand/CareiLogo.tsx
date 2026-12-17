import React from 'react';
import Image from 'next/image';

interface CareiLogoProps {
  variant?: 'dark' | 'light';
  logoImage?: string;
  compact?: boolean;
  className?: string;
}

/**
 * Brand logo for CAREI CONTAINERS with optional custom DB image override.
 */
export default function CareiLogo({
  variant = 'dark',
  logoImage,
  compact = false,
  className = '',
}: CareiLogoProps) {
  const hasCustomLogo =
    Boolean(logoImage) &&
    logoImage !== '/logo.png' &&
    logoImage !== '/logo.jpg' &&
    !logoImage?.includes('logo-flame') &&
    !logoImage?.includes('04f3dbe36394a59ac94b');

  if (hasCustomLogo && logoImage) {
    return (
      <Image
        src={logoImage}
        alt="CAREI CONTAINERS"
        width={220}
        height={60}
        className={`object-contain w-auto ${compact ? 'h-9' : 'h-10 sm:h-11'} ${className}`}
        priority
      />
    );
  }

  const titleColor = variant === 'light' ? 'text-white' : 'text-[#0B1120]';
  const subtitleColor = variant === 'light' ? 'text-slate-400' : 'text-slate-500';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EA580C] shadow-sm shadow-orange-600/25">
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className="h-6 w-6 text-white"
          aria-hidden="true"
        >
          <rect
            x="3.5"
            y="7.5"
            width="25"
            height="17"
            rx="2"
            stroke="currentColor"
            strokeWidth="2.1"
          />
          <path
            d="M9.5 11.5V20.5M14 11.5V20.5M18.5 11.5V20.5M23 11.5V20.5"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-tight ${
            compact ? 'text-lg' : 'text-xl sm:text-[22px]'
          } ${titleColor}`}
        >
          CAREI
        </span>
        <span
          className={`text-[9.5px] font-bold tracking-[0.24em] uppercase mt-0.5 ${subtitleColor}`}
        >
          CONTAINERS
        </span>
      </span>
    </span>
  );
}
