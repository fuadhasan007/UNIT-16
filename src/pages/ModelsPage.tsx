import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Plus } from 'lucide-react';
import {
  CATEGORIES,
  CategoryId,
  formatUsd,
  getCategory,
  getModelSpec,
  getUnitById,
  VERIFIED_UNITS,
} from '../data/catalog';
import { DeviceBlueprintCanvas } from '../components/DeviceBlueprintCanvas';
import { DeviceRenderFrame } from '../components/DeviceRenderFrame';
import { GradeBadge } from '../components/GradeBadge';

interface ModelsPageProps {
  unitId?: string;
  bagIds: string[];
  onToggleBag: (unitId: string) => void;
  onNavigate: (hash: string) => void;
}

export const ModelsPage: React.FC<ModelsPageProps> = ({
  unitId,
  bagIds,
  onToggleBag,
  onNavigate,
}) => {
  const [filterCat, setFilterCat] = useState<CategoryId | 'all'>('all');

  if (unitId) {
    const unit = getUnitById(unitId);
    if (!unit) {
      return (
        <section className="surface-obsidian min-h-[70vh] px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-[1440px] mx-auto">
            <h1 className="font-display text-4xl font-semibold text-[#F5F5F7]">
              Serialized unit not found.
            </h1>
            <button
              type="button"
              onClick={() => onNavigate('#/models')}
              className="mt-6 swiss-link text-sm font-medium text-[#F5F5F7]"
            >
              <ArrowLeft className="w-4 h-4 mr-1.5" />
              Back to verified models
            </button>
          </div>
        </section>
      );
    }

    const spec = getModelSpec(unit.modelId);
    const cat = getCategory(unit.category);
    const inBag = bagIds.includes(unit.id);
    const siblingUnits = VERIFIED_UNITS.filter(
      (u) => u.modelId === unit.modelId && u.id !== unit.id
    );

    return (
      <section className="surface-obsidian min-h-[75vh] px-4 sm:px-6 lg:px-8 pt-12 pb-24">
        <div className="max-w-[1440px] mx-auto">
          <button
            type="button"
            onClick={() => onNavigate('#/models')}
            className="swiss-link text-xs font-mono-tab font-medium text-[#98989D] mb-10"
          >
            <ArrowLeft className="w-3.5 h-3.5 mr-1.5" />
            All verified iPhones
          </button>

          {/* Contiguous Two-Column PDP: Sticky Studio Render Left, Purchase & Spec Sheet Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-[84px] space-y-5">
              <DeviceRenderFrame unit={unit} aspectClass="aspect-square" />

              <div className="grid grid-cols-3 gap-4 items-center border border-[#2C2C2E] bg-[#161618] p-4">
                <div className="col-span-1">
                  <DeviceBlueprintCanvas unit={unit} />
                </div>
                <div className="col-span-2 text-xs font-mono-tab space-y-1.5 text-[#F5F5F7]">
                  <p className="font-semibold">Serial · {unit.serial}</p>
                  <p className="text-[#98989D]">Origin · {unit.origin}</p>
                  <p className="text-[#98989D]">Unlock · {unit.unlocked}</p>
                  <p className="text-[#FF4D00]">Hover CAD schematic for Signal X-ray</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#161618] border border-[#2C2C2E] p-6 sm:p-8 text-[#F5F5F7]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-mono-tab text-[#98989D]">
                  {cat.label} · {unit.serial} · Zurich Vault
                </span>
                <GradeBadge grade={unit.grade} />
              </div>

              <h1 className="mt-3 font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-none text-[#F5F5F7]">
                {unit.modelName}
              </h1>
              <p className="mt-2.5 flex items-center gap-2 text-base font-mono-tab text-[#98989D]">
                <span
                  className="inline-block w-2.5 h-2.5 rounded-full border border-white/30"
                  style={{ backgroundColor: unit.finishHex }}
                  aria-hidden="true"
                />
                <span>
                  {unit.finish} · {unit.storage}
                </span>
              </p>

              {/* Contiguous Price + Verification Strip */}
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 border-y border-[#2C2C2E] py-5 font-mono-tab">
                <div>
                  <span className="block text-[11px] text-[#98989D]">Verified Price</span>
                  <span className="text-2xl font-semibold text-[#F5F5F7]">{formatUsd(unit.price)}</span>
                </div>
                <div>
                  <span className="block text-[11px] text-[#98989D]">Battery Health</span>
                  <span className="text-xl font-semibold text-[#F5F5F7]">{unit.batteryHealth}%</span>
                </div>
                <div>
                  <span className="block text-[11px] text-[#98989D]">Cycle Count</span>
                  <span className="text-xl font-semibold text-[#F5F5F7]">{unit.batteryCycles}</span>
                </div>
                <div>
                  <span className="block text-[11px] text-[#98989D]">Cosmetic Grade</span>
                  <div className="mt-1">
                    <GradeBadge grade={unit.grade} />
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onToggleBag(unit.id)}
                  aria-pressed={inBag}
                  className="swiss-cta h-12 px-7 text-sm whitespace-nowrap"
                >
                  <span className="inline-flex items-center gap-2">
                    {inBag ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    {inBag ? 'Reserved in Bag' : `Add ${unit.serial} to Bag — ${formatUsd(unit.price)}`}
                  </span>
                </button>
                {inBag && (
                  <button
                    type="button"
                    onClick={() => onNavigate('#/buy')}
                    className="h-12 px-5 border border-[#FF4D00] bg-[#111111] text-[#FF4D00] text-xs font-mono-tab font-semibold whitespace-nowrap hover:bg-[#FF4D00] hover:text-[#0A0A0A] transition-colors"
                  >
                    Checkout Now
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onNavigate('#/trade-in')}
                  className="swiss-link text-xs font-mono-tab font-semibold text-[#98989D] ml-1 whitespace-nowrap"
                >
                  Apply Trade-In credit
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </button>
              </div>

              {/* Bench Inspection Log */}
              <div className="mt-8 bg-[#111111] border border-[#2C2C2E] p-5">
                <p className="text-xs font-mono-tab font-semibold text-[#FF4D00]">
                  Technician bench log ({unit.serial})
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#F5F5F7]/90">{unit.benchNotes}</p>
                <p className="mt-2 text-xs font-mono-tab text-[#98989D]">{spec.inspectionNote}</p>
              </div>

              {/* Technical Spec Table */}
              <div className="mt-8">
                <h2 className="text-xs font-mono-tab font-semibold text-[#98989D] mb-3">
                  Hardware specifications
                </h2>
                <dl className="border-t border-[#2C2C2E] text-sm">
                  {[
                    ['Silicon', spec.chip],
                    ['Memory', spec.ram],
                    ['Display', `${spec.display} · ${spec.refreshHz}`],
                    ['Luminance', spec.brightnessNits],
                    ['Camera System', spec.camera],
                    ['Chassis', spec.chassis],
                    ['Connector', spec.connector],
                    ['Mass & Cell', `${spec.weightGrams} g · ${spec.batteryMah} mAh nominal`],
                  ].map(([k, v]) => (
                    <div key={k} className="grid grid-cols-1 sm:grid-cols-3 gap-2 py-3 border-b border-[#2C2C2E]">
                      <dt className="font-mono-tab text-xs text-[#98989D]">{k}</dt>
                      <dd className="sm:col-span-2 font-mono-tab text-xs font-medium text-[#F5F5F7]">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {siblingUnits.length > 0 && (
                <div className="mt-8 pt-6 border-t border-[#2C2C2E]">
                  <p className="text-xs font-mono-tab font-semibold text-[#98989D] mb-3">
                    Other verified {unit.modelName} units in vault
                  </p>
                  <div className="space-y-2">
                    {siblingUnits.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => onNavigate(`#/models/${s.id}`)}
                        className="w-full flex flex-wrap items-center justify-between gap-2 border border-[#2C2C2E] bg-[#111111] px-4 py-3 text-left text-xs font-mono-tab hover:border-[#FF4D00] transition-colors"
                      >
                        <span className="font-semibold text-[#F5F5F7]">
                          {s.serial} · {s.finish} · {s.storage}
                        </span>
                        <span className="flex items-center gap-3 text-[#98989D]">
                          <span>{s.batteryHealth}% batt</span>
                          <GradeBadge grade={s.grade} />
                          <span className="text-[#F5F5F7] font-semibold">{formatUsd(s.price)}</span>
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  const visibleUnits =
    filterCat === 'all' ? VERIFIED_UNITS : VERIFIED_UNITS.filter((u) => u.category === filterCat);

  return (
    <section className="surface-obsidian min-h-[75vh] px-4 sm:px-6 lg:px-8 pt-12 pb-24">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10">
          <div className="lg:col-span-3">
            <p className="text-xs font-mono-tab text-[#FF4D00]">Verified Models</p>
          </div>
          <div className="lg:col-span-9">
            <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight leading-none text-[#F5F5F7] headline-balance">
              16 serialized iPhones, studio-documented in dark titanium light.
            </h1>
            <p className="mt-4 text-base text-[#98989D] max-w-2xl">
              Every card below corresponds to one physical device in our Zurich vault with logged battery health, storage capacity, optical grade, and exact price.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              <button
                type="button"
                aria-pressed={filterCat === 'all'}
                onClick={() => setFilterCat('all')}
                className={`h-10 px-4 text-xs font-mono-tab font-semibold border whitespace-nowrap transition-colors ${
                  filterCat === 'all'
                    ? 'bg-[#FF4D00] text-[#0A0A0A] border-[#FF4D00]'
                    : 'bg-[#161618] text-[#F5F5F7] border-[#2C2C2E] hover:border-[#FF4D00]/70'
                }`}
              >
                All ({VERIFIED_UNITS.length})
              </button>
              {CATEGORIES.map((cat) => {
                const active = filterCat === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilterCat(cat.id)}
                    className={`h-10 px-4 text-xs font-mono-tab font-semibold border whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-[#FF4D00] text-[#0A0A0A] border-[#FF4D00]'
                        : 'bg-[#161618] text-[#F5F5F7] border-[#2C2C2E] hover:border-[#FF4D00]/70'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-8 border-t border-[#2C2C2E]">
          {visibleUnits.map((unit) => {
            const inBag = bagIds.includes(unit.id);
            return (
              <article key={unit.id} className="unit-card flex flex-col justify-between p-4">
                <div>
                  <button
                    type="button"
                    onClick={() => onNavigate(`#/models/${unit.id}`)}
                    className="block w-full text-left group"
                  >
                    <DeviceRenderFrame unit={unit} aspectClass="aspect-square" />

                    <div className="mt-4 flex items-center justify-between gap-2">
                      <span className="text-xs font-mono-tab text-[#98989D]">{unit.serial}</span>
                      <GradeBadge grade={unit.grade} />
                    </div>

                    <h2 className="mt-2 font-display text-lg font-semibold text-[#F5F5F7] group-hover:text-[#FF4D00] transition-colors">
                      {unit.modelName}
                    </h2>
                    <p className="mt-0.5 text-xs font-mono-tab text-[#98989D]">{unit.finish}</p>
                  </button>

                  <div className="mt-3.5 pt-3 border-t border-[#2C2C2E] text-xs font-mono-tab space-y-1.5">
                    <div className="flex justify-between">
                      <span className="text-[#98989D]">Battery Health</span>
                      <span className="font-semibold text-[#F5F5F7]">
                        {unit.batteryHealth}% <span className="text-[#98989D] font-normal">({unit.batteryCycles} cyc)</span>
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#98989D]">Storage</span>
                      <span className="font-semibold text-[#F5F5F7]">{unit.storage}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3.5 border-t border-[#2C2C2E] flex items-center justify-between gap-2">
                  <div>
                    <span className="block font-mono-tab text-lg font-semibold text-[#F5F5F7]">
                      {formatUsd(unit.price)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleBag(unit.id)}
                    aria-pressed={inBag}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono-tab font-semibold border whitespace-nowrap transition-colors ${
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
  );
};
