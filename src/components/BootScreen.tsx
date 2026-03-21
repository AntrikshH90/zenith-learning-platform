import { useState, useEffect } from 'react';
import { ZenithBootLogo } from '../ZenithLogo';

export default function BootScreen({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 600);
    const t2 = setTimeout(() => setPhase(2), 1400);
    const t3 = setTimeout(() => setPhase(3), 3200);
    const t4 = setTimeout(() => onComplete(), 3900);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
  }, [onComplete]);

  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at center, #0c0c18 0%, #050508 70%)',
        animation: phase >= 3 ? 'boot-slide-up-away 0.7s ease-in forwards' : undefined,
      }}
    >
      <div className="absolute inset-0 hex-grid-bg" style={{ animation: 'grid-fade 2s ease-out both' }} />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-accent/30 to-transparent" style={{ animation: 'boot-scanline 2s linear infinite' }} />
      </div>

      <div className="absolute" style={{ animation: 'boot-hex-spin 8s linear infinite' }}>
        <svg width="280" height="280" viewBox="0 0 100 100" fill="none">
          <path d="M50 2 L93 25 L93 75 L50 98 L7 75 L7 25 Z" fill="none" stroke="rgba(249,115,22,0.08)" strokeWidth="0.5" strokeDasharray="3 3" />
        </svg>
      </div>

      <div className="absolute" style={{ animation: 'boot-hex-spin 12s linear infinite reverse' }}>
        <svg width="360" height="360" viewBox="0 0 100 100" fill="none">
          <path d="M50 2 L93 25 L93 75 L50 98 L7 75 L7 25 Z" fill="none" stroke="rgba(34,211,238,0.05)" strokeWidth="0.3" strokeDasharray="2 5" />
        </svg>
      </div>

      {[...Array(12)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 rounded-full"
          style={{
            background: i % 3 === 0 ? '#f97316' : i % 3 === 1 ? '#22d3ee' : '#a78bfa',
            left: `${20 + Math.random() * 60}%`,
            top: `${30 + Math.random() * 40}%`,
            animation: `boot-particles ${2 + Math.random() * 2}s ease-out ${0.5 + i * 0.15}s both`,
          }}
        />
      ))}

      <div className="absolute rounded-full border border-accent/20" style={{
        width: 200, height: 200,
        animation: phase >= 0 ? 'boot-ring 2s ease-out 0.3s both' : undefined,
      }} />
      <div className="absolute rounded-full border border-neon-cyan/10" style={{
        width: 200, height: 200,
        animation: phase >= 0 ? 'boot-ring 2s ease-out 0.6s both' : undefined,
      }} />

      <div style={{
        animation: phase >= 0 ? 'boot-glow 1.2s cubic-bezier(0.16,1,0.3,1) both' : undefined,
      }}>
        <ZenithBootLogo size={100} />
      </div>

      <div className="mt-8 text-center" style={{
        animation: phase >= 1 ? 'boot-text-reveal 0.8s cubic-bezier(0.16,1,0.3,1) both' : undefined,
        opacity: phase >= 1 ? undefined : 0,
      }}>
        <h1 className="font-syne text-3xl md:text-4xl font-extrabold text-white tracking-[0.35em]">ZENITH</h1>
      </div>

      <div style={{
        animation: phase >= 1 ? 'boot-subtitle 0.6s ease-out 0.3s both' : undefined,
        opacity: 0,
      }}>
        <p className="font-space text-[10px] md:text-[11px] tracking-[0.4em] text-z-muted mt-3 uppercase">Apex Intelligence Platform</p>
      </div>

      <div className="mt-6 h-[1px] bg-gradient-to-r from-transparent via-accent/40 to-transparent" style={{
        animation: phase >= 1 ? 'boot-line-expand 0.8s ease-out 0.5s both' : undefined,
        width: 0,
      }} />

      <div className="mt-10 w-48" style={{
        animation: phase >= 2 ? 'fade-in 0.4s ease-out both' : undefined,
        opacity: phase >= 2 ? undefined : 0,
      }}>
        <div className="flex items-center justify-between mb-2">
          <span className="font-fira text-[9px] text-z-muted tracking-[0.2em]">INITIALIZING</span>
          <div className="flex gap-1">
            {[0,1,2].map(i => (
              <div key={i} className="w-1 h-1 rounded-full bg-accent" style={{ animation: `pulse-dot 1s ease-in-out ${i * 0.2}s infinite` }} />
            ))}
          </div>
        </div>
        <div className="w-full h-[2px] bg-z-border rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-accent via-accent-light to-neon-cyan rounded-full" style={{ animation: 'boot-progress 1.8s ease-out both' }} />
        </div>
        <div className="flex justify-between mt-1.5">
          <span className="font-fira text-[8px] text-z-muted/50">v2.0.0</span>
          <span className="font-fira text-[8px] text-z-muted/50">SECURE</span>
        </div>
      </div>

      <div className="absolute top-6 left-6 font-fira text-[8px] text-z-muted/30 tracking-[0.15em]">SYS.BOOT</div>
      <div className="absolute top-6 right-6 font-fira text-[8px] text-z-muted/30 tracking-[0.15em]">2026.03</div>
      <div className="absolute bottom-6 left-6 font-fira text-[8px] text-z-muted/30">◆ ZENITH LABS</div>
      <div className="absolute bottom-6 right-6 font-fira text-[8px] text-z-muted/30">ENCRYPTED</div>

      <div className="absolute top-4 left-4 w-8 h-[1px] bg-z-border/30" />
      <div className="absolute top-4 left-4 w-[1px] h-8 bg-z-border/30" />
      <div className="absolute top-4 right-4 w-8 h-[1px] bg-z-border/30" style={{ marginLeft: 'auto' }} />
      <div className="absolute bottom-4 left-4 w-8 h-[1px] bg-z-border/30" />
      <div className="absolute bottom-4 right-4 w-8 h-[1px] bg-z-border/30" />
    </div>
  );
}
