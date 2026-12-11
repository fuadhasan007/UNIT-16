import React, { useEffect, useMemo, useState } from 'react';
import { Check, Download, Plus } from 'lucide-react';
import {
  CATEGORIES,
  CategoryId,
  formatUsd,
  getCategory,
  getModelSpec,
  GradeId,
  StorageOption,
  VERIFIED_UNITS,
} from '../data/catalog';
import { GradeBadge } from '../components/GradeBadge';
import { downloadTextFile } from '../lib/glyphs';

interface InventoryPageProps {
  bagIds: string[];
  onToggleBag: (unitId: string) => void;
  initialCategory: CategoryId | 'all';
  onNavigate: (hash: string) => void;
}

const STORAGES: StorageOption[] = ['128 GB', '256 GB', '512 GB', '1 TB'];
const GRADES: GradeId[] = ['Sealed', 'Grade A+', 'Grade A'];

export const InventoryPage: React.FC<InventoryPageProps> = ({
  bagIds,
  onToggleBag,
  initialCategory,
  onNavigate,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>(initialCategory);
  const [selectedStorages, setSelectedStorages] = useState<StorageOption[]>([]);
  const [selectedGrades, setSelectedGrades] = useState<GradeId[]>([]);
  const [minBattery, setMinBattery] = useState<number>(0);
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  const toggleStorage = (st: StorageOption) => {
    setSelectedStorages((prev) => (prev.includes(st) ? prev.filter((x) => x !== st) : [...prev, st]));
  };

  const toggleGrade = (gr: GradeId) => {
    setSelectedGrades((prev) => (prev.includes(gr) ? prev.filter((x) => x !== gr) : [...prev, gr]));
  };

  const filteredUnits = useMemo(() => {
    return VERIFIED_UNITS.filter((u) => {
      if (selectedCategory !== 'all' && u.category !== selectedCategory) return false;
      if (selectedStorages.length > 0 && !selectedStorages.includes(u.storage)) return false;
      if (selectedGrades.length > 0 && !selectedGrades.includes(u.grade)) return false;
      if (u.batteryHealth < minBattery) return false;
      return true;
    }).sort((a, b) => b.price - a.price);
  }, [selectedCategory, selectedStorages, selectedGrades, minBattery]);

  const handleExportCsv = () => {
    const header = 'Serial,Model,Category,Finish,Storage,Grade,BatteryHealth,Cycles,PriceUSD';
    const rows = filteredUnits.map(
      (u) =>
        `${u.serial},"${u.modelName}",${u.category},"${u.finish}","${u.storage}","${u.grade}",${u.batteryHealth}%,${u.batteryCycles},${u.price}`
    );
    downloadTextFile('unit16-verified-inventory.csv', [header, ...rows].join('\n'), 'text/csv;charset=utf-8');
  };

  return (
    <section className="surface-obsidian min-h-[75vh] px-4 sm:px-6 lg:px-8 pt-12 pb-24">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10">
          <div className="lg:col-span-3">
            <p className="text-xs font-mono-tab text-[#FF4D00]">Inventory</p>
          </div>
          <div className="lg:col-span-9">
            <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight leading-none text-[#F5F5F7] headline-balance">
              Spec & pricing matrix.
            </h1>
            <p className="mt-4 text-base text-[#98989D] max-w-2xl">
              Filter live serialized inventory by product tier, NAND storage capacity, cosmetic grade, and minimum original battery health.
            </p>
          </div>
        </div>

        {/* Sticky Filter Controls */}
        <div className="sticky top-[64px] z-20 bg-[#0A0A0A]/95 backdrop-blur-sm border-y border-[#2C2C2E] py-3.5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Category Tabs */}
            <div className="inline-flex flex-wrap" role="tablist" aria-label="Product categories">
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === 'all'}
                onClick={() => setSelectedCategory('all')}
                className={`h-10 px-4 text-xs font-mono-tab font-semibold border border-[#2C2C2E] whitespace-nowrap transition-colors ${
                  selectedCategory === 'all'
                    ? 'bg-[#FF4D00] text-[#0A0A0A] border-[#FF4D00]'
                    : 'bg-[#161618] text-[#F5F5F7] hover:border-[#FF4D00]/70'
                }`}
              >
                All Tiers
              </button>
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`-ml-px h-10 px-4 text-xs font-mono-tab font-semibold border whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-[#FF4D00] text-[#0A0A0A] border-[#FF4D00] z-10'
                        : 'bg-[#161618] text-[#F5F5F7] border-[#2C2C2E] hover:border-[#FF4D00]/70'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            {/* View Toggle + Export */}
            <div className="flex items-center gap-2">
              <div className="inline-flex" role="group" aria-label="Layout mode">
                <button
                  type="button"
                  aria-pressed={viewMode === 'table'}
                  onClick={() => setViewMode('table')}
                  className={`h-10 px-3 text-xs font-mono-tab font-medium border border-[#2C2C2E] whitespace-nowrap transition-colors ${
                    viewMode === 'table'
                      ? 'bg-[#F5F5F7] text-[#0A0A0A] border-[#F5F5F7]'
                      : 'bg-[#161618] text-[#98989D] hover:text-[#F5F5F7]'
                  }`}
                >
                  Matrix Table
                </button>
                <button
                  type="button"
                  aria-pressed={viewMode === 'cards'}
                  onClick={() => setViewMode('cards')}
                  className={`-ml-px h-10 px-3 text-xs font-mono-tab font-medium border border-[#2C2C2E] whitespace-nowrap transition-colors ${
                    viewMode === 'cards'
                      ? 'bg-[#F5F5F7] text-[#0A0A0A] border-[#F5F5F7]'
                      : 'bg-[#161618] text-[#98989D] hover:text-[#F5F5F7]'
                  }`}
                >
                  Spec Rows
                </button>
              </div>
              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-1.5 h-10 px-3 text-xs font-mono-tab font-medium border border-[#2C2C2E] bg-[#161618] text-[#F5F5F7] whitespace-nowrap hover:border-[#FF4D00] hover:text-[#FF4D00] transition-colors"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                Export CSV
              </button>
            </div>
          </div>

          {/* Storage, Condition & Battery Sub-Filters */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2.5 border-t border-[#2C2C2E] text-xs font-mono-tab">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[#98989D] mr-1">Storage:</span>
              {STORAGES.map((st) => {
                const active = selectedStorages.includes(st);
                return (
                  <button
                    key={st}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleStorage(st)}
                    className={`h-8 px-2.5 border whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-[#FF4D00] text-[#0A0A0A] border-[#FF4D00] font-semibold'
                        : 'bg-[#161618] text-[#F5F5F7] border-[#2C2C2E] hover:border-[#F5F5F7]/50'
                    }`}
                  >
                    {st}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[#98989D] mr-1">Condition:</span>
              {GRADES.map((gr) => {
                const active = selectedGrades.includes(gr);
                return (
                  <button
                    key={gr}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleGrade(gr)}
                    className={`rounded-full h-7 px-3 border whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-[#FF4D00] text-[#0A0A0A] border-[#FF4D00] font-semibold'
                        : 'bg-[#161618] text-[#F5F5F7] border-[#2C2C2E] hover:border-[#FF4D00]/70'
                    }`}
                  >
                    {gr}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5">
              <span className="text-[#98989D] mr-1">Battery:</span>
              {[
                { label: 'Any', val: 0 },
                { label: '95%+', val: 95 },
                { label: '100% Only', val: 100 },
              ].map((opt) => (
                <button
                  key={opt.val}
                  type="button"
                  aria-pressed={minBattery === opt.val}
                  onClick={() => setMinBattery(opt.val)}
                  className={`h-8 px-2.5 border whitespace-nowrap transition-colors ${
                    minBattery === opt.val
                      ? 'bg-[#FF4D00] text-[#0A0A0A] border-[#FF4D00] font-semibold'
                      : 'bg-[#161618] text-[#F5F5F7] border-[#2C2C2E] hover:border-[#F5F5F7]/50'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs font-mono-tab text-[#98989D]">
          <span>
            Showing {filteredUnits.length} of {VERIFIED_UNITS.length} serialized flagship listings
          </span>
          {(selectedCategory !== 'all' || selectedStorages.length > 0 || selectedGrades.length > 0 || minBattery > 0) && (
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSelectedStorages([]);
                setSelectedGrades([]);
                setMinBattery(0);
              }}
              className="swiss-link font-semibold text-[#FF4D00]"
            >
              Reset all filters
            </button>
          )}
        </div>

        {filteredUnits.length === 0 ? (
          <div className="mt-10 border border-[#2C2C2E] bg-[#161618] p-12 text-center">
            <p className="font-display text-xl font-semibold text-[#F5F5F7]">
              No serialized units match those exact storage, condition, and battery filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSelectedStorages([]);
                setSelectedGrades([]);
                setMinBattery(0);
              }}
              className="mt-5 swiss-cta h-10 px-5 text-xs"
            >
              <span>Reset filters</span>
            </button>
          </div>
        ) : viewMode === 'table' ? (
          <div className="mt-6 overflow-x-auto border border-[#2C2C2E] bg-[#161618]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#2C2C2E] bg-[#111111] text-xs font-mono-tab text-[#98989D]">
                  <th className="py-3.5 px-4">Serial</th>
                  <th className="py-3.5 px-4">Model & Finish</th>
                  <th className="py-3.5 px-4">Chip / Hz</th>
                  <th className="py-3.5 px-4">Storage</th>
                  <th className="py-3.5 px-4">Battery</th>
                  <th className="py-3.5 px-4">Grade</th>
                  <th className="py-3.5 px-4 text-right">Price</th>
                  <th className="py-3.5 px-4 text-right">Bag</th>
                </tr>
              </thead>
              <tbody>
                {filteredUnits.map((u) => {
                  const spec = getModelSpec(u.modelId);
                  const inBag = bagIds.includes(u.id);
                  return (
                    <tr
                      key={u.id}
                      className={`border-b border-[#2C2C2E] transition-colors ${
                        inBag ? 'bg-[#FF4D00]/[0.07]' : 'hover:bg-[#1D1D20]'
                      }`}
                    >
                      <td className="py-4 px-4 text-xs font-mono-tab whitespace-nowrap font-semibold text-[#F5F5F7]">
                        {u.serial}
                      </td>
                      <td className="py-4 px-4">
                        <button
                          type="button"
                          onClick={() => onNavigate(`#/models/${u.id}`)}
                          className="font-display font-semibold text-base text-left text-[#F5F5F7] hover:text-[#FF4D00] transition-colors"
                        >
                          {u.modelName}
                        </button>
                        <div className="mt-0.5 flex items-center gap-1.5 text-xs text-[#98989D]">
                          <span
                            className="inline-block w-2 h-2 rounded-full border border-white/25"
                            style={{ backgroundColor: u.finishHex }}
                            aria-hidden="true"
                          />
                          <span>
                            {u.finish} · {u.origin}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-xs font-mono-tab whitespace-nowrap text-[#98989D]">
                        {spec.chip.split(' ')[0]} {spec.chip.split(' ')[1]} · {spec.refreshHz.split(' ')[0]}
                      </td>
                      <td className="py-4 px-4 text-xs font-mono-tab font-semibold whitespace-nowrap text-[#F5F5F7]">
                        {u.storage}
                      </td>
                      <td className="py-4 px-4 text-xs font-mono-tab whitespace-nowrap">
                        <span className="font-semibold text-[#F5F5F7]">{u.batteryHealth}%</span>
                        <span className="text-[#98989D]"> · {u.batteryCycles} cyc</span>
                      </td>
                      <td className="py-4 px-4 whitespace-nowrap">
                        <GradeBadge grade={u.grade} />
                      </td>
                      <td className="py-4 px-4 text-right font-mono-tab whitespace-nowrap">
                        <div className="text-base font-semibold text-[#F5F5F7]">{formatUsd(u.price)}</div>
                        <div className="text-[11px] text-[#98989D] line-through">
                          {formatUsd(u.originalMsrp)}
                        </div>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => onToggleBag(u.id)}
                          aria-pressed={inBag}
                          aria-label={`${inBag ? 'Remove' : 'Add'} ${u.modelName} ${u.serial} to bag`}
                          className={`inline-flex items-center gap-1.5 h-9 px-3 text-xs font-mono-tab font-semibold border whitespace-nowrap transition-colors ${
                            inBag
                              ? 'bg-[#FF4D00] text-[#0A0A0A] border-[#FF4D00]'
                              : 'bg-[#111111] text-[#F5F5F7] border-[#2C2C2E] hover:border-[#FF4D00] hover:text-[#FF4D00]'
                          }`}
                        >
                          {inBag ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                          {inBag ? 'Added' : 'Add'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="mt-6 space-y-3">
            {filteredUnits.map((u) => {
              const spec = getModelSpec(u.modelId);
              const cat = getCategory(u.category);
              const inBag = bagIds.includes(u.id);
              return (
                <article
                  key={u.id}
                  className={`grid grid-cols-1 md:grid-cols-12 gap-4 items-center border p-5 transition-colors ${
                    inBag
                      ? 'border-[#FF4D00]/70 bg-[#161618]'
                      : 'border-[#2C2C2E] bg-[#161618] hover:border-[#FF4D00]/65'
                  }`}
                >
                  <div className="md:col-span-3 space-y-1.5">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono-tab text-sm font-semibold text-[#F5F5F7]">{u.serial}</span>
                      <GradeBadge grade={u.grade} />
                    </div>
                    <div className="text-xs font-mono-tab text-[#98989D]">
                      {cat.label} · {u.storage} · {u.batteryHealth}% ({u.batteryCycles} cyc)
                    </div>
                  </div>
                  <div className="md:col-span-6">
                    <button
                      type="button"
                      onClick={() => onNavigate(`#/models/${u.id}`)}
                      className="font-display text-xl font-semibold text-left text-[#F5F5F7] hover:text-[#FF4D00] transition-colors"
                    >
                      {u.modelName} — {u.finish}
                    </button>
                    <p className="mt-1 text-xs font-mono-tab text-[#98989D]">
                      {spec.chip} · {spec.display} · {spec.connector}
                    </p>
                    <p className="mt-1.5 text-sm text-[#F5F5F7]/80">{u.benchNotes}</p>
                  </div>
                  <div className="md:col-span-3 flex items-center md:justify-end gap-4">
                    <div className="text-right font-mono-tab">
                      <div className="text-lg font-semibold text-[#F5F5F7]">{formatUsd(u.price)}</div>
                      <div className="text-xs text-[#98989D] line-through">{formatUsd(u.originalMsrp)}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleBag(u.id)}
                      aria-pressed={inBag}
                      className={`inline-flex items-center gap-1.5 h-10 px-4 text-xs font-mono-tab font-semibold border whitespace-nowrap transition-colors ${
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
        )}
      </div>
    </section>
  );
};
