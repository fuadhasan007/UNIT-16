import React from 'react';
import { layoutGlyphLines } from '../lib/glyphs';

interface BitmapTextProps {
  text: string;
  cellSize?: number;
  fill?: string;
  className?: string;
  ariaLabel?: string;
}

export const BitmapText: React.FC<BitmapTextProps> = ({
  text,
  cellSize = 8,
  fill = 'currentColor',
  className = '',
  ariaLabel,
}) => {
  const { cells, cols, rows } = layoutGlyphLines([text], 1);
  const cellW = cellSize * 1.18;
  const cellH = cellSize;
  const width = Math.ceil(cols * cellW);
  const height = Math.ceil(rows * cellH);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      shapeRendering="crispEdges"
      className={className}
      role={ariaLabel ? 'img' : undefined}
      aria-label={ariaLabel}
      aria-hidden={ariaLabel ? undefined : true}
    >
      {cells.map((c, idx) => (
        <rect
          key={idx}
          x={(c.x * cellW).toFixed(2)}
          y={(c.y * cellH).toFixed(2)}
          width={(cellW + 0.25).toFixed(2)}
          height={(cellH + 0.25).toFixed(2)}
          fill={fill}
        />
      ))}
    </svg>
  );
};
