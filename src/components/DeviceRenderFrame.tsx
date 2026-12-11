import React, { useState } from 'react';
import { STUDIO_RENDERS, VerifiedUnit } from '../data/catalog';

interface DeviceRenderFrameProps {
  unit: VerifiedUnit;
  aspectClass?: string;
  className?: string;
}

export const DeviceRenderFrame: React.FC<DeviceRenderFrameProps> = ({
  unit,
  aspectClass = 'aspect-square',
  className = '',
}) => {
  const [failed, setFailed] = useState(false);
  const render = STUDIO_RENDERS[unit.renderKey];
  const isPro = unit.category === 'pro-max' || unit.category === 'pro' || unit.modelId === '14-pro';

  return (
    <div
      className={`relative w-full overflow-hidden bg-[#111111] border border-[#2C2C2E] ${aspectClass} ${className}`}
    >
      {!failed ? (
        <img
          src={render.src}
          alt={`${unit.modelName} in ${unit.finish} — ${render.label}`}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="block w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        /* Monochrome technical CAD schematic fallback (Zero-Broken-Image Policy) */
        <div className="flex items-center justify-center w-full h-full bg-[#111111] p-6">
          <svg
            viewBox="0 0 180 220"
            className="w-3/4 h-3/4 text-[#F5F5F7]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
            aria-label={`Technical CAD schematic of ${unit.modelName}`}
          >
            <line x1="0" y1="110" x2="180" y2="110" stroke="#2C2C2E" strokeDasharray="3 3" />
            <line x1="90" y1="0" x2="90" y2="220" stroke="#2C2C2E" strokeDasharray="3 3" />
            <rect x="42" y="18" width="96" height="184" rx="18" stroke="#A1A1A6" strokeWidth="1.5" />
            <rect x="47" y="23" width="86" height="174" rx="14" stroke="#2C2C2E" />
            <rect x="53" y="29" width={isPro ? 40 : 32} height={isPro ? 40 : 38} rx="9" stroke="#D1D1D6" />
            <circle cx="64" cy="40" r="7" stroke="#F5F5F7" />
            <circle cx="64" cy="58" r="7" stroke="#F5F5F7" />
            {isPro && <circle cx="81" cy="49" r="7" stroke="#F5F5F7" />}
            <circle cx="90" cy="112" r="22" stroke="#2C2C2E" strokeDasharray="4 3" />
          </svg>
        </div>
      )}

      {/* Subtle corner finish swatch indicator */}
      <div className="pointer-events-none absolute bottom-2.5 left-2.5 flex items-center gap-1.5 bg-[#0A0A0A]/80 backdrop-blur-xs border border-[#2C2C2E] px-2 py-1 text-[10px] font-mono-tab text-[#F5F5F7]">
        <span
          className="inline-block w-2 h-2 rounded-full border border-white/30 shrink-0"
          style={{ backgroundColor: unit.finishHex }}
          aria-hidden="true"
        />
        <span className="truncate max-w-[130px]">{unit.finish}</span>
      </div>
    </div>
  );
};
