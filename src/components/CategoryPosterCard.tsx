import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CategoryId, ProductCategory, TOKENS } from '../data/catalog';

interface CategoryPosterCardProps {
  category: ProductCategory;
  onSelect: (id: CategoryId) => void;
}

function buildHardwareMotif(motif: ProductCategory['motif'], phase: number): Array<{ x: number; y: number; hot?: boolean }> {
  const cells: Array<{ x: number; y: number; hot?: boolean }> = [];
  const cols = 18;
  const rows = 14;

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      let on = false;
      let hot = false;
      if (motif === 'triple-array') {
        const l1 = Math.hypot(x - 5.5, y - 4.2);
        const l2 = Math.hypot(x - 5.5, y - 9.8);
        const l3 = Math.hypot(x - 11.8, y - 7);
        const outer = x >= 2 && x <= 15 && y >= 1 && y <= 12 && (x === 2 || x === 15 || y === 1 || y === 12);
        const ring =
          (l1 >= 1.5 && l1 <= 2.6) ||
          (l2 >= 1.5 && l2 <= 2.6) ||
          (l3 >= 1.5 && l3 <= 2.6);
        const center = phase % 2 === 1 && (l1 < 0.95 || l2 < 0.95 || l3 < 0.95);
        on = outer || ring || center;
        hot = center;
      } else if (motif === 'pro-chassis') {
        const border = x >= 4 && x <= 13 && y >= 1 && y <= 12 && (x === 4 || x === 13 || y === 1 || y === 12);
        const island = y === 3 && x >= 7 && x <= 10;
        const scan = y === 5 + (phase % 6) && x >= 6 && x <= 11;
        on = border || island || scan;
        hot = scan;
      } else if (motif === 'dual-lens') {
        const l1 = Math.hypot(x - 8.5, y - 4.3);
        const l2 = Math.hypot(x - 8.5, y - 9.6);
        const frame = x >= 5 && x <= 12 && y >= 1 && y <= 12 && (x === 5 || x === 12 || y === 1 || y === 12);
        const pulse = phase % 2 === 1 && (l1 < 0.9 || l2 < 0.9);
        on = frame || (l1 >= 1.4 && l1 <= 2.4) || (l2 >= 1.4 && l2 <= 2.4) || pulse;
        hot = pulse;
      } else if (motif === 'battery-cell') {
        const shell =
          (x >= 2 && x <= 14 && y >= 3 && y <= 10 && (x === 2 || x === 14 || y === 3 || y === 10)) ||
          (x === 15 && y >= 5 && y <= 8);
        const fillLimit = 12 - (phase % 3);
        const bars = x >= 4 && x <= fillLimit && x % 2 === 0 && y >= 5 && y <= 8;
        on = shell || bars;
        hot = bars && x === fillLimit;
      }
      if (on) cells.push({ x, y, hot });
    }
  }
  return cells;
}

export const CategoryPosterCard: React.FC<CategoryPosterCardProps> = ({ category, onSelect }) => {
  const [phase, setPhase] = useState(0);
  const cells = buildHardwareMotif(category.motif, phase);

  return (
    <button
      type="button"
      onClick={() => onSelect(category.id)}
      onMouseEnter={() => setPhase((p) => (p + 1) % 6)}
      onFocus={() => setPhase((p) => (p + 1) % 6)}
      className="unit-card group flex flex-col w-full h-full text-left"
    >
      <div className="w-full border-b border-[#2C2C2E] bg-[#111111] p-4">
        <svg
          viewBox="0 0 180 140"
          className="block w-full h-auto"
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          <rect x="0" y="0" width="180" height="140" fill={TOKENS.stage} />
          {cells.map((c, idx) => (
            <rect
              key={idx}
              x={c.x * 10 + 1}
              y={c.y * 10 + 1}
              width={8}
              height={8}
              fill={c.hot ? TOKENS.accent : category.accent}
            />
          ))}
        </svg>
      </div>
      <div className="flex flex-1 flex-col justify-between gap-6 p-5">
        <div>
          <h3 className="font-display text-2xl font-semibold tracking-tight leading-tight text-[#F5F5F7] group-hover:text-[#FF4D00] transition-colors">
            {category.label}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#98989D]">{category.desc}</p>
        </div>
        <div className="flex items-end justify-between gap-2 border-t border-[#2C2C2E] pt-3 text-xs font-mono-tab text-[#F5F5F7]/85">
          <span>{category.detail}</span>
          <ArrowUpRight className="w-4 h-4 shrink-0 text-[#FF4D00] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </button>
  );
};
