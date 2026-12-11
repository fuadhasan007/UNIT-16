import React, { useMemo, useState } from 'react';
import { GRADE_COLORS, GradeId, STORE_META, TOKENS, VERIFIED_UNITS } from '../data/catalog';
import { mulberry32 } from '../lib/glyphs';

interface LiveStockGridProps {
  bagCount?: number;
  onInteract?: () => void;
}

interface StockCell {
  idx: number;
  grade: GradeId;
  fill: string;
  label: string;
}

export const LiveStockGrid: React.FC<LiveStockGridProps> = ({
  bagCount = 0,
  onInteract,
}) => {
  const [hoveredUnit, setHoveredUnit] = useState<string | null>(null);
  const [highlightGrade, setHighlightGrade] = useState<GradeId | 'all'>('all');

  const cols = 30;
  const rows = 16; // 480 inspected iPhones in stock
  const sealedCount = STORE_META.stockBreakdown.Sealed; // 112
  const aPlusCount = STORE_META.stockBreakdown['Grade A+']; // 218
  const aCount = STORE_META.stockBreakdown['Grade A']; // 150

  const cells = useMemo<StockCell[]>(() => {
    const rng = mulberry32(202816);
    const list: StockCell[] = [];
    for (let i = 0; i < STORE_META.totalStock; i++) {
      let grade: GradeId = 'Grade A';
      if (i < sealedCount) grade = 'Sealed';
      else if (i < sealedCount + aPlusCount) grade = 'Grade A+';

      const sampleUnit = VERIFIED_UNITS[Math.floor(rng() * VERIFIED_UNITS.length)];
      const batt =
        grade === 'Sealed'
          ? 100
          : grade === 'Grade A+'
          ? 96 + Math.floor(rng() * 5)
          : 93 + Math.floor(rng() * 5);

      list.push({
        idx: i,
        grade,
        fill: GRADE_COLORS[grade].fill,
        label: `Unit #${String(i + 1).padStart(3, '0')} · ${sampleUnit.modelName} ${sampleUnit.storage} · ${grade} · ${batt}% Battery`,
      });
    }
    return list;
  }, [sealedCount, aPlusCount]);

  return (
    <figure className="w-full">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter stock grid by cosmetic grade">
          <button
            type="button"
            onClick={() => setHighlightGrade('all')}
            aria-pressed={highlightGrade === 'all'}
            className={`rounded-full px-3.5 py-1.5 text-xs font-mono-tab font-semibold border whitespace-nowrap transition-colors ${
              highlightGrade === 'all'
                ? 'bg-[#FF4D00] text-[#0A0A0A] border-[#FF4D00]'
                : 'bg-[#161618] text-[#F5F5F7] border-[#2C2C2E] hover:border-[#FF4D00]/70'
            }`}
          >
            All 480 In Stock
          </button>
          {(['Sealed', 'Grade A+', 'Grade A'] as GradeId[]).map((g) => {
            const active = highlightGrade === g;
            const count = STORE_META.stockBreakdown[g];
            return (
              <button
                key={g}
                type="button"
                onClick={() => setHighlightGrade(active ? 'all' : g)}
                aria-pressed={active}
                className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-mono-tab font-semibold border whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-[#FF4D00] text-[#0A0A0A] border-[#FF4D00]'
                    : 'bg-[#161618] text-[#F5F5F7] border-[#2C2C2E] hover:border-[#F5F5F7]/60'
                }`}
              >
                <span
                  className="inline-block w-2 h-2 rounded-full"
                  style={{ backgroundColor: active ? '#0A0A0A' : GRADE_COLORS[g].fill }}
                />
                {g} ({count})
              </button>
            );
          })}
        </div>

        <span className="text-xs font-mono-tab text-[#98989D]">
          {bagCount > 0 ? `${bagCount} reserved in your bag` : '1 square = 1 inspected iPhone in vault'}
        </span>
      </div>

      <div
        onClick={onInteract}
        className={`w-full border border-[#2C2C2E] bg-[#111111] p-2.5 ${onInteract ? 'cursor-pointer' : ''}`}
      >
        <svg
          viewBox={`0 0 ${cols * 14} ${rows * 14}`}
          className="block w-full h-auto"
          shapeRendering="crispEdges"
          role="img"
          aria-label={`Live verified stock grid: ${sealedCount} Sealed, ${aPlusCount} Grade A+, ${aCount} Grade A inspected iPhones in stock.`}
        >
          {cells.map((cell) => {
            const c = cell.idx % cols;
            const r = Math.floor(cell.idx / cols);
            const inBag = cell.idx < bagCount;
            const dimmed = highlightGrade !== 'all' && cell.grade !== highlightGrade && !inBag;
            const fill = inBag
              ? TOKENS.silver
              : dimmed
              ? '#1E1E22'
              : cell.fill;
            return (
              <rect
                key={cell.idx}
                x={c * 14 + 1}
                y={r * 14 + 1}
                width={12}
                height={12}
                fill={fill}
                onMouseEnter={() =>
                  setHoveredUnit(inBag ? `Unit #${String(cell.idx + 1).padStart(3, '0')} · Reserved in your shopping bag` : cell.label)
                }
                onMouseLeave={() => setHoveredUnit(null)}
              />
            );
          })}
        </svg>
      </div>

      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-4 text-xs font-mono-tab text-[#98989D]">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <span className="inline-flex items-center gap-2 text-[#F5F5F7]">
            <span className="inline-block w-2.5 h-2.5" style={{ backgroundColor: GRADE_COLORS.Sealed.fill }} />
            Sealed ({sealedCount})
          </span>
          <span className="inline-flex items-center gap-2 text-[#F5F5F7]">
            <span className="inline-block w-2.5 h-2.5" style={{ backgroundColor: GRADE_COLORS['Grade A+'].fill }} />
            Grade A+ ({aPlusCount})
          </span>
          <span className="inline-flex items-center gap-2 text-[#F5F5F7]">
            <span className="inline-block w-2.5 h-2.5" style={{ backgroundColor: GRADE_COLORS['Grade A'].fill }} />
            Grade A ({aCount})
          </span>
          {bagCount > 0 && (
            <span className="inline-flex items-center gap-2 font-semibold text-[#F5F5F7]">
              <span className="inline-block w-2.5 h-2.5 border border-[#FF4D00]" style={{ backgroundColor: TOKENS.silver }} />
              In your bag ({bagCount})
            </span>
          )}
        </div>
        <span className="text-[#F5F5F7] font-medium">
          {hoveredUnit || 'Hover any square to inspect unit serial, grade & battery'}
        </span>
      </figcaption>
    </figure>
  );
};
