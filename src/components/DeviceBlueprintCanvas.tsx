import React, { useEffect, useRef, useState } from 'react';
import { VerifiedUnit } from '../data/catalog';

interface DeviceBlueprintCanvasProps {
  unit: VerifiedUnit;
  className?: string;
}

// Renders a monochrome technical CAD hardware elevation on #111111 with Cyber Silver & Signal Orange X-ray hover
function buildDeviceGrid(unit: VerifiedUnit): number[] {
  const grid = new Array<number>(32 * 32).fill(0);
  const isPro = unit.category === 'pro-max' || unit.category === 'pro' || unit.modelId === '14-pro';
  const isMini = unit.modelId === '13-mini';
  const isMax = unit.category === 'pro-max';

  const left = isMax ? 6 : isMini ? 9 : 7;
  const right = isMax ? 25 : isMini ? 22 : 24;
  const top = isMax ? 2 : isMini ? 5 : 3;
  const bottom = isMax ? 29 : isMini ? 26 : 28;

  for (let i = 0; i < 32; i += 4) {
    grid[15 * 32 + i] = 3;
    grid[i * 32 + 15] = 3;
  }

  for (let y = top; y <= bottom; y++) {
    for (let x = left; x <= right; x++) {
      const isCorner = (x === left || x === right) && (y === top || y === bottom);
      if (isCorner) continue;
      const isRail = x === left || x === right || y === top || y === bottom;
      grid[y * 32 + x] = isRail ? 1 : 2;
    }
  }

  const camLeft = left + 2;
  const camTop = top + 2;
  const camW = isPro ? 9 : 7;
  const camH = isPro ? 9 : 8;

  for (let y = camTop; y < camTop + camH; y++) {
    for (let x = camLeft; x < camLeft + camW; x++) {
      const edge =
        x === camLeft || x === camLeft + camW - 1 || y === camTop || y === camTop + camH - 1;
      grid[y * 32 + x] = edge ? 1 : 3;
    }
  }

  const drawLens = (cx: number, cy: number) => {
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        const px = cx + dx;
        const py = cy + dy;
        if (px >= 0 && px < 32 && py >= 0 && py < 32) {
          grid[py * 32 + px] = dx === 0 && dy === 0 ? 0 : 1;
        }
      }
    }
  };

  if (isPro) {
    drawLens(camLeft + 2, camTop + 2);
    drawLens(camLeft + 2, camTop + 6);
    drawLens(camLeft + 6, camTop + 4);
  } else if (unit.modelId === '16') {
    drawLens(camLeft + 2, camTop + 2);
    drawLens(camLeft + 2, camTop + 5);
  } else {
    drawLens(camLeft + 2, camTop + 2);
    drawLens(camLeft + 4, camTop + 5);
  }

  const mcx = Math.floor((left + right) / 2);
  const mcy = Math.floor((top + bottom) / 2) + 2;
  for (let y = mcy - 3; y <= mcy + 3; y++) {
    for (let x = mcx - 3; x <= mcx + 3; x++) {
      const d = Math.hypot(x - mcx, y - mcy);
      if (d >= 2.6 && d <= 3.3 && x > left && x < right && y > top && y < bottom) {
        grid[y * 32 + x] = 3;
      }
    }
  }

  return grid;
}

export const DeviceBlueprintCanvas: React.FC<DeviceBlueprintCanvasProps> = ({
  unit,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [xray, setXray] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const grid = buildDeviceGrid(unit);
    const pal = xray
      ? ['#0A0A0A', '#FF4D00', '#161618', '#525258']
      : ['#111111', '#E5E5EA', '#1E1E22', '#3A3A3F'];

    const size = 256;
    canvas.width = size;
    canvas.height = size;
    const cell = size / 32;

    for (let r = 0; r < 32; r++) {
      for (let c = 0; c < 32; c++) {
        const idx = grid[r * 32 + c];
        ctx.fillStyle = pal[idx] || pal[0];
        ctx.fillRect(c * cell, r * cell, cell, cell);
      }
    }
  }, [unit, xray]);

  return (
    <canvas
      ref={canvasRef}
      onMouseEnter={() => setXray(true)}
      onMouseLeave={() => setXray(false)}
      role="img"
      aria-label={`Monochrome CAD hardware elevation schematic of ${unit.modelName} in ${unit.finish}`}
      className={`block w-full aspect-square border border-[#2C2C2E] transition-colors duration-150 ${className}`}
    />
  );
};
