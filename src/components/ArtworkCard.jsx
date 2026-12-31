import React from 'react';
import FlowerLogo from './FlowerLogo';

/**
 * Bespoke monochrome typographic & geometric poster compositions used for
 * secondary Playground & About visual slots so every tile looks gallery-grade.
 */
export default function ArtworkCard({ variant = 'type-grid', title = '', className = '' }) {
  if (variant === 'type-grid') {
    return (
      <div
        className={`relative w-full h-full bg-[#121212] flex flex-col justify-between p-6 overflow-hidden select-none ${className}`}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(245,241,232,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(245,241,232,0.18) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div className="relative z-10 flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#A7A39B]">
          <span>Form 02</span>
          <span>2026 Study</span>
        </div>
        <div className="relative z-10 my-auto flex flex-col items-center leading-[0.82]">
          <span className="font-display text-[clamp(3.2rem,8vw,5.4rem)] text-[#F5F1E8] tracking-tight">
            TYPO
          </span>
          <span className="font-bubble font-extrabold text-[clamp(2.8rem,7vw,4.6rem)] text-stroke-warm-thin -mt-2 rotate-[-4deg]">
            GRAPH
          </span>
          <span className="font-display text-[clamp(3.2rem,8vw,5.4rem)] text-[#F5F1E8] tracking-tight -mt-1">
            ICS.
          </span>
        </div>
        <div className="relative z-10 flex items-center justify-between border-t border-[rgba(245,241,232,0.15)] pt-3 text-[11px] uppercase tracking-[0.14em] text-[#77736D]">
          <span>{title || 'Grid Rhythm'}</span>
          <span>Editorial</span>
        </div>
      </div>
    );
  }

  if (variant === 'flower-study') {
    return (
      <div
        className={`relative w-full h-full bg-[#F5F1E8] text-[#0A0A0A] flex items-center justify-center p-8 overflow-hidden select-none ${className}`}
      >
        <div className="absolute inset-4 rounded-full border border-[#0A0A0A]/15" />
        <div className="absolute inset-10 rounded-full border border-dashed border-[#0A0A0A]/25 animate-slow-spin-reverse" />
        <div className="relative z-10 invert">
          <FlowerLogo size={148} showFace={true} spin={true} />
        </div>
        <span className="absolute bottom-4 left-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#0A0A0A]/65">
          Radial 09
        </span>
        <span className="absolute top-4 right-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#0A0A0A]/65">
          Vector
        </span>
      </div>
    );
  }

  if (variant === 'concentric-orbits') {
    return (
      <div
        className={`relative w-full h-full bg-[#111111] flex items-center justify-center overflow-hidden select-none ${className}`}
      >
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <g fill="none" stroke="#F5F1E8">
            {[28, 48, 68, 88, 108, 128, 148, 168, 188].map((r, i) => (
              <circle
                key={`a-${r}`}
                cx="178"
                cy="150"
                r={r}
                strokeOpacity={0.12 + i * 0.045}
                strokeWidth="1"
              />
            ))}
            {[28, 48, 68, 88, 108, 128, 148, 168].map((r, i) => (
              <circle
                key={`b-${r}`}
                cx="228"
                cy="150"
                r={r}
                strokeOpacity={0.1 + i * 0.04}
                strokeWidth="1"
                strokeDasharray={i % 2 === 0 ? '4 5' : 'none'}
              />
            ))}
          </g>
          <circle cx="178" cy="150" r="6" fill="#F5F1E8" />
          <circle cx="228" cy="150" r="6" fill="none" stroke="#F5F1E8" strokeWidth="2" />
        </svg>
        <span className="absolute bottom-4 right-5 text-[10px] uppercase tracking-[0.2em] text-[#A7A39B]">
          Orbit / Moiré
        </span>
      </div>
    );
  }

  if (variant === 'diagonal-poster') {
    return (
      <div
        className={`relative w-full h-full bg-[#141414] flex flex-col justify-between p-6 overflow-hidden select-none ${className}`}
      >
        <svg
          viewBox="0 0 300 400"
          className="absolute inset-0 w-full h-full opacity-90"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          {Array.from({ length: 14 }).map((_, i) => (
            <line
              key={i}
              x1={-60 + i * 32}
              y1="420"
              x2={80 + i * 32}
              y2="-20"
              stroke="#F5F1E8"
              strokeWidth={i % 3 === 0 ? '14' : '2'}
              strokeOpacity={i % 3 === 0 ? '0.92' : '0.28'}
            />
          ))}
        </svg>
        <div className="relative z-10 self-start bg-[#0A0A0A] px-3 py-1.5 border border-[rgba(245,241,232,0.28)]">
          <span className="font-display text-xl tracking-wide text-[#F5F1E8]">AXIS 07</span>
        </div>
        <div className="relative z-10 self-end bg-[#0A0A0A] px-3 py-1.5 border border-[rgba(245,241,232,0.28)] text-[11px] uppercase tracking-[0.16em] text-[#F5F1E8]">
          Diagonal Study
        </div>
      </div>
    );
  }

  // arch-study
  return (
    <div
      className={`relative w-full h-full bg-[#171717] flex items-end justify-center overflow-hidden select-none p-8 ${className}`}
    >
      <div className="relative w-full max-w-[260px] h-[88%] rounded-t-full border border-[rgba(245,241,232,0.5)] flex items-end justify-center p-5">
        <div className="w-full h-[86%] rounded-t-full bg-[#F5F1E8] flex flex-col items-center justify-center text-[#0A0A0A] p-4">
          <span className="font-display text-4xl leading-none tracking-tight">08</span>
          <span className="mt-2 text-[10px] font-semibold uppercase tracking-[0.2em]">
            Proportion
          </span>
          <div className="mt-5 w-10 h-10 rounded-full border-2 border-[#0A0A0A] flex items-center justify-center">
            <div className="w-2.5 h-2.5 rounded-full bg-[#0A0A0A]" />
          </div>
        </div>
      </div>
    </div>
  );
}
