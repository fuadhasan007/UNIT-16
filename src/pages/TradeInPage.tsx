import React, { useMemo, useState } from 'react';
import { ArrowRight, Check, Download } from 'lucide-react';
import {
  formatUsd,
  getModelSpec,
  MODEL_SPECS,
  StorageOption,
  STORE_META,
  TOKENS,
} from '../data/catalog';
import { downloadTextFile, layoutGlyphLines } from '../lib/glyphs';

export interface TradeInCredit {
  label: string;
  amount: number;
  modelId: string;
  storage: StorageOption;
}

interface TradeInPageProps {
  activeCredit: TradeInCredit | null;
  onApplyCredit: (credit: TradeInCredit) => void;
  onNavigate: (hash: string) => void;
}

const STORAGE_BONUS: Record<StorageOption, number> = {
  '128 GB': 0,
  '256 GB': 45,
  '512 GB': 95,
  '1 TB': 145,
};

const BATTERY_ADJUST: Record<'95-100' | '85-94' | 'under-85', { label: string; delta: number }> = {
  '95-100': { label: '95–100% Original Cell', delta: 35 },
  '85-94': { label: '85–94% Healthy Cell', delta: 0 },
  'under-85': { label: 'Under 85% (Service)', delta: -75 },
};

const SCREEN_ADJUST: Record<'flawless' | 'micro' | 'cracked', { label: string; delta: number }> = {
  flawless: { label: 'Flawless Glass', delta: 0 },
  micro: { label: 'Light Micro-Scratches', delta: -45 },
  cracked: { label: 'Cracked OLED / Glass', delta: -190 },
};

const FRAME_ADJUST: Record<'mint' | 'wear' | 'dented', { label: string; delta: number }> = {
  mint: { label: 'Mint Frame & Back', delta: 0 },
  wear: { label: 'Light Rail Wear', delta: -30 },
  dented: { label: 'Dented / Cracked Back', delta: -115 },
};

export const TradeInPage: React.FC<TradeInPageProps> = ({
  activeCredit,
  onApplyCredit,
  onNavigate,
}) => {
  // Part A: Spec Comparator State
  const [modelAId, setModelAId] = useState<string>('16-pro');
  const [modelBId, setModelBId] = useState<string>('15-pro');
  const [modelCId, setModelCId] = useState<string>('13-mini');
  const [diffOnly, setDiffOnly] = useState<boolean>(false);

  // Part B: Trade-In Estimator State
  const [tradeModelId, setTradeModelId] = useState<string>('15-pro');
  const [tradeStorage, setTradeStorage] = useState<StorageOption>('256 GB');
  const [tradeBattery, setTradeBattery] = useState<'95-100' | '85-94' | 'under-85'>('95-100');
  const [tradeScreen, setTradeScreen] = useState<'flawless' | 'micro' | 'cracked'>('flawless');
  const [tradeFrame, setTradeFrame] = useState<'mint' | 'wear' | 'dented'>('mint');
  const [ownerTag, setOwnerTag] = useState<string>('ZURICH CLIENT');
  const [appliedToast, setAppliedToast] = useState<boolean>(false);

  const specA = getModelSpec(modelAId);
  const specB = getModelSpec(modelBId);
  const specC = getModelSpec(modelCId);

  const comparisonRows = useMemo(() => {
    const rows = [
      { label: 'Silicon / Node', a: specA.chip, b: specB.chip, c: specC.chip },
      { label: 'Memory (RAM)', a: specA.ram, b: specB.ram, c: specC.ram },
      { label: 'Display Panel', a: specA.display, b: specB.display, c: specC.display },
      { label: 'Refresh Rate', a: specA.refreshHz, b: specB.refreshHz, c: specC.refreshHz },
      { label: 'Peak Luminance', a: specA.brightnessNits, b: specB.brightnessNits, c: specC.brightnessNits },
      { label: 'Camera Array', a: specA.camera, b: specB.camera, c: specC.camera },
      { label: 'Chassis Alloy', a: specA.chassis, b: specB.chassis, c: specC.chassis },
      { label: 'Port & Transfer', a: specA.connector, b: specB.connector, c: specC.connector },
      { label: 'Mass (Grams)', a: `${specA.weightGrams} g`, b: `${specB.weightGrams} g`, c: `${specC.weightGrams} g` },
      { label: 'Nominal Cell', a: `${specA.batteryMah} mAh`, b: `${specB.batteryMah} mAh`, c: `${specC.batteryMah} mAh` },
      { label: 'UNIT/16 Starting', a: formatUsd(specA.startingPrice), b: formatUsd(specB.startingPrice), c: formatUsd(specC.startingPrice) },
    ];
    if (!diffOnly) return rows;
    return rows.filter((r) => !(r.a === r.b && r.b === r.c));
  }, [specA, specB, specC, diffOnly]);

  // Trade-In Calculation
  const tradeSpec = getModelSpec(tradeModelId);
  const storageBonus = STORAGE_BONUS[tradeStorage];
  const batteryDelta = BATTERY_ADJUST[tradeBattery].delta;
  const screenDelta = SCREEN_ADJUST[tradeScreen].delta;
  const frameDelta = FRAME_ADJUST[tradeFrame].delta;
  const estimatedCredit = Math.max(
    40,
    Math.round((tradeSpec.baseTradeIn + storageBonus + batteryDelta + screenDelta + frameDelta) / 5) * 5
  );

  const handleApplyTradeIn = () => {
    onApplyCredit({
      label: `${tradeSpec.name} (${tradeStorage} · ${BATTERY_ADJUST[tradeBattery].label})`,
      amount: estimatedCredit,
      modelId: tradeSpec.id,
      storage: tradeStorage,
    });
    setAppliedToast(true);
    window.setTimeout(() => setAppliedToast(false), 3000);
  };

  // Printable 320x480 Obsidian & Signal Orange Swiss Valuation Voucher SVG
  const logoLayout = layoutGlyphLines([STORE_META.name], 1);
  const voucherSvgString = (() => {
    const lCell = 2.8;
    const logoRects = logoLayout.cells
      .map(
        (c) =>
          `<rect x="${(18 + c.x * lCell * 1.15).toFixed(1)}" y="${(14 + c.y * lCell).toFixed(1)}" width="${(lCell * 1.15).toFixed(1)}" height="${lCell.toFixed(1)}" fill="${TOKENS.silver}"/>`
      )
      .join('');
    const safeOwner = (ownerTag.trim() || 'CLIENT ESTIMATE')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
    const strip = [TOKENS.accent, TOKENS.silver, TOKENS.titanium, TOKENS.slate, TOKENS.border];
    const stripRects = Array.from({ length: 16 }, (_, i) => {
      return `<rect x="${i * 20}" y="448" width="20" height="32" fill="${strip[i % strip.length]}"/>`;
    }).join('');

    return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 480" width="320" height="480" shape-rendering="crispEdges">
  <rect x="0" y="0" width="320" height="480" fill="${TOKENS.space}"/>
  <rect x="0" y="0" width="320" height="54" fill="${TOKENS.obsidian}"/>
  <line x1="0" y1="54" x2="320" y2="54" stroke="${TOKENS.border}" stroke-width="1"/>
  ${logoRects}
  <text x="18" y="92" font-family="IBM Plex Mono, monospace" font-size="11" fill="${TOKENS.accent}">TRADE-IN VALUATION VOUCHER</text>
  <rect x="18" y="108" width="284" height="104" fill="${TOKENS.obsidian}" stroke="${TOKENS.border}" stroke-width="1"/>
  <text x="32" y="142" font-family="IBM Plex Mono, monospace" font-size="11" fill="${TOKENS.silverMuted}">ESTIMATED INSTANT CREDIT</text>
  <text x="32" y="192" font-family="Archivo, Helvetica Neue, sans-serif" font-size="44" font-weight="700" fill="${TOKENS.accent}">${formatUsd(estimatedCredit)}</text>
  <text x="18" y="248" font-family="Archivo, Helvetica Neue, sans-serif" font-size="22" font-weight="700" fill="${TOKENS.silver}">${tradeSpec.name}</text>
  <text x="18" y="274" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="${TOKENS.titanium}">${tradeStorage} · ${BATTERY_ADJUST[tradeBattery].label}</text>
  <text x="18" y="296" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="${TOKENS.silverMuted}">${SCREEN_ADJUST[tradeScreen].label} · ${FRAME_ADJUST[tradeFrame].label}</text>
  <line x1="18" y1="322" x2="302" y2="322" stroke="${TOKENS.border}" stroke-width="1"/>
  <text x="18" y="352" font-family="Archivo, Helvetica Neue, sans-serif" font-size="16" font-weight="700" fill="${TOKENS.silver}">${safeOwner}</text>
  <text x="18" y="380" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="${TOKENS.silverMuted}">LOCKED 14 DAYS · PREPAID COURIER KIT</text>
  <text x="18" y="400" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="${TOKENS.silverMuted}">UNIT/16 METROLOGY · TALSTRASSE 84, ZURICH</text>
  ${stripRects}
</svg>`;
  })();

  const handleDownloadVoucher = () => {
    downloadTextFile(
      `unit16-trade-in-${tradeSpec.id}.svg`,
      voucherSvgString,
      'image/svg+xml;charset=utf-8'
    );
  };

  return (
    <section className="surface-obsidian min-h-[85vh] px-4 sm:px-6 lg:px-8 pt-12 pb-24">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10">
          <div className="lg:col-span-3">
            <p className="text-xs font-mono-tab text-[#FF4D00]">Spec Lab & Trade-In</p>
          </div>
          <div className="lg:col-span-9">
            <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight leading-none text-[#F5F5F7] headline-balance">
              iPhone Spec Comparator & Trade-In Estimator.
            </h1>
            <p className="mt-4 text-base text-[#98989D] max-w-2xl">
              Compare exact hardware architecture side by side, then calculate your instant trade-in credit and apply it directly to your UNIT/16 bag.
            </p>
          </div>
        </div>

        {/* PART 1: INTERACTIVE IPHONE SPEC COMPARATOR */}
        <div className="border-t border-[#2C2C2E] pt-10 pb-16">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-mono-tab text-[#FF4D00]">01. Hardware comparator</p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#F5F5F7]">
                Side-by-side architecture diff
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setDiffOnly((d) => !d)}
              aria-pressed={diffOnly}
              className={`h-10 px-4 text-xs font-mono-tab font-semibold border whitespace-nowrap transition-colors ${
                diffOnly
                  ? 'bg-[#FF4D00] text-[#0A0A0A] border-[#FF4D00]'
                  : 'bg-[#161618] text-[#F5F5F7] border-[#2C2C2E] hover:border-[#FF4D00]'
              }`}
            >
              {diffOnly ? 'Showing differences only' : 'Highlight differences only'}
            </button>
          </div>

          <div className="overflow-x-auto border border-[#2C2C2E] bg-[#161618]">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-[#2C2C2E] bg-[#111111]">
                  <th className="p-4 text-xs font-mono-tab text-[#98989D] w-[22%]">Specification</th>
                  {[
                    { val: modelAId, set: setModelAId, label: 'Slot A' },
                    { val: modelBId, set: setModelBId, label: 'Slot B' },
                    { val: modelCId, set: setModelCId, label: 'Slot C' },
                  ].map((slot) => (
                    <th key={slot.label} className="p-4 w-[26%]">
                      <label className="block text-[11px] font-mono-tab text-[#FF4D00] mb-1.5">
                        {slot.label}
                      </label>
                      <select
                        value={slot.val}
                        onChange={(e) => slot.set(e.target.value)}
                        aria-label={`Select iPhone for ${slot.label}`}
                        className="w-full h-10 px-3 bg-[#161618] border border-[#2C2C2E] text-[#F5F5F7] font-display text-sm font-semibold focus:border-[#FF4D00] focus:outline-none"
                      >
                        {MODEL_SPECS.map((m) => (
                          <option key={m.id} value={m.id}>
                            {m.name}
                          </option>
                        ))}
                      </select>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => {
                  const differs = !(row.a === row.b && row.b === row.c);
                  return (
                    <tr
                      key={row.label}
                      className={`border-b border-[#2C2C2E] text-xs font-mono-tab ${
                        differs ? 'text-[#F5F5F7]' : 'text-[#98989D]/70'
                      }`}
                    >
                      <td className="p-4 text-[#98989D] font-medium">{row.label}</td>
                      <td className="p-4">{row.a}</td>
                      <td className="p-4">{row.b}</td>
                      <td className="p-4">{row.c}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* PART 2: INTERACTIVE TRADE-IN VALUE ESTIMATOR */}
        <div className="border-t border-[#2C2C2E] pt-12">
          <div className="mb-8">
            <p className="text-xs font-mono-tab text-[#FF4D00]">02. Instant trade-in calculator</p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#F5F5F7]">
              Lock your valuation and apply it at checkout
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Estimator Controls */}
            <div className="lg:col-span-8 space-y-6">
              {/* Model Picker */}
              <div>
                <p className="text-xs font-mono-tab text-[#98989D] mb-2">Current iPhone model</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {MODEL_SPECS.map((m) => {
                    const active = tradeModelId === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => {
                          setTradeModelId(m.id);
                          if (!m.storages.includes(tradeStorage)) {
                            setTradeStorage(m.storages[0]);
                          }
                        }}
                        aria-pressed={active}
                        className={`p-3 border text-left transition-colors ${
                          active
                            ? 'bg-[#FF4D00] text-[#0A0A0A] border-[#FF4D00]'
                            : 'bg-[#161618] text-[#F5F5F7] border-[#2C2C2E] hover:border-[#FF4D00]/70'
                        }`}
                      >
                        <div className="font-display text-sm font-semibold">{m.name.replace('iPhone ', '')}</div>
                        <div className="mt-0.5 text-[11px] font-mono-tab opacity-80">
                          Base {formatUsd(m.baseTradeIn)}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Storage */}
              <div>
                <p className="text-xs font-mono-tab text-[#98989D] mb-2">Storage capacity</p>
                <div className="flex flex-wrap gap-2">
                  {tradeSpec.storages.map((st) => {
                    const active = tradeStorage === st;
                    return (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setTradeStorage(st)}
                        aria-pressed={active}
                        className={`h-10 px-4 text-xs font-mono-tab font-semibold border whitespace-nowrap transition-colors ${
                          active
                            ? 'bg-[#FF4D00] text-[#0A0A0A] border-[#FF4D00]'
                            : 'bg-[#161618] text-[#F5F5F7] border-[#2C2C2E] hover:border-[#FF4D00]/70'
                        }`}
                      >
                        {st} {STORAGE_BONUS[st] > 0 ? `(+${formatUsd(STORAGE_BONUS[st])})` : ''}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Battery Health */}
              <div>
                <p className="text-xs font-mono-tab text-[#98989D] mb-2">Battery health (Settings → Battery)</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {(['95-100', '85-94', 'under-85'] as const).map((key) => {
                    const active = tradeBattery === key;
                    const opt = BATTERY_ADJUST[key];
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setTradeBattery(key)}
                        aria-pressed={active}
                        className={`p-3 border text-left text-xs font-mono-tab transition-colors ${
                          active
                            ? 'bg-[#FF4D00] text-[#0A0A0A] border-[#FF4D00] font-semibold'
                            : 'bg-[#161618] text-[#F5F5F7] border-[#2C2C2E] hover:border-[#FF4D00]/70'
                        }`}
                      >
                        <div>{opt.label}</div>
                        <div className="mt-1 opacity-80">
                          {opt.delta > 0 ? `+${formatUsd(opt.delta)}` : opt.delta < 0 ? `-${formatUsd(Math.abs(opt.delta))}` : '$0 adj'}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Screen & Frame Condition */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="text-xs font-mono-tab text-[#98989D] mb-2">OLED screen condition</p>
                  <div className="space-y-2">
                    {(['flawless', 'micro', 'cracked'] as const).map((key) => {
                      const active = tradeScreen === key;
                      const opt = SCREEN_ADJUST[key];
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setTradeScreen(key)}
                          aria-pressed={active}
                          className={`w-full flex items-center justify-between px-3.5 py-2.5 border text-xs font-mono-tab transition-colors ${
                            active
                              ? 'bg-[#FF4D00] text-[#0A0A0A] border-[#FF4D00] font-semibold'
                              : 'bg-[#161618] text-[#F5F5F7] border-[#2C2C2E] hover:border-[#FF4D00]/70'
                          }`}
                        >
                          <span>{opt.label}</span>
                          <span>{opt.delta === 0 ? 'Full value' : `-${formatUsd(Math.abs(opt.delta))}`}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-mono-tab text-[#98989D] mb-2">Titanium / aluminum housing</p>
                  <div className="space-y-2">
                    {(['mint', 'wear', 'dented'] as const).map((key) => {
                      const active = tradeFrame === key;
                      const opt = FRAME_ADJUST[key];
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setTradeFrame(key)}
                          aria-pressed={active}
                          className={`w-full flex items-center justify-between px-3.5 py-2.5 border text-xs font-mono-tab transition-colors ${
                            active
                              ? 'bg-[#FF4D00] text-[#0A0A0A] border-[#FF4D00] font-semibold'
                              : 'bg-[#161618] text-[#F5F5F7] border-[#2C2C2E] hover:border-[#FF4D00]/70'
                          }`}
                        >
                          <span>{opt.label}</span>
                          <span>{opt.delta === 0 ? 'Full value' : `-${formatUsd(Math.abs(opt.delta))}`}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Valuation Action Bar */}
              <div className="border border-[#FF4D00]/70 bg-[#161618] p-6 flex flex-wrap items-center justify-between gap-6">
                <div>
                  <p className="text-xs font-mono-tab text-[#FF4D00]">Instant UNIT/16 Trade-In Credit</p>
                  <p className="mt-1 font-display text-4xl font-bold text-[#F5F5F7] font-mono-tab">
                    {formatUsd(estimatedCredit)}
                  </p>
                  <p className="mt-1 text-xs font-mono-tab text-[#98989D]">
                    {tradeSpec.name} · {tradeStorage} · Guaranteed for 14 days
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleApplyTradeIn}
                    className="swiss-cta h-12 px-6 text-sm whitespace-nowrap"
                  >
                    <span className="inline-flex items-center gap-2">
                      {appliedToast ? <Check className="w-4 h-4" /> : null}
                      {appliedToast ? 'Credit Applied to Bag' : 'Apply Credit to Checkout'}
                    </span>
                  </button>
                  {activeCredit && (
                    <button
                      type="button"
                      onClick={() => onNavigate('#/buy')}
                      className="inline-flex items-center gap-1.5 h-12 px-4 border border-[#FF4D00] bg-[#111111] text-xs font-mono-tab font-semibold text-[#FF4D00] hover:bg-[#FF4D00] hover:text-[#0A0A0A] whitespace-nowrap transition-colors"
                    >
                      Go to Buy Now
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Printable Valuation Voucher Preview */}
            <div className="lg:col-span-4">
              <div className="border border-[#2C2C2E] p-3 bg-[#111111]">
                <svg
                  viewBox="0 0 320 480"
                  className="block w-full h-auto"
                  shapeRendering="crispEdges"
                  role="img"
                  aria-label={`Printable trade-in valuation slip for ${tradeSpec.name} worth ${formatUsd(estimatedCredit)}`}
                >
                  <rect x="0" y="0" width="320" height="480" fill={TOKENS.space} />
                  <rect x="0" y="0" width="320" height="54" fill={TOKENS.obsidian} />
                  <line x1="0" y1="54" x2="320" y2="54" stroke={TOKENS.border} strokeWidth="1" />
                  {logoLayout.cells.map((c, idx) => (
                    <rect
                      key={idx}
                      x={18 + c.x * 2.8 * 1.15}
                      y={14 + c.y * 2.8}
                      width={2.8 * 1.15}
                      height={2.8}
                      fill={TOKENS.silver}
                    />
                  ))}
                  <text x="18" y="92" fontFamily="IBM Plex Mono, monospace" fontSize="11" fill={TOKENS.accent}>
                    TRADE-IN VALUATION VOUCHER
                  </text>
                  <rect x="18" y="108" width="284" height="104" fill={TOKENS.obsidian} stroke={TOKENS.border} strokeWidth="1" />
                  <text x="32" y="142" fontFamily="IBM Plex Mono, monospace" fontSize="11" fill={TOKENS.silverMuted}>
                    ESTIMATED INSTANT CREDIT
                  </text>
                  <text
                    x="32"
                    y="192"
                    fontFamily="Archivo, Helvetica Neue, sans-serif"
                    fontSize="44"
                    fontWeight="700"
                    fill={TOKENS.accent}
                  >
                    {formatUsd(estimatedCredit)}
                  </text>
                  <text
                    x="18"
                    y="248"
                    fontFamily="Archivo, Helvetica Neue, sans-serif"
                    fontSize="22"
                    fontWeight="700"
                    fill={TOKENS.silver}
                  >
                    {tradeSpec.name}
                  </text>
                  <text x="18" y="274" fontFamily="IBM Plex Mono, monospace" fontSize="11.5" fill={TOKENS.titanium}>
                    {tradeStorage} · {BATTERY_ADJUST[tradeBattery].label}
                  </text>
                  <text x="18" y="296" fontFamily="IBM Plex Mono, monospace" fontSize="11.5" fill={TOKENS.silverMuted}>
                    {SCREEN_ADJUST[tradeScreen].label} · {FRAME_ADJUST[tradeFrame].label}
                  </text>
                  <line x1="18" y1="322" x2="302" y2="322" stroke={TOKENS.border} strokeWidth="1" />
                  <text
                    x="18"
                    y="352"
                    fontFamily="Archivo, Helvetica Neue, sans-serif"
                    fontSize="16"
                    fontWeight="700"
                    fill={TOKENS.silver}
                  >
                    {ownerTag.trim() || 'CLIENT ESTIMATE'}
                  </text>
                  <text x="18" y="380" fontFamily="IBM Plex Mono, monospace" fontSize="10.5" fill={TOKENS.silverMuted}>
                    LOCKED 14 DAYS · PREPAID COURIER KIT
                  </text>
                  <text x="18" y="400" fontFamily="IBM Plex Mono, monospace" fontSize="10.5" fill={TOKENS.silverMuted}>
                    UNIT/16 METROLOGY · TALSTRASSE 84, ZURICH
                  </text>
                  {Array.from({ length: 16 }, (_, i) => {
                    const strip = [TOKENS.accent, TOKENS.silver, TOKENS.titanium, TOKENS.slate, TOKENS.border];
                    return <rect key={i} x={i * 20} y={448} width={20} height={32} fill={strip[i % strip.length]} />;
                  })}
                </svg>
              </div>

              <div className="mt-5">
                <label htmlFor="voucher-name-input" className="block text-xs font-mono-tab text-[#98989D] mb-2">
                  Client name on valuation slip
                </label>
                <input
                  id="voucher-name-input"
                  type="text"
                  maxLength={22}
                  value={ownerTag}
                  onChange={(e) => setOwnerTag(e.target.value.toUpperCase())}
                  className="w-full h-11 px-3.5 bg-[#161618] border border-[#2C2C2E] text-[#F5F5F7] font-mono-tab text-sm focus:border-[#FF4D00] focus:outline-none"
                />
              </div>

              <button
                type="button"
                onClick={handleDownloadVoucher}
                className="mt-4 w-full swiss-cta h-12 px-6 text-sm whitespace-nowrap"
              >
                <span className="inline-flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  Download valuation SVG
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
