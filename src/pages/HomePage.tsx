import React from 'react';
import { ArrowRight, Check, Plus } from 'lucide-react';
import {
  CATEGORIES,
  CategoryId,
  formatUsd,
  GRADE_COLORS,
  GradeId,
  MEDIA,
  STORE_META,
  TOKENS,
  VERIFIED_UNITS,
} from '../data/catalog';
import { BitmapText } from '../components/BitmapText';
import { CategoryPosterCard } from '../components/CategoryPosterCard';
import { DeviceRenderFrame } from '../components/DeviceRenderFrame';
import { GradeBadge } from '../components/GradeBadge';
import { HeroMatrixCanvas } from '../components/HeroMatrixCanvas';
import { LiveStockGrid } from '../components/LiveStockGrid';
import { MediaFrame } from '../components/MediaFrame';

interface HomePageProps {
  motionOn: boolean;
  onToggleMotion: () => void;
  bagIds: string[];
  onToggleBag: (unitId: string) => void;
  onNavigate: (hash: string) => void;
  onSelectCategoryForInventory: (categoryId: CategoryId) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  motionOn,
  onToggleMotion,
  bagIds,
  onToggleBag,
  onNavigate,
  onSelectCategoryForInventory,
}) => {
  const featuredUnits = VERIFIED_UNITS.filter((u) => u.featured);

  const vaultMetrics = [
    { val: '480', label: 'verified in stock' },
    { val: '42', label: 'bench checks' },
    { val: '100%', label: 'original parts' },
    { val: '12', label: 'month warranty' },
    { val: '04', label: 'product tiers' },
  ];

  const gradeColumns: Array<{ grade: GradeId; code: string; sub: string }> = [
    { grade: 'Sealed', code: '100%', sub: '0 cycles · Unopened retail box' },
    { grade: 'Grade A+', code: 'A+', sub: '95–100% battery · Zero visible wear' },
    { grade: 'Grade A', code: 'A', sub: '93–97% battery · Light micro-wear only' },
  ];

  return (
    <div>
      {/* L1 Hero — Obsidian Surface */}
      <section className="surface-obsidian px-4 sm:px-6 lg:px-8 pt-6 pb-16 lg:pb-24">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 text-xs font-mono-tab pb-8 lg:pb-12 text-[#98989D]">
            <div className="md:col-span-4">
              <p className="font-semibold text-[#F5F5F7]">{STORE_META.name} Hardware Vault</p>
              <p>{STORE_META.location}</p>
            </div>
            <div className="md:col-span-4 md:text-center">
              <p className="text-[#F5F5F7]">{STORE_META.dispatch}</p>
              <p>{STORE_META.warranty}</p>
            </div>
            <div className="md:col-span-4 md:text-right">
              <p className="font-semibold text-[#FF4D00]">{STORE_META.totalStock} inspected units live</p>
              <p>{STORE_META.inspectionPoints}-point optical & electrical audit</p>
            </div>
          </div>

          <h1 className="sr-only">
            UNIT/16 — Boutique spec-obsessed iPhone store. Verified battery health, exact cycle counts, and optical grading on every device.
          </h1>

          <HeroMatrixCanvas motionOn={motionOn} />

          <div className="mt-12 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onToggleMotion}
                aria-pressed={motionOn}
                className="border border-[#2C2C2E] bg-[#161618] px-3.5 py-2 text-xs font-mono-tab font-medium text-[#F5F5F7] whitespace-nowrap hover:border-[#FF4D00] hover:text-[#FF4D00] transition-colors"
              >
                Motion: {motionOn ? 'On' : 'Off'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('#/grades')}
                className="border border-[#2C2C2E] bg-[#161618] px-3.5 py-2 text-xs font-mono-tab font-medium text-[#F5F5F7] whitespace-nowrap hover:border-[#FF4D00] hover:text-[#FF4D00] transition-colors"
              >
                42-Point Grade Spec
              </button>
            </div>

            <div className="lg:col-span-8">
              <p className="font-display text-2xl sm:text-3xl lg:text-[2.35rem] font-semibold leading-[1.12] tracking-tight text-[#F5F5F7] headline-balance">
                Every iPhone serialized, measured for battery cycle count, and optically graded before it enters the vault.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => onNavigate('#/inventory')}
                  className="swiss-cta h-12 px-6 text-sm whitespace-nowrap"
                >
                  <span>Explore verified inventory</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('#/trade-in')}
                  className="swiss-link text-sm font-medium text-[#F5F5F7] whitespace-nowrap"
                >
                  Compare specs & trade-in
                  <ArrowRight className="w-4 h-4 ml-1.5 text-[#FF4D00]" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* L2 Featured Verified iPhones — Stage Dark Surface */}
      <section className="surface-stage px-4 sm:px-6 lg:px-8 py-20 lg:py-28 rule-t">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14">
            <div className="lg:col-span-3">
              <p className="text-xs font-mono-tab text-[#FF4D00]">01. Featured verified units</p>
            </div>
            <div className="lg:col-span-9 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F5F5F7] headline-balance">
                  Ten serialized iPhones ready for immediate courier dispatch.
                </h2>
                <p className="mt-2 text-sm text-[#98989D]">
                  Natural, Black, Desert, and White Titanium finishes photographed under calibrated dark-studio lighting. Click any serial for its bench log.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('#/models')}
                className="swiss-link text-sm font-medium text-[#F5F5F7] whitespace-nowrap"
              >
                All verified models
                <ArrowRight className="w-4 h-4 ml-1.5 text-[#FF4D00]" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {featuredUnits.map((unit) => {
              const inBag = bagIds.includes(unit.id);
              return (
                <article key={unit.id} className="unit-card flex flex-col justify-between p-3.5">
                  <div>
                    <button
                      type="button"
                      onClick={() => onNavigate(`#/models/${unit.id}`)}
                      className="block w-full text-left group"
                    >
                      <DeviceRenderFrame unit={unit} aspectClass="aspect-square" />
                      <div className="mt-3.5 flex items-center justify-between gap-2">
                        <span className="text-[11px] font-mono-tab text-[#98989D]">{unit.serial}</span>
                        <GradeBadge grade={unit.grade} />
                      </div>
                      <h3 className="mt-1.5 font-display text-base font-semibold leading-tight text-[#F5F5F7] group-hover:text-[#FF4D00] transition-colors">
                        {unit.modelName}
                      </h3>
                      <p className="mt-0.5 text-xs font-mono-tab text-[#98989D]">{unit.finish}</p>
                    </button>

                    <div className="mt-3 pt-2.5 border-t border-[#2C2C2E] text-xs font-mono-tab space-y-1">
                      <div className="flex justify-between">
                        <span className="text-[#98989D]">Battery</span>
                        <span className="font-semibold text-[#F5F5F7]">
                          {unit.batteryHealth}% ({unit.batteryCycles} cyc)
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#98989D]">Storage</span>
                        <span className="font-semibold text-[#F5F5F7]">{unit.storage}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#2C2C2E] flex items-center justify-between gap-2">
                    <span className="font-mono-tab text-base font-semibold text-[#F5F5F7]">
                      {formatUsd(unit.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onToggleBag(unit.id)}
                      aria-pressed={inBag}
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-mono-tab font-semibold border whitespace-nowrap transition-colors ${
                        inBag
                          ? 'bg-[#FF4D00] text-[#0A0A0A] border-[#FF4D00]'
                          : 'bg-[#111111] text-[#F5F5F7] border-[#2C2C2E] hover:border-[#FF4D00] hover:text-[#FF4D00]'
                      }`}
                    >
                      {inBag ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                      {inBag ? 'In Bag' : 'Add'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* L3 Vault Numbers & 4 Product Categories — Obsidian Surface */}
      <section className="surface-obsidian px-4 sm:px-6 lg:px-8 py-20 lg:py-28 rule-t">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-3">
              <p className="text-xs font-mono-tab text-[#FF4D00]">02. Vault metrics</p>
            </div>
            <div className="lg:col-span-9">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
                {vaultMetrics.map((m, idx) => (
                  <div key={m.label} className="border-t border-[#2C2C2E] pt-4">
                    <BitmapText
                      text={m.val}
                      cellSize={6}
                      fill={idx === 0 ? TOKENS.accent : TOKENS.silver}
                      className="block max-w-full h-auto"
                    />
                    <p className="mt-2.5 text-sm font-mono-tab text-[#98989D]">{m.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Four Product Categories */}
          <div className="mt-20 pt-16 border-t border-[#2C2C2E]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
              <div className="lg:col-span-3">
                <p className="text-xs font-mono-tab text-[#FF4D00]">03. Product categories</p>
              </div>
              <div className="lg:col-span-9">
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F5F5F7] headline-balance">
                  Four hardware tiers. Select a category to filter the Spec & Pricing Matrix.
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {CATEGORIES.map((cat) => (
                <CategoryPosterCard
                  key={cat.id}
                  category={cat}
                  onSelect={(id) => onSelectCategoryForInventory(id)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* L4 Spec & Pricing Matrix Preview by Grade — Stage Surface */}
      <section className="surface-stage px-4 sm:px-6 lg:px-8 py-20 lg:py-28 rule-t">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14">
            <div className="lg:col-span-3">
              <p className="text-xs font-mono-tab text-[#FF4D00]">04. Spec & pricing matrix</p>
            </div>
            <div className="lg:col-span-9 flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F5F5F7] headline-balance max-w-2xl">
                Transparent pricing indexed by cosmetic grade, storage tier, and verified cell health.
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('#/inventory')}
                className="swiss-link text-sm font-medium text-[#F5F5F7] whitespace-nowrap"
              >
                Open full inventory matrix
                <ArrowRight className="w-4 h-4 ml-1.5 text-[#FF4D00]" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {gradeColumns.map((col) => {
              const units = VERIFIED_UNITS.filter((u) => u.grade === col.grade).slice(0, 4);
              return (
                <div key={col.grade} className="flex flex-col">
                  <BitmapText
                    text={col.code}
                    cellSize={7}
                    fill={col.grade === 'Sealed' ? TOKENS.accent : TOKENS.silver}
                    className="mb-4"
                  />
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-semibold text-[#F5F5F7]">
                      {col.grade}
                    </h3>
                    <GradeBadge grade={col.grade} />
                  </div>
                  <p className="mt-1.5 mb-5 text-xs font-mono-tab text-[#98989D]">{col.sub}</p>

                  <div className="border-t border-[#2C2C2E] flex-1">
                    {units.map((unit) => (
                      <button
                        key={unit.id}
                        type="button"
                        onClick={() => onNavigate(`#/models/${unit.id}`)}
                        className="unit-row-hover block w-full text-left py-4 px-3 border-b border-[#2C2C2E] group"
                      >
                        <div className="flex items-center justify-between text-xs font-mono-tab text-[#98989D]">
                          <span>
                            {unit.serial} · {unit.storage} · {unit.batteryHealth}% batt
                          </span>
                          <span className="font-semibold text-[#F5F5F7] group-hover:text-[#FF4D00]">
                            {formatUsd(unit.price)}
                          </span>
                        </div>
                        <div className="mt-1 font-display font-semibold text-base text-[#F5F5F7] leading-snug">
                          {unit.modelName} — {unit.finish}
                        </div>
                        <div className="mt-1 text-xs font-mono-tab text-[#98989D]">
                          {unit.batteryCycles} cycles · {unit.origin}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* L5 Studio Metrology Showcase — Obsidian Surface */}
      <section className="surface-obsidian px-4 sm:px-6 lg:px-8 py-20 lg:py-28 rule-t">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-3">
              <p className="text-xs font-mono-tab text-[#FF4D00]">05. Inspection protocol</p>
            </div>
            <div className="lg:col-span-9">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.08] tracking-tight text-[#F5F5F7] headline-balance">
                No mystery batteries, no aftermarket screens, no generic condition lotteries.
              </h2>
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8 text-base leading-relaxed text-[#98989D]">
                <p>
                  Bulk resellers ship random units with 81% cells and third-party glass. UNIT/16 tests every chassis individually on our Zurich bench—publishing its exact charge cycle count, original component pairing, and flatness tolerance.
                </p>
                <p>
                  Every device ships permanently factory unlocked with a clean GSMA IMEI, verified IP68 acoustic barometric seal, a fresh braided USB-C cable, and a printed serial metrology card inside the box.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-14 space-y-6">
            <MediaFrame
              src={MEDIA.heroLineup.src}
              alt={MEDIA.heroLineup.alt}
              caption={MEDIA.heroLineup.caption}
              aspectClass="aspect-[16/9]"
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <MediaFrame
                src={MEDIA.proTitanium.src}
                alt={MEDIA.proTitanium.alt}
                caption={MEDIA.proTitanium.caption}
                aspectClass="aspect-[4/3]"
              />
              <MediaFrame
                src={MEDIA.diagnosticBench.src}
                alt={MEDIA.diagnosticBench.alt}
                caption={MEDIA.diagnosticBench.caption}
                aspectClass="aspect-[4/3]"
              />
              <MediaFrame
                src={MEDIA.compactMini.src}
                alt={MEDIA.compactMini.alt}
                caption={MEDIA.compactMini.caption}
                aspectClass="aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* L6 Live Verified Stock Grid — Stage Surface */}
      <section className="surface-stage px-4 sm:px-6 lg:px-8 py-20 lg:py-28 rule-t">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
            <div className="lg:col-span-3">
              <p className="text-xs font-mono-tab text-[#FF4D00]">06. Live verified stock grid</p>
            </div>
            <div className="lg:col-span-9">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F5F5F7] headline-balance">
                480 inspected iPhones currently vaulted in Zurich. One square equals one verified device.
              </h2>
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-[#2C2C2E] pt-6">
                {(['Sealed', 'Grade A+', 'Grade A'] as GradeId[]).map((grade) => (
                  <div key={grade} className="bg-[#161618] border border-[#2C2C2E] p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-mono-tab text-[#98989D]">
                        {GRADE_COLORS[grade].short}
                      </span>
                      <GradeBadge grade={grade} />
                    </div>
                    <div className="mt-3 font-mono-tab text-xl font-semibold text-[#F5F5F7]">
                      {STORE_META.stockBreakdown[grade]} units in vault
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <LiveStockGrid bagCount={bagIds.length} />

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onNavigate('#/buy')}
              className="swiss-cta h-12 px-7 text-sm whitespace-nowrap"
            >
              <span>Proceed to Buy Now ({bagIds.length} in bag)</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('#/trade-in')}
              className="swiss-link text-sm font-medium text-[#F5F5F7] whitespace-nowrap"
            >
              Estimate Trade-In value
              <ArrowRight className="w-4 h-4 ml-1.5 text-[#FF4D00]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
