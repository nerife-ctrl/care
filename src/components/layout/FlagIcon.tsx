import React from 'react';
import type { Locale } from '@/i18n/config';

interface FlagIconProps {
  locale: Locale;
  className?: string;
}

export default function FlagIcon({
  locale,
  className = 'w-4 h-3 rounded-[2px] overflow-hidden shrink-0 ring-1 ring-black/15 inline-block',
}: FlagIconProps) {
  switch (locale) {
    case 'fr':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="8" height="16" x="0" y="0" fill="#002395" />
          <rect width="8" height="16" x="8" y="0" fill="#FFFFFF" />
          <rect width="8" height="16" x="16" y="0" fill="#ED2939" />
        </svg>
      );
    case 'en':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="24" height="16" fill="#012169" />
          <path d="M0 0L24 16M24 0L0 16" stroke="#FFFFFF" strokeWidth="3.2" />
          <path d="M0 0L24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.6" />
          <path d="M12 0V16M0 8H24" stroke="#FFFFFF" strokeWidth="5.2" />
          <path d="M12 0V16M0 8H24" stroke="#C8102E" strokeWidth="3" />
        </svg>
      );
    case 'de':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="24" height="5.34" x="0" y="0" fill="#000000" />
          <rect width="24" height="5.34" x="0" y="5.33" fill="#DD0000" />
          <rect width="24" height="5.34" x="0" y="10.66" fill="#FFCE00" />
        </svg>
      );
    case 'da':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="24" height="16" fill="#C8102E" />
          <rect width="2.6" height="16" x="7" y="0" fill="#FFFFFF" />
          <rect width="24" height="2.6" x="0" y="6.7" fill="#FFFFFF" />
        </svg>
      );
    case 'hu':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="24" height="5.34" x="0" y="0" fill="#CD2A3E" />
          <rect width="24" height="5.34" x="0" y="5.33" fill="#FFFFFF" />
          <rect width="24" height="5.34" x="0" y="10.66" fill="#436F4D" />
        </svg>
      );
    case 'no':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="24" height="16" fill="#BA0C2F" />
          <rect width="4" height="16" x="6.5" y="0" fill="#FFFFFF" />
          <rect width="24" height="4" x="0" y="6" fill="#FFFFFF" />
          <rect width="2" height="16" x="7.5" y="0" fill="#00205B" />
          <rect width="24" height="2" x="0" y="7" fill="#00205B" />
        </svg>
      );
  }
}
