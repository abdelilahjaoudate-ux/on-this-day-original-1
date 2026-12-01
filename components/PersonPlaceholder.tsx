import React from 'react';

interface PersonPlaceholderProps {
  name: string;
}

export const getPersonInitials = (name: string): string => {
  if (!name) return "?";

  const cleanName = name
    .split('(')[0]
    .trim()
    .replace(/^(Sir|Lord|Lady|Dame|Baron|Duke|Duchess|Earl|Count|Countess|Viscount|Viceroy|Prince|Princess|King|Queen|Emperor|Empress|Mughal|Shah|Sultan|Pope|Saint|St\.|President|Governor|General|Major|Colonel|Captain|Lieutenant|Dr\.|Professor|Prof\.|Mr\.|Mrs\.|Ms\.)\s+/i, '');

  const parts = cleanName.split(/\s+/).filter(p => p && !p.startsWith('de') && !p.startsWith('von') && !p.startsWith('di') && !p.startsWith('and'));
  
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  } else if (parts.length === 1 && parts[0].length > 0) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase() || "?";
};

export const PersonPlaceholder: React.FC<PersonPlaceholderProps> = ({ name }) => {
  const palettes = [
    { bg1: "#0f172a", bg2: "#1e293b", accent: "#38bdf8", coat: "#334155" },
    { bg1: "#062c21", bg2: "#0f172a", accent: "#34d399", coat: "#1e3a34" },
    { bg1: "#271a0c", bg2: "#120b05", accent: "#fbbf24", coat: "#3d2b18" },
    { bg1: "#2a1215", bg2: "#120608", accent: "#fb7185", coat: "#3f1d24" },
    { bg1: "#17153b", bg2: "#09081a", accent: "#818cf8", coat: "#262354" },
    { bg1: "#231430", bg2: "#0e0714", accent: "#e879f9", coat: "#38214a" },
  ];

  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % palettes.length;
  const { bg1, bg2, accent, coat } = palettes[index];

  return (
    <div className="w-full h-full relative overflow-hidden select-none bg-[#0f172a]">
      <svg className="w-full h-full object-cover" viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={`grad-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={bg1} />
            <stop offset="100%" stopColor={bg2} />
          </linearGradient>
          <radialGradient id={`glow-${index}`} cx="50%" cy="40%" r="50%">
            <stop offset="0%" stopColor={accent} stopOpacity="0.22" />
            <stop offset="100%" stopColor={bg2} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Background */}
        <rect width="300" height="400" fill={`url(#grad-${index})`} />
        <circle cx="150" cy="165" r="140" fill={`url(#glow-${index})`} />

        {/* Subtle Classical Arch & Halo */}
        <circle cx="150" cy="160" r="92" fill="none" stroke={accent} strokeOpacity="0.16" strokeWidth="1.5" />
        <circle cx="150" cy="160" r="105" fill="none" stroke="#ffffff" strokeOpacity="0.06" strokeWidth="1" strokeDasharray="4 6" />

        {/* Classical Portrait Bust Silhouette */}
        <g transform="translate(150, 185)">
          {/* Shoulders & Formal Attire */}
          <path d="M -90 145 C -85 75, -50 52, 0 52 C 50 52, 85 75, 90 145 Z" fill={coat} stroke={accent} strokeOpacity="0.35" strokeWidth="1.5" />
          {/* Formal Lapels */}
          <path d="M -28 53 L 0 98 L 28 53" fill="none" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1.5" />
          {/* Neck */}
          <rect x="-16" y="24" width="32" height="32" rx="8" fill="#cbd5e1" fillOpacity="0.85" />
          {/* Sculpted Head */}
          <path d="M -42 -32 C -42 -72, 42 -72, 42 -32 C 42 8, 30 36, 0 36 C -30 36, -42 8, -42 -32 Z" fill="#e2e8f0" fillOpacity="0.9" />
          {/* Classical Hair Contour */}
          <path d="M -43 -26 C -46 -64, -22 -76, 0 -76 C 24 -76, 46 -64, 43 -26 C 38 -45, 22 -55, 0 -55 C -22 -55, -38 -45, -43 -26 Z" fill={bg1} fillOpacity="0.85" />
        </g>

        {/* Museum Frame Border */}
        <rect x="14" y="14" width="272" height="372" rx="4" fill="none" stroke={accent} strokeOpacity="0.3" strokeWidth="1.2" />
        <rect x="20" y="20" width="260" height="360" rx="2" fill="none" stroke="#ffffff" strokeOpacity="0.08" strokeWidth="0.8" />
      </svg>
    </div>
  );
};
