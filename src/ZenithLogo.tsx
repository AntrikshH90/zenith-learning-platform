// Zenith hexagonal Z logo - matching brand identity
export function ZenithLogo({ size = 36, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="lgMain" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#e0e0f0" />
        </linearGradient>
        <filter id="logoShadow">
          <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#f97316" floodOpacity="0.3" />
        </filter>
      </defs>
      {/* Hexagon body with Z cutout illusion */}
      {/* Top hexagon half */}
      <path d="M100 10 L180 56 L180 100 L20 100 L20 56 Z" fill="url(#lgMain)" filter="url(#logoShadow)" />
      {/* Z diagonal cut - creates the Z shape via negative space */}
      <path d="M20 100 L140 100 L60 144 L20 144 Z" fill="#050508" />
      {/* Bottom hexagon half */}
      <path d="M20 100 L20 144 L100 190 L180 144 L180 100 L20 100 Z" fill="url(#lgMain)" filter="url(#logoShadow)" />
      {/* Z cut top-right */}
      <path d="M140 100 L180 100 L180 56 L100 10 L20 56 L20 100 L60 100 Z" fill="url(#lgMain)" />
      {/* The Z negative space */}
      <polygon points="55,60 145,60 145,78 78,78 145,140 145,158 55,158 55,140 122,140 55,78" fill="#050508" />
    </svg>
  );
}

export function ZenithLogoMark({ size = 28, glow = false }: { size?: number; glow?: boolean }) {
  return (
    <div className={`relative inline-flex items-center justify-center ${glow ? 'drop-shadow-[0_0_14px_rgba(249,115,22,0.5)]' : ''}`}>
      <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Outer hex */}
        <path d="M50 5 L88 27 L88 73 L50 95 L12 73 L12 27 Z" fill="rgba(249,115,22,0.08)" stroke="#f97316" strokeWidth="1.5" />
        {/* Inner Z shape - matching your brand logo */}
        {/* Top bar */}
        <rect x="26" y="28" width="48" height="9" rx="1" fill="white" />
        {/* Diagonal */}
        <polygon points="66,37 42,55 26,55 26,37" fill="white" />
        {/* Bottom bar */}
        <rect x="26" y="63" width="48" height="9" rx="1" fill="white" />
        {/* Diagonal bottom connect */}
        <polygon points="26,63 50,45 74,45 74,63" fill="white" />
      </svg>
    </div>
  );
}

// Boot animation logo - large version
export function ZenithBootLogo({ size = 120 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bootGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#fb923c" />
        </linearGradient>
        <filter id="bootGlow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {/* Hex outline */}
      <path d="M50 5 L88 27 L88 73 L50 95 L12 73 L12 27 Z" fill="none" stroke="url(#bootGrad)" strokeWidth="2" filter="url(#bootGlow)" />
      {/* Inner filled hex */}
      <path d="M50 10 L84 29.5 L84 70.5 L50 90 L16 70.5 L16 29.5 Z" fill="rgba(249,115,22,0.06)" />
      {/* Z letter */}
      <rect x="28" y="30" width="44" height="8" rx="1" fill="white" />
      <polygon points="64,38 44,54 28,54 28,38" fill="white" />
      <polygon points="28,62 48,46 72,46 72,62" fill="white" />
      <rect x="28" y="62" width="44" height="8" rx="1" fill="white" />
    </svg>
  );
}
