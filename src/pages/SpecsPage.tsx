import React, { useMemo, useState } from 'react';
import { ArrowRight, ChevronDown, Search } from 'lucide-react';
import {
  CATEGORIES,
  CategoryId,
  formatUsd,
  getCategory,
  MODEL_SPECS,
  VERIFIED_UNITS,
} from '../data/catalog';

interface SpecsPageProps {
  onNavigate: (hash: string) => void;
}

export const SpecsPage: React.FC<SpecsPageProps> = ({ onNavigate }) => {
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<CategoryId | 'all'>('all');
  const [openId, setOpenId] = useState<string | null>('16-pro');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MODEL_SPECS.filter((m) => {
      if (categoryFilter !== 'all' && m.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.chip.toLowerCase().includes(q) ||
        m.camera.toLowerCase().includes(q) ||
        m.chassis.toLowerCase().includes(q) ||
        m.connector.toLowerCase().includes(q) ||
        m.summary.toLowerCase().includes(q)
      );
    });
  }, [query, categoryFilter]);

  return (
    <section className="surface-obsidian min-h-[75vh] px-4 sm:px-6 lg:px-8 pt-12 pb-24">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10">
          <div className="lg:col-span-3">
            <p className="text-xs font-mono-tab text-[#FF4D00]">Hardware Specs</p>
          </div>
          <div className="lg:col-span-9">
            <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight leading-none text-[#F5F5F7] headline-balance">
              Eight generations, every millimeter logged.
            </h1>
            <p className="mt-4 text-base text-[#98989D] max-w-2xl">
              Search by silicon, camera lens, refresh rate, or alloy. Expand any model to read our Zurich bench teardown checklist and browse live stock.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#98989D]" aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search A18 Pro, titanium, 120 Hz, USB 3, 141 g..."
                  aria-label="Search iPhone hardware specs"
                  className="w-full h-11 pl-10 pr-4 border border-[#2C2C2E] bg-[#161618] text-sm text-[#F5F5F7] placeholder:text-[#98989D]/70 focus:border-[#FF4D00] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setCategoryFilter('all')}
                  aria-pressed={categoryFilter === 'all'}
                  className={`h-11 px-3.5 text-xs font-mono-tab font-semibold border whitespace-nowrap transition-colors ${
                    categoryFilter === 'all'
                      ? 'bg-[#FF4D00] text-[#0A0A0A] border-[#FF4D00]'
                      : 'bg-[#161618] text-[#F5F5F7] border-[#2C2C2E] hover:border-[#FF4D00]/70'
                  }`}
                >
                  All
                </button>
                {CATEGORIES.map((c) => {
                  const active = categoryFilter === c.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setCategoryFilter(c.id)}
                      aria-pressed={active}
                      className={`h-11 px-3.5 text-xs font-mono-tab font-semibold border whitespace-nowrap transition-colors ${
                        active
                          ? 'bg-[#FF4D00] text-[#0A0A0A] border-[#FF4D00]'
                          : 'bg-[#161618] text-[#F5F5F7] border-[#2C2C2E] hover:border-[#FF4D00]/70'
                      }`}
                    >
                      {c.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[#2C2C2E]">
          {filtered.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-display text-xl font-semibold text-[#F5F5F7]">
                No models match &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCategoryFilter('all');
                }}
                className="mt-4 swiss-link text-sm font-medium text-[#FF4D00]"
              >
                Clear search
              </button>
            </div>
          ) : (
            filtered.map((m) => {
              const isOpen = openId === m.id;
              const cat = getCategory(m.category);
              const matchingUnits = VERIFIED_UNITS.filter((u) => u.modelId === m.id);

              return (
                <div key={m.id} className="border-b border-[#2C2C2E]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : m.id)}
                    className="w-full py-5 px-3 grid grid-cols-1 md:grid-cols-12 gap-3 items-center text-left hover:bg-[#161618] transition-colors"
                  >
                    <div className="md:col-span-2 text-xs font-mono-tab text-[#98989D]">
                      {m.releaseYear} · {m.weightGrams} g
                    </div>
                    <div className="md:col-span-4">
                      <span className="font-display text-xl font-semibold text-[#F5F5F7]">{m.name}</span>
                    </div>
                    <div className="md:col-span-3 text-xs font-mono-tab text-[#98989D]">
                      {m.chip} · {m.refreshHz.split(' ')[0]}
                    </div>
                    <div className="md:col-span-2 text-xs font-mono-tab flex items-center gap-2 text-[#F5F5F7]">
                      <span
                        className="inline-block w-2 h-2 rounded-full"
                        style={{ backgroundColor: cat.accent }}
                      />
                      From {formatUsd(m.startingPrice)}
                    </div>
                    <div className="md:col-span-1 flex md:justify-end text-[#98989D]">
                      <ChevronDown
                        className={`w-5 h-5 transition-transform duration-150 ${isOpen ? 'rotate-180 text-[#FF4D00]' : ''}`}
                      />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="bg-[#161618] border-t border-[#2C2C2E] px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
                      <div className="lg:col-span-4 text-xs font-mono-tab space-y-2 text-[#F5F5F7]">
                        <p><span className="text-[#98989D]">Display:</span> {m.display} ({m.refreshHz})</p>
                        <p><span className="text-[#98989D]">Memory:</span> {m.ram}</p>
                        <p><span className="text-[#98989D]">Connector:</span> {m.connector}</p>
                        <p><span className="text-[#98989D]">Cell Capacity:</span> {m.batteryMah} mAh</p>
                        <p><span className="text-[#98989D]">Chassis:</span> {m.chassis}</p>
                      </div>
                      <div className="lg:col-span-5">
                        <p className="text-sm leading-relaxed text-[#F5F5F7]">{m.summary}</p>
                        <p className="mt-3 text-xs font-mono-tab text-[#F5F5F7]/85">
                          Optics: {m.camera}
                        </p>
                        <p className="mt-2 text-xs font-mono-tab text-[#98989D]">
                          Bench audit: {m.inspectionNote}
                        </p>
                      </div>
                      <div className="lg:col-span-3 flex flex-col items-start lg:items-end justify-between gap-4">
                        <div className="text-xs font-mono-tab lg:text-right">
                          <span className="font-semibold block text-[#F5F5F7]">
                            {matchingUnits.length} serialized units live
                          </span>
                          <span className="text-[#98989D]">
                            Trade-In base up to {formatUsd(m.baseTradeIn)}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {matchingUnits[0] && (
                            <button
                              type="button"
                              onClick={() => onNavigate(`#/models/${matchingUnits[0].id}`)}
                              className="swiss-cta h-10 px-4 text-xs whitespace-nowrap"
                            >
                              <span>Inspect live unit</span>
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => onNavigate('#/trade-in')}
                            className="inline-flex items-center gap-1 h-10 px-3 border border-[#2C2C2E] bg-[#111111] text-[#F5F5F7] text-xs font-mono-tab font-semibold hover:border-[#FF4D00] hover:text-[#FF4D00] whitespace-nowrap transition-colors"
                          >
                            Compare
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
};
