import React from 'react';
import { cn } from '@/src/lib/utils';

export interface ProductLogoProps {
  slug: string;
  name?: string;
  customLogoUrl?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showWordmark?: boolean;
  variant?: 'light' | 'dark';
  className?: string;
}

const SIZE_MAP = {
  sm: { box: 'w-8 h-8 rounded-lg', icon: 'w-5 h-5', text: 'text-sm', gap: 'gap-2' },
  md: { box: 'w-10 h-10 rounded-xl', icon: 'w-6 h-6', text: 'text-lg', gap: 'gap-2.5' },
  lg: { box: 'w-12 h-12 rounded-xl', icon: 'w-7 h-7', text: 'text-xl', gap: 'gap-3' },
  xl: { box: 'w-14 h-14 rounded-2xl', icon: 'w-8 h-8', text: 'text-2xl', gap: 'gap-3.5' },
};

const WORDMARK_SPLIT: Record<string, [string, string]> = {
  boardintel: ['Board', 'Intel'],
  construct360: ['Construct', '360'],
  web360: ['Web', '360'],
  flowai: ['Flow', 'AI'],
  secure360: ['Secure', '360'],
  salesiq: ['Sales', 'IQ'],
  people360: ['People', '360'],
  fleetiq: ['Fleet', 'IQ'],
  engageai: ['Engage', 'AI'],
  businessos: ['Business', 'OS'],
  dataiq: ['Data', 'IQ'],
  docusecure: ['Docu', 'Secure'],
};

function renderProductGlyph(slug: string, isDark: boolean) {
  const primary = isDark ? '#F8FAFC' : '#0A1628';
  const secondary = isDark ? '#94A3B8' : '#475569';
  const accent = '#FF2400';

  switch (slug) {
    case 'boardintel':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-full h-full" aria-hidden="true">
          <path
            d="M16 3L27 8.2V16.5C27 22.8 22.3 27.6 16 29.3C9.7 27.6 5 22.8 5 16.5V8.2L16 3Z"
            stroke={primary}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <rect x="10.5" y="12.5" width="11" height="7" rx="1.8" stroke={secondary} strokeWidth="1.8" />
          <line x1="16" y1="10" x2="16" y2="12.5" stroke={primary} strokeWidth="1.8" strokeLinecap="round" />
          <line x1="16" y1="19.5" x2="16" y2="22" stroke={primary} strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="16" cy="16" r="2" fill={accent} />
        </svg>
      );

    case 'construct360':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-full h-full" aria-hidden="true">
          <path
            d="M26.5 16C26.5 21.799 21.799 26.5 16 26.5C10.201 26.5 5.5 21.799 5.5 16C5.5 10.201 10.201 5.5 16 5.5C19.2 5.5 22.1 6.95 24 9.2"
            stroke={secondary}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M16 9L22.5 12.75V20.25L16 24L9.5 20.25V12.75L16 9Z"
            stroke={primary}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M16 9V24M9.5 12.75L16 16.5L22.5 12.75" stroke={primary} strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="24.5" cy="9.5" r="2.2" fill={accent} />
        </svg>
      );

    case 'web360':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="4" y="6" width="24" height="20" rx="3" stroke={primary} strokeWidth="2" />
          <line x1="4" y1="11.5" x2="28" y2="11.5" stroke={secondary} strokeWidth="1.6" />
          <circle cx="16" cy="19" r="5" stroke={primary} strokeWidth="1.7" />
          <ellipse cx="16" cy="19" rx="2.3" ry="5" stroke={secondary} strokeWidth="1.4" />
          <line x1="11" y1="19" x2="21" y2="19" stroke={secondary} strokeWidth="1.4" />
          <circle cx="8" cy="8.8" r="1.2" fill={accent} />
        </svg>
      );

    case 'flowai':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-full h-full" aria-hidden="true">
          <circle cx="7.5" cy="9" r="3" stroke={primary} strokeWidth="2" />
          <circle cx="7.5" cy="23" r="3" stroke={primary} strokeWidth="2" />
          <path
            d="M10.5 9H15.5C17.2 9 18 10 18 11.5V20.5C18 22 17.2 23 15.5 23H10.5"
            stroke={secondary}
            strokeWidth="1.8"
          />
          <line x1="18" y1="16" x2="25.5" y2="16" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M22.5 12.5L26.5 16L22.5 19.5" stroke={accent} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'secure360':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-full h-full" aria-hidden="true">
          <circle cx="16" cy="16" r="11" stroke={secondary} strokeWidth="1.6" strokeDasharray="4 2.5" />
          <path
            d="M16 6.5L23.5 9.8V16.2C23.5 20.8 20.3 24.4 16 25.8C11.7 24.4 8.5 20.8 8.5 16.2V9.8L16 6.5Z"
            stroke={primary}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="15.8" r="2.2" fill={accent} />
          <line x1="16" y1="18" x2="16" y2="20.5" stroke={primary} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'salesiq':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-full h-full" aria-hidden="true">
          <path d="M5.5 8H26.5L19 16.5V24.5L13 26.5V16.5L5.5 8Z" stroke={primary} strokeWidth="2" strokeLinejoin="round" />
          <path d="M9.5 12.5H22.5" stroke={secondary} strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="24" cy="7.5" r="2.4" fill={accent} />
        </svg>
      );

    case 'people360':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-full h-full" aria-hidden="true">
          <path
            d="M25.8 19.5C24.3 23.6 20.5 26.5 16 26.5C10.2 26.5 5.5 21.8 5.5 16C5.5 10.2 10.2 5.5 16 5.5C20.5 5.5 24.3 8.4 25.8 12.5"
            stroke={secondary}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="16" cy="12.2" r="3" stroke={primary} strokeWidth="2" />
          <path d="M10.5 21.5C11.4 18.6 13.5 17.2 16 17.2C18.5 17.2 20.6 18.6 21.5 21.5" stroke={primary} strokeWidth="2" strokeLinecap="round" />
          <circle cx="26" cy="16" r="2" fill={accent} />
        </svg>
      );

    case 'fleetiq':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-full h-full" aria-hidden="true">
          <path
            d="M6 23C9 23 11 19.5 14 19.5C17 19.5 18 23 21.5 23C24 23 25.5 21.2 26.5 19"
            stroke={secondary}
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M16 5C12.1 5 9 8.1 9 12C9 16.8 16 23.5 16 23.5C16 23.5 23 16.8 23 12C23 8.1 19.9 5 16 5Z"
            stroke={primary}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="11.8" r="2.3" fill={accent} />
        </svg>
      );

    case 'engageai':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-full h-full" aria-hidden="true">
          <path
            d="M6 9.5C6 7.8 7.3 6.5 9 6.5H21C22.7 6.5 24 7.8 24 9.5V17.5C24 19.2 22.7 20.5 21 20.5H12L7.5 24V20.5H9C7.3 20.5 6 19.2 6 17.5V9.5Z"
            stroke={primary}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M11 12H19M11 15.5H16" stroke={secondary} strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="25.5" cy="23.5" r="2.5" fill={accent} />
        </svg>
      );

    case 'businessos':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="5.5" y="5.5" width="9" height="9" rx="2" stroke={primary} strokeWidth="2" />
          <rect x="17.5" y="5.5" width="9" height="9" rx="2" stroke={secondary} strokeWidth="2" />
          <rect x="5.5" y="17.5" width="9" height="9" rx="2" stroke={secondary} strokeWidth="2" />
          <rect x="17.5" y="17.5" width="9" height="9" rx="2" fill={accent} />
        </svg>
      );

    case 'dataiq':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="6" y="17" width="4.5" height="9" rx="1.2" stroke={secondary} strokeWidth="1.8" />
          <rect x="13.75" y="12.5" width="4.5" height="13.5" rx="1.2" stroke={primary} strokeWidth="1.8" />
          <rect x="21.5" y="8" width="4.5" height="18" rx="1.2" stroke={primary} strokeWidth="1.8" />
          <path d="M8.2 13L16 8.5L23.8 5" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          <circle cx="23.8" cy="5" r="1.8" fill={accent} />
        </svg>
      );

    case 'docusecure':
    default:
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-full h-full" aria-hidden="true">
          <path
            d="M8 5.5H18.5L24 11V24.5C24 25.6 23.1 26.5 22 26.5H8C6.9 26.5 6 25.6 6 24.5V7.5C6 6.4 6.9 5.5 8 5.5Z"
            stroke={primary}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M18 5.5V11.5H24" stroke={secondary} strokeWidth="1.6" strokeLinejoin="round" />
          <rect x="11.5" y="16" width="9" height="6.5" rx="1.5" stroke={primary} strokeWidth="1.7" />
          <path d="M13.5 16V14.2C13.5 12.8 14.6 11.7 16 11.7C17.4 11.7 18.5 12.8 18.5 14.2V16" stroke={secondary} strokeWidth="1.7" />
          <circle cx="16" cy="19.2" r="1.2" fill={accent} />
        </svg>
      );
  }
}

export default function ProductLogo({
  slug,
  name,
  customLogoUrl,
  size = 'md',
  showWordmark = false,
  variant = 'light',
  className,
}: ProductLogoProps) {
  const s = SIZE_MAP[size];
  const isDark = variant === 'dark';
  const normalizedSlug = slug.toLowerCase();
  const split = WORDMARK_SPLIT[normalizedSlug];

  return (
    <div className={cn('inline-flex items-center select-none', s.gap, className)}>
      <div
        className={cn(
          'flex items-center justify-center shrink-0 border transition-colors',
          s.box,
          isDark
            ? 'bg-navy-700/80 border-white/15'
            : 'bg-slate-50 border-slate-200/90 shadow-2xs'
        )}
      >
        {customLogoUrl ? (
          <img
            src={customLogoUrl}
            alt={name || slug}
            className={cn('object-contain', s.icon)}
          />
        ) : (
          <div className={s.icon}>{renderProductGlyph(normalizedSlug, isDark)}</div>
        )}
      </div>

      {showWordmark && (
        <span
          className={cn(
            'font-display tracking-tight leading-none',
            s.text,
            isDark ? 'text-white' : 'text-navy-800'
          )}
        >
          {split ? (
            <>
              <span className="font-semibold">{split[0]}</span>
              <span className="font-extrabold text-brand-blue">{split[1]}</span>
            </>
          ) : (
            <span className="font-bold">{name || slug}</span>
          )}
        </span>
      )}
    </div>
  );
}
