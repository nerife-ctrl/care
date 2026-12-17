import React from 'react';
import Image from 'next/image';

interface CareiLogoProps {
  variant?: 'dark' | 'light';
  logoImage?: string;
  compact?: boolean;
  className?: string;
}

/**
 * Official brand logo for CAREI CONTAINERS using the real asset
 * (light/dark transparent variants) with optional custom DB image override.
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

  const src =
    hasCustomLogo && logoImage
      ? logoImage
      : variant === 'light'
        ? '/images/carei/carei-containers-logo.png'
        : '/images/carei/carei-containers-logo-dark.png';

  return (
    <Image
      src={src}
      alt="CAREI CONTAINERS"
      width={190}
      height={54}
      className={`object-contain w-auto ${compact ? 'h-8 sm:h-9' : 'h-9 sm:h-10'} ${className}`}
      priority
    />
  );
}
