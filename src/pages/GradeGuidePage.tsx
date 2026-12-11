import React, { useState } from 'react';
import { INSPECTION_ZONES, MEDIA, STORE_META, TOKENS } from '../data/catalog';
import { GradeBadge } from '../components/GradeBadge';
import { MediaFrame } from '../components/MediaFrame';

export const GradeGuidePage: React.FC = () => {
  const [activeZoneId, setActiveZoneId] = useState<string>(INSPECTION_ZONES[0].id);
  const activeZone = INSPECTION_ZONES.find((z) => z.id === activeZoneId) || INSPECTION_ZONES[0];

  const gradeTable = [
    {
      grade: 'Sealed' as const,
      battery: '100% (0 cycles)',
      glass: 'Factory untouched',
      frame: 'Factory untouched',
      parts: '100% original Apple',
      warranty: '12 months + Apple coverage',
    },
    {
      grade: 'Grade A+' as const,
      battery: '95–100% (1–65 cycles)',
      glass: 'Zero visible marks at 20 cm',
      frame: 'Zero marks at arm’s length',
      parts: '100% original paired Apple',
      warranty: '12-month UNIT/16 warranty',
    },
    {
      grade: 'Grade A' as const,
      battery: '93–97% (50–120 cycles)',
      glass: 'Spotless when screen is lit',
      frame: 'Faint rail sheen or port hairline',
      parts: '100% original paired Apple',
      warranty: '12-month UNIT/16 warranty',
    },
  ];

  return (
    <section className="surface-obsidian min-h-[75vh] px-4 sm:px-6 lg:px-8 pt-12 pb-24">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12">
          <div className="lg:col-span-3">
            <p className="text-xs font-mono-tab text-[#FF4D00]">Grade Guide</p>
          </div>
          <div className="lg:col-span-9">
            <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight leading-none text-[#F5F5F7] headline-balance">
              42-point optical & electrical grading standard.
            </h1>
            <p className="mt-4 text-base text-[#98989D] max-w-2xl">
              Every device passes through our {STORE_META.location} metrology bench before receiving a serial code. No cracked frames, no aftermarket OLEDs, and no battery below 93% health ever enter our vault.
            </p>
          </div>
        </div>

        {/* Grade Tier Comparison Table */}
        <div className="overflow-x-auto border border-[#2C2C2E] bg-[#161618] mb-16">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#2C2C2E] bg-[#111111] text-xs font-mono-tab text-[#98989D]">
                <th className="py-3.5 px-4">Grade</th>
                <th className="py-3.5 px-4">Battery Cell</th>
                <th className="py-3.5 px-4">Display Glass</th>
                <th className="py-3.5 px-4">Chassis & Frame</th>
                <th className="py-3.5 px-4">Component Provenance</th>
                <th className="py-3.5 px-4">Warranty</th>
              </tr>
            </thead>
            <tbody>
              {gradeTable.map((row) => (
                <tr key={row.grade} className="border-b border-[#2C2C2E] text-xs font-mono-tab text-[#F5F5F7]">
                  <td className="py-4 px-4 whitespace-nowrap">
                    <GradeBadge grade={row.grade} />
                  </td>
                  <td className="py-4 px-4 font-semibold">{row.battery}</td>
                  <td className="py-4 px-4 text-[#98989D]">{row.glass}</td>
                  <td className="py-4 px-4 text-[#98989D]">{row.frame}</td>
                  <td className="py-4 px-4 text-[#F5F5F7]">{row.parts}</td>
                  <td className="py-4 px-4 text-[#98989D]">{row.warranty}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Interactive 6-Zone Hardware Inspection Blueprint */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-t border-[#2C2C2E] pt-10">
          <div className="lg:col-span-7">
            <div className="border border-[#2C2C2E] bg-[#111111] p-3">
              <svg
                viewBox="0 0 400 230"
                className="block w-full h-auto"
                shapeRendering="crispEdges"
                role="img"
                aria-label="Interactive 6-zone iPhone hardware diagnostic blueprint"
              >
                <rect x="0" y="0" width="400" height="230" fill={TOKENS.obsidian} />
                {INSPECTION_ZONES.map((zone) => {
                  const selected = zone.id === activeZoneId;
                  const { x, y, w, h, fill } = zone.plan;
                  return (
                    <g
                      key={zone.id}
                      onClick={() => setActiveZoneId(zone.id)}
                      onMouseEnter={() => setActiveZoneId(zone.id)}
                      className="cursor-pointer"
                    >
                      <rect
                        x={x * 10}
                        y={y * 10}
                        width={w * 10}
                        height={h * 10}
                        fill={selected ? TOKENS.accent : fill}
                        stroke={selected ? TOKENS.silver : TOKENS.border}
                        strokeWidth={selected ? 2 : 1}
                      />
                      <text
                        x={x * 10 + 10}
                        y={y * 10 + 22}
                        fill={selected ? TOKENS.obsidian : TOKENS.silver}
                        fontSize="10.5"
                        fontWeight="700"
                        fontFamily="Archivo, sans-serif"
                      >
                        {zone.name}
                      </text>
                      <text
                        x={x * 10 + 10}
                        y={y * 10 + 36}
                        fill={selected ? TOKENS.obsidian : TOKENS.silverMuted}
                        fontSize="8"
                        fontFamily="IBM Plex Mono, monospace"
                      >
                        {zone.tolerance}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
            <p className="mt-2.5 text-xs font-mono-tab text-[#98989D]">
              Select or hover any subsystem block above to inspect laboratory pass/fail thresholds.
            </p>
          </div>

          <div className="lg:col-span-5 border border-[#2C2C2E] p-6 bg-[#161618] text-[#F5F5F7]">
            <p className="text-xs font-mono-tab text-[#FF4D00]">{activeZone.subtitle}</p>
            <h2 className="mt-1 font-display text-2xl font-semibold">{activeZone.name}</h2>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 border-y border-[#2C2C2E] py-4 text-xs font-mono-tab">
              <div>
                <span className="block text-[#98989D]">Pass Threshold</span>
                <span className="font-semibold text-[#F5F5F7]">{activeZone.tolerance}</span>
              </div>
              <div>
                <span className="block text-[#98989D]">Bench Instruments</span>
                <span className="font-semibold text-[#F5F5F7]">{activeZone.instruments}</span>
              </div>
            </div>

            <ul className="mt-5 space-y-2.5 text-sm text-[#F5F5F7]/90">
              {activeZone.checks.map((chk) => (
                <li key={chk} className="flex items-start gap-2.5">
                  <span className="mt-2 inline-block w-1.5 h-1.5 bg-[#FF4D00] shrink-0" aria-hidden="true" />
                  <span>{chk}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-1.5 pt-4 border-t border-[#2C2C2E]">
              {INSPECTION_ZONES.map((z) => (
                <button
                  key={z.id}
                  type="button"
                  onClick={() => setActiveZoneId(z.id)}
                  aria-pressed={z.id === activeZoneId}
                  className={`px-2.5 py-1.5 text-xs font-mono-tab border whitespace-nowrap transition-colors ${
                    z.id === activeZoneId
                      ? 'bg-[#FF4D00] text-[#0A0A0A] border-[#FF4D00] font-semibold'
                      : 'bg-[#111111] text-[#F5F5F7] border-[#2C2C2E] hover:border-[#FF4D00]/70'
                  }`}
                >
                  {z.name.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Lab Photography */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
          <MediaFrame
            src={MEDIA.diagnosticBench.src}
            alt={MEDIA.diagnosticBench.alt}
            caption={MEDIA.diagnosticBench.caption}
            aspectClass="aspect-[16/10]"
          />
          <MediaFrame
            src={MEDIA.proTitanium.src}
            alt={MEDIA.proTitanium.alt}
            caption={MEDIA.proTitanium.caption}
            aspectClass="aspect-[16/10]"
          />
        </div>
      </div>
    </section>
  );
};
