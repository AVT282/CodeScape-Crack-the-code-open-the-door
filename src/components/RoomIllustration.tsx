import React from 'react';
import type { LevelDef, RoomObjectKind } from '../types.ts';

interface RoomBackgroundProps {
  level: LevelDef;
}

export const RoomBackgroundSVG: React.FC<RoomBackgroundProps> = ({ level }) => {
  const { palette, id } = level;

  const renderThemeDecor = () => {
    switch (id) {
      case 1: // Old Library
        return (
          <g>
            {/* Tall Bookshelf on left */}
            <rect x="45" y="90" width="210" height="310" rx="6" fill="#7C4A26" stroke="#1E1B18" strokeWidth="4" />
            {[145, 215, 285, 355].map((y) => (
              <line key={y} x1="52" y1={y} x2="248" y2={y} stroke="#1E1B18" strokeWidth="4" />
            ))}
            {/* Colored books */}
            {[62, 84, 106, 130, 152, 178, 202, 224].map((x, idx) => (
              <rect
                key={x}
                x={x}
                y={104 + (idx % 2) * 5}
                width="16"
                height={38 - (idx % 2) * 5}
                rx="2"
                fill={['#DC2626', '#2563EB', '#059669', '#D97706'][idx % 4]}
                stroke="#1E1B18"
                strokeWidth="2.5"
              />
            ))}
            {[62, 86, 114, 140, 168, 198].map((x, idx) => (
              <rect
                key={x}
                x={x}
                y={170}
                width="20"
                height="42"
                rx="2"
                fill={['#B45309', '#0D9488', '#7C3AED', '#B91C1C'][idx % 4]}
                stroke="#1E1B18"
                strokeWidth="2.5"
              />
            ))}
            {/* Reading table */}
            <rect x="110" y="375" width="300" height="24" rx="4" fill="#9A5F37" stroke="#1E1B18" strokeWidth="4" />
            <rect x="135" y="399" width="20" height="105" fill="#7C4A26" stroke="#1E1B18" strokeWidth="3.5" />
            <rect x="365" y="399" width="20" height="105" fill="#7C4A26" stroke="#1E1B18" strokeWidth="3.5" />
            {/* Hanging warm lamp */}
            <line x1="320" y1="0" x2="320" y2="75" stroke="#1E1B18" strokeWidth="4" />
            <path d="M275,75 L365,75 L345,45 L295,45 Z" fill="#FBBF24" stroke="#1E1B18" strokeWidth="3.5" />
          </g>
        );
      case 2: // Abandoned Classroom
        return (
          <g>
            {/* Window on right */}
            <rect x="860" y="95" width="160" height="175" rx="6" fill="#BAE6FD" stroke="#1E1B18" strokeWidth="4" />
            <line x1="940" y1="95" x2="940" y2="270" stroke="#1E1B18" strokeWidth="3.5" />
            <line x1="860" y1="182" x2="1020" y2="182" stroke="#1E1B18" strokeWidth="3.5" />
            {/* Teacher Desk */}
            <rect x="380" y="375" width="220" height="26" rx="4" fill="#A46B39" stroke="#1E1B18" strokeWidth="4" />
            <rect x="400" y="401" width="180" height="90" fill="#8D582E" stroke="#1E1B18" strokeWidth="4" />
            {/* Ceiling Fan */}
            <line x1="560" y1="0" x2="560" y2="48" stroke="#1E1B18" strokeWidth="4" />
            <ellipse cx="495" cy="52" rx="62" ry="10" fill="#78716C" stroke="#1E1B18" strokeWidth="3" />
            <ellipse cx="625" cy="52" rx="62" ry="10" fill="#78716C" stroke="#1E1B18" strokeWidth="3" />
            <circle cx="560" cy="52" r="16" fill="#57534E" stroke="#1E1B18" strokeWidth="3.5" />
          </g>
        );
      case 3: // Detective's Office
        return (
          <g>
            {/* Corkboard */}
            <rect x="65" y="95" width="230" height="160" rx="6" fill="#D9A76A" stroke="#1E1B18" strokeWidth="4" />
            <rect x="88" y="115" width="54" height="65" fill="#FFFDF8" stroke="#1E1B18" strokeWidth="2.5" />
            <rect x="175" y="130" width="75" height="55" fill="#FEF3C7" stroke="#1E1B18" strokeWidth="2.5" />
            <line x1="115" y1="125" x2="205" y2="145" stroke="#DC2626" strokeWidth="3" />
            <circle cx="115" cy="125" r="5" fill="#DC2626" stroke="#1E1B18" strokeWidth="2" />
            <circle cx="205" cy="145" r="5" fill="#DC2626" stroke="#1E1B18" strokeWidth="2" />
            {/* Detective Desk */}
            <rect x="180" y="365" width="330" height="24" rx="4" fill="#6B4423" stroke="#1E1B18" strokeWidth="4" />
            <rect x="195" y="389" width="110" height="110" fill="#543419" stroke="#1E1B18" strokeWidth="4" />
            <rect x="385" y="389" width="110" height="110" fill="#543419" stroke="#1E1B18" strokeWidth="4" />
            {/* Venetian Blind Window */}
            <rect x="860" y="95" width="170" height="190" fill="#334155" stroke="#1E1B18" strokeWidth="4" />
            {[115, 138, 161, 184, 207, 230, 253].map((y) => (
              <line key={y} x1="864" y1={y} x2="1026" y2={y} stroke="#CBD5E1" strokeWidth="5" />
            ))}
          </g>
        );
      case 4: // Science Laboratory
        return (
          <g>
            {/* Periodic Wall Chart */}
            <rect x="75" y="95" width="210" height="130" rx="6" fill="#FFFDF8" stroke="#1E1B18" strokeWidth="4" />
            {[0, 1, 2, 3, 4, 5].map((c) =>
              [0, 1, 2].map((r) => (
                <rect
                  key={`${c}-${r}`}
                  x={92 + c * 30}
                  y={112 + r * 30}
                  width="24"
                  height="24"
                  fill={['#BAE6FD', '#FDE68A', '#A7F3D0', '#FECACA'][(c + r) % 4]}
                  stroke="#1E1B18"
                  strokeWidth="2"
                />
              ))
            )}
            {/* Lab Counter */}
            <rect x="120" y="365" width="420" height="22" rx="4" fill="#475569" stroke="#1E1B18" strokeWidth="4" />
            <rect x="135" y="387" width="390" height="115" fill="#CBD5E1" stroke="#1E1B18" strokeWidth="4" />
            {/* Hazard Stripes on Floor */}
            <rect x="615" y="420" width="180" height="14" fill="#FACC15" stroke="#1E1B18" strokeWidth="3" />
          </g>
        );
      case 5: // Ancient Temple
        return (
          <g>
            {/* Carved Stone Pillars */}
            <rect x="55" y="55" width="85" height="365" fill="#C4A070" stroke="#1E1B18" strokeWidth="4" />
            <rect x="42" y="40" width="110" height="26" rx="4" fill="#A98250" stroke="#1E1B18" strokeWidth="4" />
            <rect x="42" y="405" width="110" height="26" rx="4" fill="#A98250" stroke="#1E1B18" strokeWidth="4" />
            <rect x="945" y="55" width="85" height="365" fill="#C4A070" stroke="#1E1B18" strokeWidth="4" />
            <rect x="932" y="40" width="110" height="26" rx="4" fill="#A98250" stroke="#1E1B18" strokeWidth="4" />
            {/* Wall Torches */}
            {[265, 865].map((tx) => (
              <g key={tx}>
                <rect x={tx} y="190" width="14" height="55" fill="#78350F" stroke="#1E1B18" strokeWidth="3" />
                <path
                  d={`M${tx - 8},190 Q${tx + 7},140 ${tx + 22},190 Z`}
                  fill="#F97316"
                  stroke="#1E1B18"
                  strokeWidth="3"
                />
                <circle cx={tx + 7} cy="176" r="7" fill="#FDE047" />
              </g>
            ))}
            {/* Stone Pedestal */}
            <rect x="380" y="370" width="180" height="120" fill="#B59160" stroke="#1E1B18" strokeWidth="4" />
          </g>
        );
      case 6: // Computer Laboratory
        return (
          <g>
            {/* Server Rack */}
            <rect x="65" y="85" width="145" height="325" rx="6" fill="#334155" stroke="#1E1B18" strokeWidth="4" />
            {[110, 165, 220, 275, 330].map((y) => (
              <g key={y}>
                <rect x="80" y={y} width="115" height="38" rx="3" fill="#1E293B" stroke="#1E1B18" strokeWidth="2.5" />
                <circle cx="96" cy={y + 19} r="5" fill="#22C55E" stroke="#1E1B18" strokeWidth="2" />
                <circle cx="114" cy={y + 19} r="5" fill="#FBBF24" stroke="#1E1B18" strokeWidth="2" />
              </g>
            ))}
            {/* Computer Desk */}
            <rect x="160" y="365" width="400" height="22" rx="4" fill="#94A3B8" stroke="#1E1B18" strokeWidth="4" />
            <rect x="180" y="387" width="22" height="115" fill="#475569" stroke="#1E1B18" strokeWidth="3.5" />
            <rect x="520" y="387" width="22" height="115" fill="#475569" stroke="#1E1B18" strokeWidth="3.5" />
          </g>
        );
      case 7: // Locked Mansion
        return (
          <g>
            {/* Fireplace */}
            <rect x="210" y="215" width="240" height="205" rx="6" fill="#B91C1C" stroke="#1E1B18" strokeWidth="4" />
            <rect x="195" y="198" width="270" height="26" rx="4" fill="#78350F" stroke="#1E1B18" strokeWidth="4" />
            <path d="M270,420 L270,305 Q330,260 390,305 L390,420 Z" fill="#1E1B18" />
            <path d="M300,418 Q330,340 360,418 Z" fill="#F97316" />
            <path d="M315,418 Q330,368 345,418 Z" fill="#FDE047" />
            {/* Chandelier */}
            <line x1="550" y1="0" x2="550" y2="55" stroke="#1E1B18" strokeWidth="4" />
            <path d="M475,75 Q550,95 625,75" fill="none" stroke="#B45309" strokeWidth="6" />
            {[480, 550, 620].map((cx) => (
              <circle key={cx} cx={cx} cy="62" r="9" fill="#FEF08A" stroke="#1E1B18" strokeWidth="2.5" />
            ))}
          </g>
        );
      default:
        // Unique dynamic architectural variations for Rooms 8 through 24 based on id & palette
        return (
          <g>
            {/* Left wall feature: Window, Porthole, Arch, or Blueprint */}
            {id % 3 === 0 ? (
              <g>
                <circle cx="165" cy="185" r="78" fill="#BAE6FD" stroke="#1E1B18" strokeWidth="5" />
                <circle cx="165" cy="185" r="62" fill={palette.wallSecondary} stroke="#1E1B18" strokeWidth="3" />
                <line x1="103" y1="185" x2="227" y2="185" stroke="#1E1B18" strokeWidth="3.5" />
                <line x1="165" y1="123" x2="165" y2="247" stroke="#1E1B18" strokeWidth="3.5" />
              </g>
            ) : id % 3 === 1 ? (
              <g>
                <rect x="65" y="95" width="215" height="150" rx="8" fill={palette.wallSecondary} stroke="#1E1B18" strokeWidth="4" />
                <rect x="82" y="112" width="181" height="116" rx="4" fill="#FFFDF8" stroke="#1E1B18" strokeWidth="2.5" />
                <path d="M105,195 L145,145 L185,175 L235,130" fill="none" stroke={palette.accent} strokeWidth="4" strokeLinecap="round" />
              </g>
            ) : (
              <g>
                <path d="M80,260 L80,155 Q165,75 250,155 L250,260 Z" fill="#BAE6FD" stroke="#1E1B18" strokeWidth="4" />
                <line x1="165" y1="115" x2="165" y2="260" stroke="#1E1B18" strokeWidth="3.5" />
                <line x1="80" y1="190" x2="250" y2="190" stroke="#1E1B18" strokeWidth="3.5" />
              </g>
            )}

            {/* Central Worktable / Console Bench */}
            <rect x="130" y="365" width="415" height="24" rx="5" fill={palette.trim} stroke="#1E1B18" strokeWidth="4" />
            <rect x="155" y="389" width="24" height="115" fill={palette.doorFrame} stroke="#1E1B18" strokeWidth="3.5" />
            <rect x="495" y="389" width="24" height="115" fill={palette.doorFrame} stroke="#1E1B18" strokeWidth="3.5" />

            {/* Right Wall Shelf or Locker */}
            <rect x="855" y="115" width="185" height="24" rx="4" fill={palette.trim} stroke="#1E1B18" strokeWidth="3.5" />
            <rect x="880" y="75" width="38" height="40" rx="4" fill={palette.accent} stroke="#1E1B18" strokeWidth="3" />
            <rect x="935" y="65" width="44" height="50" rx="4" fill="#FDE047" stroke="#1E1B18" strokeWidth="3" />
          </g>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 1100 620"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 w-full h-full pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Wall */}
      <rect x="0" y="0" width="1100" height="420" fill={palette.wall} />
      {/* Subtle wall paneling / wainscot */}
      <rect x="0" y="325" width="1100" height="95" fill={palette.wallSecondary} />
      <line x1="0" y1="325" x2="1100" y2="325" stroke="#1E1B18" strokeWidth="3.5" />

      {/* Floor */}
      <rect x="0" y="420" width="1100" height="200" fill={palette.floor} />
      {/* Perspective floor planks */}
      <line x1="0" y1="420" x2="1100" y2="420" stroke="#1E1B18" strokeWidth="4" />
      {[-120, 120, 350, 580, 810, 1040, 1260].map((x, idx) => (
        <line
          key={idx}
          x1={550 + (x - 550) * 0.65}
          y1="420"
          x2={x}
          y2="620"
          stroke={palette.floorLine}
          strokeWidth="3"
        />
      ))}
      <line x1="0" y1="505" x2="1100" y2="505" stroke={palette.floorLine} strokeWidth="2.5" opacity="0.65" />

      {/* Baseboard Trim */}
      <rect x="0" y="404" width="1100" height="18" fill={palette.trim} stroke="#1E1B18" strokeWidth="3" />

      {/* Room-Specific Illustrated Props */}
      {renderThemeDecor()}
    </svg>
  );
};

export const RoomObjectSVG: React.FC<{
  kind: RoomObjectKind;
  opened?: boolean;
  accentColor: string;
}> = ({ kind, opened = false, accentColor }) => {
  switch (kind) {
    case 'DRAWER':
      return (
        <svg viewBox="0 0 110 90" className="w-full h-full drop-shadow-[0_3px_0_rgba(30,27,24,0.25)]">
          <rect x="10" y="14" width="90" height="68" rx="6" fill="#A46B39" stroke="#1E1B18" strokeWidth="3.5" />
          <rect
            x={opened ? 18 : 16}
            y={opened ? 32 : 22}
            width="78"
            height="26"
            rx="4"
            fill={opened ? '#D69E66' : '#8C5832'}
            stroke="#1E1B18"
            strokeWidth="3"
          />
          <path d="M46,35 Q55,44 64,35" fill="none" stroke="#1E1B18" strokeWidth="3" strokeLinecap="round" />
          {opened && <rect x="30" y="20" width="44" height="14" rx="2" fill="#FEF3C7" stroke="#1E1B18" strokeWidth="2.5" />}
        </svg>
      );
    case 'BOOK':
      return (
        <svg viewBox="0 0 100 80" className="w-full h-full drop-shadow-[0_3px_0_rgba(30,27,24,0.25)]">
          <path d="M12,26 L76,16 L88,54 L24,66 Z" fill="#3B82F6" stroke="#1E1B18" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M24,66 L88,54 L88,64 L24,74 Z" fill="#FEF3C7" stroke="#1E1B18" strokeWidth="3" strokeLinejoin="round" />
          <rect x="34" y="28" width="30" height="12" rx="2" transform="rotate(-9 34 28)" fill="#FDE047" stroke="#1E1B18" strokeWidth="2" />
        </svg>
      );
    case 'TERMINAL':
    case 'COMPUTER':
      return (
        <svg viewBox="0 0 120 110" className="w-full h-full drop-shadow-[0_4px_0_rgba(30,27,24,0.3)]">
          <rect x="16" y="10" width="88" height="64" rx="9" fill="#CBD5E1" stroke="#1E1B18" strokeWidth="3.5" />
          <rect x="24" y="18" width="72" height="48" rx="4" fill="#0F172A" stroke="#1E1B18" strokeWidth="3" />
          <text x="60" y="47" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="20" fill="#5CE1E6">
            {'</>'}
          </text>
          <rect x="46" y="74" width="28" height="12" fill="#94A3B8" stroke="#1E1B18" strokeWidth="3" />
          <rect x="22" y="86" width="76" height="14" rx="4" fill="#E2E8F0" stroke="#1E1B18" strokeWidth="3" />
        </svg>
      );
    case 'CHALKBOARD':
      return (
        <svg viewBox="0 0 180 110" className="w-full h-full drop-shadow-[0_3px_0_rgba(30,27,24,0.25)]">
          <rect x="6" y="6" width="168" height="98" rx="6" fill="#9A5F37" stroke="#1E1B18" strokeWidth="4" />
          <rect x="16" y="16" width="148" height="78" rx="3" fill="#1E5631" stroke="#1E1B18" strokeWidth="3" />
          <text x="90" y="48" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="14" fill="#F8FAFC">
            2*(w + h)
          </text>
          <line x1="36" y1="68" x2="144" y2="68" stroke="#FDE047" strokeWidth="3" strokeDasharray="6 4" />
        </svg>
      );
    case 'NOTE':
    case 'SCROLL':
      return (
        <svg viewBox="0 0 90 80" className="w-full h-full drop-shadow-[0_3px_0_rgba(30,27,24,0.22)]">
          <path d="M18,22 L66,14 L74,58 L24,68 Z" fill="#FFFBEB" stroke="#1E1B18" strokeWidth="3" strokeLinejoin="round" />
          <line x1="28" y1="33" x2="58" y2="28" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
          <line x1="30" y1="44" x2="60" y2="39" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
          <line x1="32" y1="55" x2="52" y2="51" stroke={accentColor} strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'SAFE':
    case 'CABINET':
      return (
        <svg viewBox="0 0 100 110" className="w-full h-full drop-shadow-[0_4px_0_rgba(30,27,24,0.28)]">
          <rect x="12" y="10" width="76" height="90" rx="8" fill="#64748B" stroke="#1E1B18" strokeWidth="3.5" />
          <rect x="22" y="20" width="56" height="70" rx="4" fill={opened ? '#1E293B' : '#94A3B8'} stroke="#1E1B18" strokeWidth="3" />
          {!opened ? (
            <g>
              <circle cx="50" cy="55" r="15" fill="#FBBF24" stroke="#1E1B18" strokeWidth="3" />
              <circle cx="50" cy="55" r="5" fill="#1E1B18" />
            </g>
          ) : (
            <rect x="30" y="45" width="40" height="28" rx="3" fill="#FEF3C7" stroke="#1E1B18" strokeWidth="2.5" />
          )}
        </svg>
      );
    case 'FLASK':
      return (
        <svg viewBox="0 0 90 100" className="w-full h-full drop-shadow-[0_3px_0_rgba(30,27,24,0.25)]">
          <path d="M36,14 L54,14 L54,36 L74,78 Q78,88 66,88 L24,88 Q12,88 16,78 L36,36 Z" fill="#E0F2FE" stroke="#1E1B18" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M22,64 L68,64 L74,78 Q76,86 66,86 L24,86 Q14,86 16,78 Z" fill={accentColor} opacity="0.85" />
          <circle cx="38" cy="52" r="4" fill="#FFF" stroke="#1E1B18" strokeWidth="2" />
          <circle cx="52" cy="44" r="3" fill="#FFF" stroke="#1E1B18" strokeWidth="2" />
        </svg>
      );
    case 'CHEST':
      return (
        <svg viewBox="0 0 110 90" className="w-full h-full drop-shadow-[0_4px_0_rgba(30,27,24,0.28)]">
          <rect x="12" y={opened ? 26 : 34} width="86" height="48" rx="6" fill="#9A5F37" stroke="#1E1B18" strokeWidth="3.5" />
          <path
            d={opened ? 'M12,26 Q55,2 98,26 Z' : 'M12,34 Q55,14 98,34 Z'}
            fill="#B45309"
            stroke="#1E1B18"
            strokeWidth="3.5"
          />
          <rect x="48" y="34" width="14" height="18" rx="2" fill="#FBBF24" stroke="#1E1B18" strokeWidth="2.5" />
        </svg>
      );
    case 'CLOCK':
      return (
        <svg viewBox="0 0 90 110" className="w-full h-full drop-shadow-[0_3px_0_rgba(30,27,24,0.25)]">
          <rect x="20" y="10" width="50" height="90" rx="8" fill="#8C5832" stroke="#1E1B18" strokeWidth="3.5" />
          <circle cx="45" cy="36" r="18" fill="#FFFDF8" stroke="#1E1B18" strokeWidth="3" />
          <line x1="45" y1="36" x2="45" y2="24" stroke="#1E1B18" strokeWidth="3" strokeLinecap="round" />
          <line x1="45" y1="36" x2="54" y2="40" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="33" y="60" width="24" height="32" rx="3" fill="#5C371C" stroke="#1E1B18" strokeWidth="2.5" />
          <circle cx="45" cy="80" r="6" fill="#FBBF24" stroke="#1E1B18" strokeWidth="2" />
        </svg>
      );
    case 'PAINTING':
    case 'PLAQUE':
      return (
        <svg viewBox="0 0 110 90" className="w-full h-full drop-shadow-[0_3px_0_rgba(30,27,24,0.25)]">
          <rect x="10" y="10" width="90" height="70" rx="5" fill="#B45309" stroke="#1E1B18" strokeWidth="3.5" />
          <rect x="20" y="20" width="70" height="50" fill="#FEF3C7" stroke="#1E1B18" strokeWidth="2.5" />
          <circle cx="42" cy="40" r="10" fill={accentColor} stroke="#1E1B18" strokeWidth="2" />
          <path d="M26,64 L48,46 L68,60 L84,48" fill="none" stroke="#1E1B18" strokeWidth="3" />
        </svg>
      );
    case 'PHONE':
    case 'RADIO':
      return (
        <svg viewBox="0 0 100 90" className="w-full h-full drop-shadow-[0_3px_0_rgba(30,27,24,0.25)]">
          <rect x="14" y="26" width="72" height="50" rx="8" fill="#475569" stroke="#1E1B18" strokeWidth="3.5" />
          <rect x="24" y="36" width="34" height="22" rx="3" fill="#A7F3D0" stroke="#1E1B18" strokeWidth="2.5" />
          <circle cx="72" cy="44" r="7" fill="#FBBF24" stroke="#1E1B18" strokeWidth="2.5" />
          <circle cx="72" cy="62" r="5" fill="#EF4444" stroke="#1E1B18" strokeWidth="2" />
          <line x1="24" y1="26" x2="18" y2="8" stroke="#1E1B18" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'TELESCOPE':
      return (
        <svg viewBox="0 0 110 100" className="w-full h-full drop-shadow-[0_3px_0_rgba(30,27,24,0.25)]">
          <line x1="55" y1="48" x2="32" y2="92" stroke="#1E1B18" strokeWidth="5" strokeLinecap="round" />
          <line x1="55" y1="48" x2="78" y2="92" stroke="#1E1B18" strokeWidth="5" strokeLinecap="round" />
          <g transform="rotate(-24 55 42)">
            <rect x="18" y="30" width="76" height="20" rx="6" fill="#FBBF24" stroke="#1E1B18" strokeWidth="3.5" />
            <rect x="82" y="26" width="14" height="28" rx="3" fill="#0284C7" stroke="#1E1B18" strokeWidth="3" />
          </g>
        </svg>
      );
    case 'COMPASS':
    case 'VALVE':
      return (
        <svg viewBox="0 0 90 90" className="w-full h-full drop-shadow-[0_3px_0_rgba(30,27,24,0.25)]">
          <circle cx="45" cy="45" r="34" fill="#FBBF24" stroke="#1E1B18" strokeWidth="3.5" />
          <circle cx="45" cy="45" r="24" fill="#FFFDF8" stroke="#1E1B18" strokeWidth="3" />
          <polygon points="45,25 51,45 45,65 39,45" fill="#EF4444" stroke="#1E1B18" strokeWidth="2.5" />
        </svg>
      );
    case 'CRUSHED_PAPER':
      return (
        <svg viewBox="0 0 100 90" className="w-full h-full drop-shadow-[0_4px_0_rgba(30,27,24,0.28)]">
          <path
            d="M22,52 L16,36 L34,20 L56,14 L78,24 L86,44 L76,66 L52,74 L28,68 Z"
            fill="#FFFDF8"
            stroke="#1E1B18"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path d="M34,20 L48,42 L22,52" fill="none" stroke="#1E1B18" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M56,14 L48,42 L76,66" fill="none" stroke="#1E1B18" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M48,42 L86,44" fill="none" stroke="#1E1B18" strokeWidth="2.5" />
          <path d="M34,58 L54,54" fill="none" stroke="#DC2626" strokeWidth="3" strokeLinecap="round" />
          <path d="M56,30 L68,34" fill="none" stroke={accentColor} strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'LAMP':
      return (
        <svg viewBox="0 0 90 110" className="w-full h-full drop-shadow-[0_3px_0_rgba(30,27,24,0.25)]">
          <path d="M22,42 L68,42 L58,14 L32,14 Z" fill="#FBBF24" stroke="#1E1B18" strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="42" y="42" width="6" height="44" fill="#78716C" stroke="#1E1B18" strokeWidth="3" />
          <rect x="26" y="86" width="38" height="12" rx="4" fill="#57534E" stroke="#1E1B18" strokeWidth="3" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 90 90" className="w-full h-full">
          <rect x="15" y="15" width="60" height="60" rx="8" fill={accentColor} stroke="#1E1B18" strokeWidth="3.5" />
        </svg>
      );
  }
};
