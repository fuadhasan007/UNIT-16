import React, { useEffect, useRef, useState } from 'react';
import { TOKENS } from '../data/catalog';
import { layoutGlyphLines, mulberry32 } from '../lib/glyphs';

interface HeroMatrixCanvasProps {
  motionOn: boolean;
}

const MODEL_CODES = [
  { desktop: '16 PRO', mobile: ['16', 'PRO'], caption: 'iPhone 16 Pro · A18 Pro · Grade 5 Titanium · From $939' },
  { desktop: '15 PRO', mobile: ['15', 'PRO'], caption: 'iPhone 15 Pro · A17 Pro · 187 g Titanium · From $749' },
  { desktop: '14 PRO', mobile: ['14', 'PRO'], caption: 'iPhone 14 Pro · A16 Bionic · 120 Hz Steel · From $549' },
  { desktop: '13 MINI', mobile: ['13', 'MINI'], caption: 'iPhone 13 mini · 5.4" OLED · 141 g Archival · From $389' },
];

const SPARK_COLORS = [TOKENS.accent, '#FF7A3D', TOKENS.titanium];

interface Particle {
  sx: number;
  sy: number;
  tx: number;
  ty: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  delay: number;
  color: string;
  spark: boolean;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

export const HeroMatrixCanvas: React.FC<HeroMatrixCanvasProps> = ({ motionOn }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [cycleIdx, setCycleIdx] = useState(0);
  const stateRef = useRef({
    idx: 0,
    particles: [] as Particle[],
    morphStart: 0,
    morphDuration: 920,
    pointerX: -9999,
    pointerY: -9999,
    cssW: 0,
    cssH: 0,
    isMobile: false,
  });

  const getLayout = (idx: number, isMobile: boolean) => {
    const item = MODEL_CODES[idx];
    const lines = isMobile ? item.mobile : [item.desktop];
    const layout = layoutGlyphLines(lines, 1);
    const totalCols = isMobile ? 32 : Math.max(layout.cols, 54);
    const totalRows = isMobile ? 20 : 9;
    const offsetX = Math.floor((totalCols - layout.cols) / 2);
    return {
      totalCols,
      totalRows,
      cells: layout.cells.map((c) => ({ x: c.x + offsetX, y: c.y })),
    };
  };

  const triggerTarget = (nextIdx: number) => {
    stateRef.current.idx = nextIdx;
    setCycleIdx(nextIdx);

    const canvas = canvasRef.current;
    if (!canvas) return;
    const layout = getLayout(nextIdx, stateRef.current.isMobile);

    if (!motionOn) {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const { cssW, cssH } = stateRef.current;
      if (cssW <= 0 || cssH <= 0) return;
      const cellW = cssW / layout.totalCols;
      const cellH = cssH / layout.totalRows;
      ctx.fillStyle = TOKENS.obsidian;
      ctx.fillRect(0, 0, cssW, cssH);
      ctx.fillStyle = TOKENS.silver;
      layout.cells.forEach((c) => {
        ctx.fillRect(
          Math.floor(c.x * cellW),
          Math.floor(c.y * cellH),
          Math.ceil(cellW) - 1,
          Math.ceil(cellH) - 1
        );
      });
      return;
    }

    const rng = mulberry32(nextIdx * 997 + Date.now());
    const old = stateRef.current.particles;
    const count = Math.max(old.length, layout.cells.length);
    const next: Particle[] = [];
    for (let i = 0; i < count; i++) {
      const src = old[i % Math.max(1, old.length)] || {
        x: layout.cells[i % layout.cells.length].x,
        y: layout.cells[i % layout.cells.length].y,
      };
      const dst = layout.cells[i % layout.cells.length];
      const spark = rng() < 0.2;
      next.push({
        sx: src.x,
        sy: src.y,
        tx: dst.x,
        ty: dst.y,
        x: src.x,
        y: src.y,
        vx: 0,
        vy: 0,
        delay: (dst.x / layout.totalCols) * 240,
        color: spark ? SPARK_COLORS[Math.floor(rng() * SPARK_COLORS.length)] : TOKENS.silver,
        spark,
      });
    }
    stateRef.current.particles = next;
    stateRef.current.morphStart = performance.now();
    stateRef.current.morphDuration = 760;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let holdTimer = 0;

    const sizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      const isMobile = window.innerWidth < 768;
      stateRef.current.isMobile = isMobile;
      stateRef.current.cssW = rect.width;
      stateRef.current.cssH = rect.height;
      if (rect.width <= 0 || rect.height <= 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const buildInitial = (idx: number, fromRandom: boolean) => {
      const layout = getLayout(idx, stateRef.current.isMobile);
      const rng = mulberry32(idx * 919 + 42);
      const next: Particle[] = layout.cells.map((tc) => ({
        sx: fromRandom ? rng() * layout.totalCols : tc.x,
        sy: fromRandom ? rng() * layout.totalRows : tc.y,
        tx: tc.x,
        ty: tc.y,
        x: tc.x,
        y: tc.y,
        vx: 0,
        vy: 0,
        delay: fromRandom ? rng() * 340 : 0,
        color: rng() < 0.14 ? TOKENS.accent : TOKENS.silver,
        spark: rng() < 0.14,
      }));
      stateRef.current.particles = next;
      stateRef.current.morphStart = performance.now();
      stateRef.current.morphDuration = 1000;
    };

    const drawStatic = () => {
      sizeCanvas();
      const { cssW, cssH, isMobile, idx } = stateRef.current;
      if (cssW <= 0 || cssH <= 0) return;
      const layout = getLayout(idx, isMobile);
      const cellW = cssW / layout.totalCols;
      const cellH = cssH / layout.totalRows;

      ctx.fillStyle = TOKENS.obsidian;
      ctx.fillRect(0, 0, cssW, cssH);
      ctx.fillStyle = TOKENS.silver;

      for (let i = 0; i < layout.cells.length; i++) {
        const c = layout.cells[i];
        ctx.fillRect(
          Math.floor(c.x * cellW),
          Math.floor(c.y * cellH),
          Math.max(1, Math.ceil(cellW) - 1),
          Math.max(1, Math.ceil(cellH) - 1)
        );
      }
    };

    const renderFrame = (now: number) => {
      const { cssW, cssH, isMobile, idx, particles, morphStart, morphDuration, pointerX, pointerY } =
        stateRef.current;

      if (cssW > 0 && cssH > 0) {
        const layout = getLayout(idx, isMobile);
        const cellW = cssW / layout.totalCols;
        const cellH = cssH / layout.totalRows;
        const elapsed = now - morphStart;
        const repelRadius = Math.max(cellW * 4, 48);

        ctx.fillStyle = TOKENS.obsidian;
        ctx.fillRect(0, 0, cssW, cssH);

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const localT = Math.min(1, Math.max(0, (elapsed - p.delay) / morphDuration));
          const eased = easeOutCubic(localT);
          const baseX = p.sx + (p.tx - p.sx) * eased;
          const baseY = p.sy + (p.ty - p.sy) * eased;

          let pushX = 0;
          let pushY = 0;
          if (pointerX > -5000) {
            const px = (baseX + 0.5) * cellW;
            const py = (baseY + 0.5) * cellH;
            const dx = px - pointerX;
            const dy = py - pointerY;
            const dist = Math.hypot(dx, dy);
            if (dist > 0.01 && dist < repelRadius) {
              const strength = (1 - dist / repelRadius) * 1.5;
              pushX = (dx / dist) * strength;
              pushY = (dy / dist) * strength;
            }
          }

          if (localT >= 1 && pointerX < -5000 && Math.abs(p.x - p.tx) < 0.01 && Math.abs(p.y - p.ty) < 0.01) {
            p.x = p.tx;
            p.y = p.ty;
            p.vx = 0;
            p.vy = 0;
          } else {
            p.vx = (p.vx + (pushX - (p.x - baseX)) * 0.14) * 0.78;
            p.vy = (p.vy + (pushY - (p.y - baseY)) * 0.14) * 0.78;
            p.x += p.vx + (baseX - p.x) * 0.16;
            p.y += p.vy + (baseY - p.y) * 0.16;
          }

          ctx.fillStyle = p.spark && elapsed < 520 ? p.color : TOKENS.silver;
          ctx.fillRect(
            Math.floor(p.x * cellW),
            Math.floor(p.y * cellH),
            Math.max(1, Math.ceil(cellW) - 1),
            Math.max(1, Math.ceil(cellH) - 1)
          );
        }
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    const scheduleAutoCycle = () => {
      window.clearTimeout(holdTimer);
      if (!motionOn) return;
      holdTimer = window.setTimeout(() => {
        const nextIdx = (stateRef.current.idx + 1) % MODEL_CODES.length;
        triggerTarget(nextIdx);
        scheduleAutoCycle();
      }, 4500);
    };

    sizeCanvas();
    if (motionOn) {
      buildInitial(stateRef.current.idx, true);
      rafId = window.requestAnimationFrame(renderFrame);
      scheduleAutoCycle();
    } else {
      drawStatic();
    }

    const onResize = () => {
      const prevMobile = stateRef.current.isMobile;
      sizeCanvas();
      if (!motionOn) {
        drawStatic();
      } else if (prevMobile !== stateRef.current.isMobile) {
        triggerTarget(stateRef.current.idx);
      }
    };

    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(holdTimer);
      window.removeEventListener('resize', onResize);
    };
  }, [motionOn]);

  const handleCanvasClick = () => {
    const nextIdx = (stateRef.current.idx + 1) % MODEL_CODES.length;
    triggerTarget(nextIdx);
  };

  return (
    <div className="w-full">
      <button
        type="button"
        onClick={handleCanvasClick}
        aria-label={`Cycle featured iPhone model code. Currently showing ${MODEL_CODES[cycleIdx].desktop}. Click to cycle.`}
        className="block w-full text-left cursor-pointer border border-[#2C2C2E] bg-[#0A0A0A] p-3 sm:p-5 hover:border-[#FF4D00]/60 transition-colors"
      >
        <canvas
          ref={canvasRef}
          onPointerMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            stateRef.current.pointerX = e.clientX - rect.left;
            stateRef.current.pointerY = e.clientY - rect.top;
          }}
          onPointerLeave={() => {
            stateRef.current.pointerX = -9999;
            stateRef.current.pointerY = -9999;
          }}
          className="block w-full aspect-[32/20] md:aspect-[54/9.6]"
        />
      </button>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-4 border-t border-[#2C2C2E] pt-3 text-xs font-mono-tab text-[#98989D]">
        <span>{MODEL_CODES[cycleIdx].caption}</span>
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Select hero model code">
          {MODEL_CODES.map((m, idx) => (
            <button
              key={m.desktop}
              type="button"
              onClick={() => triggerTarget(idx)}
              aria-pressed={cycleIdx === idx}
              className={`px-3 py-1.5 border font-mono-tab text-[11px] font-semibold whitespace-nowrap transition-colors ${
                cycleIdx === idx
                  ? 'bg-[#FF4D00] text-[#0A0A0A] border-[#FF4D00]'
                  : 'bg-[#161618] text-[#F5F5F7] border-[#2C2C2E] hover:border-[#FF4D00]/70'
              }`}
            >
              {m.desktop}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
