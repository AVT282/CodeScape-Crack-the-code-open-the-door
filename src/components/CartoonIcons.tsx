import React from 'react';

export const CodeScapeLogo: React.FC<{ size?: 'md' | 'lg' }> = ({ size = 'lg' }) => {
  const scaleClass = size === 'lg' ? 'w-full max-w-[440px]' : 'w-64';
  return (
    <svg
      viewBox="0 0 460 148"
      className={`${scaleClass} h-auto select-none drop-shadow-[0_4px_0_rgba(30,27,24,0.2)]`}
      role="img"
      aria-label="CodeScape"
    >
      {/* Top word: CODE */}
      <g transform="translate(230, 56)">
        <text
          x="0"
          y="0"
          textAnchor="middle"
          fontFamily="Fredoka, sans-serif"
          fontWeight="700"
          fontSize="64"
          letterSpacing="3"
          fill="#5CE1E6"
          stroke="#1E1B18"
          strokeWidth="9"
          paintOrder="stroke fill"
        >
          CODE
        </text>
        {/* Keyhole carved inside the O of CODE */}
        <g transform="translate(-43, -24)">
          <circle cx="0" cy="-3" r="6" fill="#1E1B18" />
          <path d="M-4,1 L4,1 L6,12 L-6,12 Z" fill="#1E1B18" />
        </g>
      </g>

      {/* Bottom word: SCAPE */}
      <g transform="translate(230, 124)">
        <text
          x="0"
          y="0"
          textAnchor="middle"
          fontFamily="Fredoka, sans-serif"
          fontWeight="700"
          fontSize="68"
          letterSpacing="3"
          fill="#FBBF24"
          stroke="#1E1B18"
          strokeWidth="9"
          paintOrder="stroke fill"
        >
          SCAPE
        </text>
      </g>
    </svg>
  );
};

export const DebugModeIllustration: React.FC<{ className?: string }> = ({ className = 'w-28 h-28' }) => (
  <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
    {/* Code card backdrop */}
    <rect x="14" y="16" width="76" height="84" rx="12" fill="#FFFDF8" stroke="#1E1B18" strokeWidth="3.5" />
    <line x1="26" y1="34" x2="58" y2="34" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
    <line x1="26" y1="48" x2="74" y2="48" stroke="#EF4444" strokeWidth="4" strokeLinecap="round" />
    <line x1="26" y1="62" x2="64" y2="62" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
    <line x1="26" y1="76" x2="50" y2="76" stroke="#10B981" strokeWidth="4" strokeLinecap="round" />

    {/* Cartoon Bug */}
    <g transform="translate(64, 56)">
      {/* Legs */}
      <path d="M-18,-6 L-26,-12 M-19,4 L-28,4 M-17,14 L-25,20" stroke="#1E1B18" strokeWidth="3" strokeLinecap="round" />
      <path d="M18,-6 L26,-12 M19,4 L28,4 M17,14 L25,20" stroke="#1E1B18" strokeWidth="3" strokeLinecap="round" />
      {/* Antennae */}
      <path d="M-6,-22 Q-12,-30 -16,-28 M6,-22 Q12,-30 16,-28" fill="none" stroke="#1E1B18" strokeWidth="3" strokeLinecap="round" />
      {/* Body */}
      <ellipse cx="0" cy="4" rx="18" ry="20" fill="#EF4444" stroke="#1E1B18" strokeWidth="3.5" />
      {/* Head */}
      <path d="M-12,-10 C-12,-24 12,-24 12,-10 Z" fill="#1E1B18" />
      {/* Eyes */}
      <circle cx="-5" cy="-14" r="3" fill="#FFF" />
      <circle cx="5" cy="-14" r="3" fill="#FFF" />
      {/* Wing seam & spots */}
      <line x1="0" y1="-8" x2="0" y2="24" stroke="#1E1B18" strokeWidth="2.5" />
      <circle cx="-8" cy="4" r="3.2" fill="#1E1B18" />
      <circle cx="8" cy="11" r="3.2" fill="#1E1B18" />
      <circle cx="7" cy="0" r="2.5" fill="#1E1B18" />
    </g>

    {/* Magnifying Glass */}
    <g transform="translate(72, 62)">
      <line x1="18" y1="18" x2="36" y2="36" stroke="#1E1B18" strokeWidth="9" strokeLinecap="round" />
      <line x1="18" y1="18" x2="36" y2="36" stroke="#D97706" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="0" cy="0" r="25" fill="#BAE6FD" fillOpacity="0.32" stroke="#1E1B18" strokeWidth="5" />
      <circle cx="0" cy="0" r="21" fill="none" stroke="#FBBF24" strokeWidth="2.5" />
      <path d="M-13,-10 A16,16 0 0,1 -2,-16" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
    </g>
  </svg>
);

export const WriteCodeIllustration: React.FC<{ className?: string }> = ({ className = 'w-28 h-28' }) => (
  <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
    {/* Laptop screen lid */}
    <rect x="18" y="20" width="84" height="56" rx="8" fill="#334155" stroke="#1E1B18" strokeWidth="3.5" />
    <rect x="25" y="27" width="70" height="42" rx="4" fill="#1E293B" stroke="#1E1B18" strokeWidth="2.5" />
    {/* Code symbols inside screen */}
    <text x="60" y="54" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="22" fill="#5CE1E6">
      {'{ }'}
    </text>
    <line x1="33" y1="36" x2="54" y2="36" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" />
    <line x1="33" y1="60" x2="62" y2="60" stroke="#34D399" strokeWidth="3" strokeLinecap="round" />
    {/* Laptop base */}
    <path d="M8,78 L112,78 L104,98 L16,98 Z" fill="#CBD5E1" stroke="#1E1B18" strokeWidth="3.5" strokeLinejoin="round" />
    {/* Trackpad */}
    <rect x="46" y="84" width="28" height="8" rx="2" fill="#94A3B8" stroke="#1E1B18" strokeWidth="2" />
  </svg>
);

export const SyntaxLibraryIllustration: React.FC<{ className?: string }> = ({ className = 'w-28 h-28' }) => (
  <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
    {/* Hardcover back */}
    <path d="M12,34 L60,40 L108,34 L108,94 L60,100 L12,94 Z" fill="#D97706" stroke="#1E1B18" strokeWidth="3.5" strokeLinejoin="round" />
    {/* Left page */}
    <path d="M17,28 Q38,24 60,34 L60,92 Q38,84 17,88 Z" fill="#FFFDF8" stroke="#1E1B18" strokeWidth="3" strokeLinejoin="round" />
    {/* Right page */}
    <path d="M103,28 Q82,24 60,34 L60,92 Q82,84 103,88 Z" fill="#FEF3C7" stroke="#1E1B18" strokeWidth="3" strokeLinejoin="round" />
    {/* Center spine */}
    <line x1="60" y1="34" x2="60" y2="96" stroke="#1E1B18" strokeWidth="3" />
    {/* Programming symbols on pages */}
    <text x="38" y="54" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="14" fill="#0284C7">
      if()
    </text>
    <line x1="25" y1="65" x2="50" y2="65" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
    <line x1="25" y1="75" x2="45" y2="75" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />

    <text x="82" y="54" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="14" fill="#B45309">
      for
    </text>
    <line x1="70" y1="65" x2="94" y2="65" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
    <line x1="70" y1="75" x2="90" y2="75" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

export const InsightLightbulbIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
    {/* Rays */}
    <line x1="18" y1="2" x2="18" y2="5" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="6" y1="7" x2="8.5" y2="9.5" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="30" y1="7" x2="27.5" y2="9.5" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
    {/* Bulb */}
    <path
      d="M18,7 C12.5,7 9,11 9,16 C9,19.4 11,22 13,24 L13,27 L23,27 L23,24 C25,22 27,19.4 27,16 C27,11 23.5,7 18,7 Z"
      fill="#FDE047"
      stroke="#1E1B18"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    {/* Base */}
    <rect x="13.5" y="27" width="9" height="4.5" rx="1.5" fill="#94A3B8" stroke="#1E1B18" strokeWidth="2.2" />
    <path d="M15,17 Q18,13 21,17" fill="none" stroke="#B45309" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const TokenCoinIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
    <circle cx="16" cy="16" r="13" fill="#FBBF24" stroke="#1E1B18" strokeWidth="2.6" />
    <circle cx="16" cy="16" r="9.5" fill="#FDE047" stroke="#B45309" strokeWidth="1.5" />
    <text
      x="16"
      y="20.5"
      textAnchor="middle"
      fontFamily="Fredoka, sans-serif"
      fontWeight="700"
      fontSize="13"
      fill="#78350F"
    >
      T
    </text>
  </svg>
);

export const PlayerAvatarIcon: React.FC<{ avatarId: string; className?: string }> = ({
  avatarId,
  className = 'w-9 h-9',
}) => {
  const palette: Record<string, { bg: string; hat: string; label: string }> = {
    detective: { bg: '#BAE6FD', hat: '#92400E', label: 'Detective' },
    coder: { bg: '#A7F3D0', hat: '#1D4ED8', label: 'Coder' },
    alchemist: { bg: '#DDD6FE', hat: '#6D28D9', label: 'Alchemist' },
    architect: { bg: '#FDE68A', hat: '#B45309', label: 'Architect' },
  };
  const cfg = palette[avatarId] ?? palette.detective;
  return (
    <svg viewBox="0 0 40 40" className={className} aria-label={cfg.label}>
      <circle cx="20" cy="20" r="18" fill={cfg.bg} stroke="#1E1B18" strokeWidth="2.5" />
      <circle cx="20" cy="21" r="9" fill="#FDBA74" stroke="#1E1B18" strokeWidth="2.2" />
      <circle cx="17" cy="20" r="1.4" fill="#1E1B18" />
      <circle cx="23" cy="20" r="1.4" fill="#1E1B18" />
      <path d="M17,24 Q20,26.5 23,24" fill="none" stroke="#1E1B18" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M9,15 L31,15 L27,8 L13,8 Z" fill={cfg.hat} stroke="#1E1B18" strokeWidth="2.2" strokeLinejoin="round" />
    </svg>
  );
};
