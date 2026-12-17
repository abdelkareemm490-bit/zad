import React, { useEffect, useState } from 'react';
import type { PortfolioCategory } from '../types/academy';

interface ResilientImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  category?: PortfolioCategory;
  title?: string;
  subtitle?: string;
  tools?: string;
  className?: string;
  protectedMedia?: boolean;
}

/**
 * Loads the pre-wired local asset path (e.g. /brand/... or /portfolio/...).
 * If the asset has not been uploaded yet, gracefully switches to fallbackSrc
 * or a bespoke domain-native architectural preview surface so there is never a broken image frame.
 */
export function ResilientImage({
  src,
  fallbackSrc,
  alt,
  category = 'research',
  title,
  subtitle,
  tools,
  className = 'w-full h-full object-cover',
  protectedMedia = false,
}: ResilientImageProps) {
  const [stage, setStage] = useState<'primary' | 'fallback' | 'artwork'>('primary');

  useEffect(() => {
    setStage('primary');
  }, [src, fallbackSrc]);

  const handleError = () => {
    if (stage === 'primary' && fallbackSrc && fallbackSrc !== src) {
      setStage('fallback');
    } else {
      setStage('artwork');
    }
  };

  if (stage === 'primary' || stage === 'fallback') {
    const activeSrc = stage === 'primary' ? src : fallbackSrc!;
    return (
      <img
        src={activeSrc}
        alt={alt}
        referrerPolicy="no-referrer"
        draggable={protectedMedia ? false : undefined}
        onContextMenu={protectedMedia ? (e) => e.preventDefault() : undefined}
        onError={handleError}
        className={`${className} ${protectedMedia ? 'protected-surface' : ''}`}
      />
    );
  }

  return (
    <DomainArtworkFallback
      category={category}
      title={title ?? alt}
      subtitle={subtitle}
      tools={tools}
      protectedMedia={protectedMedia}
    />
  );
}

function DomainArtworkFallback({
  category,
  title,
  subtitle,
  tools,
  protectedMedia,
}: {
  category: PortfolioCategory;
  title: string;
  subtitle?: string;
  tools?: string;
  protectedMedia?: boolean;
}) {
  const palette: Record<
    PortfolioCategory,
    { bg: string; accent: string; line: string; tag: string }
  > = {
    research: {
      bg: 'from-[#0D1321] via-[#14203B] to-[#1A2B52]',
      accent: '#FFB800',
      line: 'rgba(255,255,255,0.14)',
      tag: 'RESEARCH ARCHIVE',
    },
    engineering: {
      bg: 'from-[#0B1220] via-[#102042] to-[#1B36F4]/70',
      accent: '#60A5FA',
      line: 'rgba(96,165,250,0.22)',
      tag: 'CAD · CFD · FEA',
    },
    websites: {
      bg: 'from-[#0D1321] via-[#17213A] to-[#1D2D57]',
      accent: '#FFB800',
      line: 'rgba(255,255,255,0.12)',
      tag: 'RESPONSIVE WEB UI',
    },
    graphics: {
      bg: 'from-[#111827] via-[#1C2440] to-[#1B36F4]/60',
      accent: '#FFB800',
      line: 'rgba(255,184,0,0.22)',
      tag: 'EDITORIAL & DECKS',
    },
    ai_media: {
      bg: 'from-[#090E1A] via-[#121A33] to-[#1E2A52]',
      accent: '#FFB800',
      line: 'rgba(255,255,255,0.16)',
      tag: 'AI MOTION STUDIO',
    },
  };

  const theme = palette[category];

  return (
    <div
      onContextMenu={protectedMedia ? (e) => e.preventDefault() : undefined}
      className={`relative w-full h-full bg-gradient-to-br ${theme.bg} text-white overflow-hidden flex flex-col justify-between p-5 sm:p-6 ${
        protectedMedia ? 'protected-surface' : ''
      }`}
    >
      {/* Domain-specific geometric vector schematic */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 240"
        className="absolute inset-0 w-full h-full opacity-40 pointer-events-none"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id={`grid-${category}`} width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke={theme.line} strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="400" height="240" fill={`url(#grid-${category})`} />
        {category === 'engineering' && (
          <g stroke={theme.accent} strokeWidth="1.2" fill="none" opacity="0.75">
            <circle cx="305" cy="95" r="56" strokeDasharray="4 4" />
            <circle cx="305" cy="95" r="34" />
            <line x1="230" y1="95" x2="380" y2="95" />
            <line x1="305" y1="25" x2="305" y2="165" />
            <path d="M 40 165 Q 130 120 220 150 T 370 130" stroke="#FFB800" strokeWidth="1.5" />
          </g>
        )}
        {category === 'research' && (
          <g fill="rgba(255,255,255,0.12)">
            <rect x="245" y="30" width="120" height="150" rx="6" stroke="rgba(255,255,255,0.22)" />
            <rect x="260" y="48" width="68" height="7" rx="2" fill="#FFB800" opacity="0.85" />
            <rect x="260" y="66" width="90" height="5" rx="2" />
            <rect x="260" y="79" width="84" height="5" rx="2" />
            <rect x="260" y="92" width="76" height="5" rx="2" />
            <rect x="260" y="114" width="90" height="46" rx="4" fill="rgba(27,54,244,0.35)" />
          </g>
        )}
        {category === 'websites' && (
          <g fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1.1">
            <rect x="215" y="28" width="155" height="108" rx="8" fill="rgba(13,19,33,0.55)" />
            <line x1="215" y1="48" x2="370" y2="48" />
            <rect x="228" y="60" width="58" height="32" rx="4" fill="rgba(27,54,244,0.45)" stroke="none" />
            <rect x="294" y="60" width="64" height="14" rx="3" fill="rgba(255,184,0,0.45)" stroke="none" />
            <rect x="294" y="80" width="52" height="10" rx="2" fill="rgba(255,255,255,0.2)" stroke="none" />
            <rect x="228" y="102" width="130" height="22" rx="4" fill="rgba(255,255,255,0.08)" stroke="none" />
          </g>
        )}
        {category === 'graphics' && (
          <g>
            <rect x="224" y="34" width="44" height="128" rx="4" fill="rgba(27,54,244,0.32)" stroke="rgba(255,255,255,0.25)" />
            <rect x="274" y="34" width="44" height="128" rx="4" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.25)" />
            <rect x="324" y="34" width="44" height="128" rx="4" fill="rgba(255,184,0,0.24)" stroke="rgba(255,184,0,0.4)" />
          </g>
        )}
        {category === 'ai_media' && (
          <g stroke="rgba(255,184,0,0.45)" fill="none" strokeWidth="1.2">
            <rect x="210" y="38" width="160" height="96" rx="8" fill="rgba(13,19,33,0.6)" />
            <polygon points="282,72 282,102 308,87" fill="#FFB800" stroke="none" />
          </g>
        )}
      </svg>

      <div className="relative z-10 flex items-center justify-between gap-2 text-[11px] font-medium tracking-wide text-slate-300">
        <span>{tools || theme.tag}</span>
      </div>

      <div className="relative z-10 mt-auto pt-8">
        <p className="text-base sm:text-lg font-bold text-white leading-snug line-clamp-2">
          {title}
        </p>
        {subtitle && (
          <p className="mt-1.5 text-xs text-slate-300/90 line-clamp-2 max-w-md">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
