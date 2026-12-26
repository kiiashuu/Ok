interface KingGrillLogoProps {
  className?: string;
  color?: string;
}

/**
 * Refined geometric crown-and-grill emblem inspired by King Grill's identity.
 */
export function KingGrillLogo({
  className = 'w-12 h-10',
  color = '#D4AF5C',
}: KingGrillLogoProps) {
  return (
    <svg
      viewBox="0 0 120 92"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Crown outer outline */}
      <path
        d="M22 60L14 26L37 41L60 15L83 41L106 26L98 60C86 64 73 66 60 66C47 66 34 64 22 60Z"
        stroke={color}
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      {/* Crown points finials */}
      <circle cx="14" cy="22" r="3" fill={color} />
      <circle cx="60" cy="11" r="3.4" fill={color} />
      <circle cx="106" cy="22" r="3" fill={color} />
      {/* Flame motif inside center peak */}
      <path
        d="M60 28C55 34 52 38 52 43C52 47.4 55.6 50.8 60 50.8C64.4 50.8 68 47.4 68 43C68 38.2 64.8 35.4 62.6 33.4C62.4 36.2 60.8 37.8 59.5 38.6C60.5 35.4 60.8 31.8 60 28Z"
        fill={color}
      />
      {/* Grill grate horizontal arcs */}
      <path d="M27 52C38 55 49 56.5 60 56.5C71 56.5 82 55 93 52" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M31 59.5C40.5 61.8 50.2 63 60 63C69.8 63 79.5 61.8 89 59.5" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
      {/* Crossed grill utensils underneath */}
      <path d="M26 83L94 69" stroke={color} strokeWidth="2.8" strokeLinecap="round" />
      <path d="M94 83L26 69" stroke={color} strokeWidth="2.8" strokeLinecap="round" />
      {/* Fork tines right end */}
      <path d="M94 69L100 66M94 69L101 69.5M94 69L99.5 72.5" stroke={color} strokeWidth="1.9" strokeLinecap="round" />
      {/* Fork tines left end */}
      <path d="M26 69L20 66M26 69L19 69.5M26 69L20.5 72.5" stroke={color} strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Pure SVG markup string of the crown logo for embedding into Canvas & SVG QR exports.
 */
export function getKingGrillLogoSvgString(color: string, width = 120, height = 92): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 92" width="${width}" height="${height}" fill="none">
    <path d="M22 60L14 26L37 41L60 15L83 41L106 26L98 60C86 64 73 66 60 66C47 66 34 64 22 60Z" stroke="${color}" stroke-width="3.2" stroke-linejoin="round"/>
    <circle cx="14" cy="22" r="3" fill="${color}"/>
    <circle cx="60" cy="11" r="3.4" fill="${color}"/>
    <circle cx="106" cy="22" r="3" fill="${color}"/>
    <path d="M60 28C55 34 52 38 52 43C52 47.4 55.6 50.8 60 50.8C64.4 50.8 68 47.4 68 43C68 38.2 64.8 35.4 62.6 33.4C62.4 36.2 60.8 37.8 59.5 38.6C60.5 35.4 60.8 31.8 60 28Z" fill="${color}"/>
    <path d="M27 52C38 55 49 56.5 60 56.5C71 56.5 82 55 93 52" stroke="${color}" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M31 59.5C40.5 61.8 50.2 63 60 63C69.8 63 79.5 61.8 89 59.5" stroke="${color}" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M26 83L94 69" stroke="${color}" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M94 83L26 69" stroke="${color}" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M94 69L100 66M94 69L101 69.5M94 69L99.5 72.5" stroke="${color}" stroke-width="1.9" stroke-linecap="round"/>
    <path d="M26 69L20 66M26 69L19 69.5M26 69L20.5 72.5" stroke="${color}" stroke-width="1.9" stroke-linecap="round"/>
  </svg>`;
}
