import React, { useState } from 'react';
import { ArrowRight, ChevronDown, Plus, Trash2, X } from 'lucide-react';
import {
  formatUsd,
  getUnitById,
  STORE_FAQS,
  VERIFIED_UNITS,
} from '../data/catalog';
import { GradeBadge } from '../components/GradeBadge';
import { LiveStockGrid } from '../components/LiveStockGrid';
import { TradeInCredit } from './TradeInPage';

interface CheckoutPageProps {
  bagIds: string[];
  onToggleBag: (unitId: string) => void;
  onClearBag: () => void;
  tradeInCredit: TradeInCredit | null;
  onClearCredit: () => void;
  onNavigate: (hash: string) => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({
  bagIds,
  onToggleBag,
  onClearBag,
  tradeInCredit,
  onClearCredit,
  onNavigate,
}) => {
  const [buyerName, setBuyerName] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [buyerCity, setBuyerCity] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{ orderId: string; summary: string; netTotal: number } | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const bagUnits = bagIds
    .map((id) => getUnitById(id))
    .filter((u): u is NonNullable<typeof u> => Boolean(u));

  const subtotal = bagUnits.reduce((acc, u) => acc + u.price, 0);
  const appliedCreditAmount = bagUnits.length > 0 && tradeInCredit ? Math.min(subtotal, tradeInCredit.amount) : 0;
  const netTotal = Math.max(0, subtotal - appliedCreditAmount);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (bagUnits.length === 0) return;
    if (!buyerName.trim() || !buyerEmail.includes('@') || !buyerCity.trim()) {
      setFormError('Please enter your full name, valid email address, and delivery city/postal code.');
      return;
    }
    setFormError(null);
    const orderNum = `U16-${Math.floor(1000 + Math.random() * 9000)}`;
    const unitList = bagUnits.map((u) => `${u.serial} (${u.modelName} ${u.storage})`).join(', ');
    setReceipt({
      orderId: orderNum,
      summary: `${unitList}${appliedCreditAmount > 0 ? ` · Trade-In applied (-${formatUsd(appliedCreditAmount)})` : ''}`,
      netTotal,
    });
  };

  return (
    <section className="surface-obsidian min-h-[75vh] px-4 sm:px-6 lg:px-8 pt-12 pb-24">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12">
          <div className="lg:col-span-3">
            <p className="text-xs font-mono-tab text-[#FF4D00]">Buy Now & Live Vault</p>
          </div>
          <div className="lg:col-span-9">
            <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight leading-none text-[#F5F5F7] headline-balance">
              480 verified iPhones in stock. Instant serialized dispatch.
            </h1>
            <p className="mt-4 text-base text-[#98989D] max-w-2xl">
              Review your reserved serial numbers below, apply your Trade-In valuation credit, and inspect real-time vault stock color-coded by cosmetic grade.
            </p>
          </div>
        </div>

        <LiveStockGrid bagCount={bagUnits.length} />

        {/* Bag & Checkout Split */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Itemized Bag */}
          <div className="lg:col-span-7 bg-[#161618] border border-[#2C2C2E] p-6 text-[#F5F5F7]">
            <div className="flex items-center justify-between border-b border-[#2C2C2E] pb-4">
              <h2 className="font-display text-2xl font-semibold">
                Reserved units ({bagUnits.length})
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('#/inventory')}
                className="swiss-link text-xs font-mono-tab font-semibold text-[#FF4D00]"
              >
                Add more units
              </button>
            </div>

            {bagUnits.length === 0 ? (
              <div className="py-10">
                <p className="text-base text-[#98989D]">
                  Your bag is currently empty. Add a serialized unit below or browse the full Spec & Pricing Matrix.
                </p>
                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {VERIFIED_UNITS.slice(0, 4).map((u) => (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => onToggleBag(u.id)}
                      className="flex items-center justify-between border border-[#2C2C2E] bg-[#111111] p-3.5 text-left hover:border-[#FF4D00] transition-colors"
                    >
                      <div>
                        <div className="text-[11px] font-mono-tab text-[#98989D]">
                          {u.serial} · {u.grade} · {u.batteryHealth}%
                        </div>
                        <div className="font-display text-sm font-semibold text-[#F5F5F7]">
                          {u.modelName} ({u.storage})
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 font-mono-tab text-xs font-semibold text-[#FF4D00]">
                        <Plus className="w-3.5 h-3.5" />
                        {formatUsd(u.price)}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="divide-y divide-[#2C2C2E]">
                {bagUnits.map((u) => (
                  <div key={u.id} className="py-5 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tab text-[#98989D]">
                        <span className="font-semibold text-[#F5F5F7]">{u.serial}</span>
                        <GradeBadge grade={u.grade} />
                        <span>{u.batteryHealth}% batt ({u.batteryCycles} cyc)</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onNavigate(`#/models/${u.id}`)}
                        className="mt-1.5 font-display text-lg font-semibold text-[#F5F5F7] hover:text-[#FF4D00] text-left transition-colors"
                      >
                        {u.modelName} — {u.finish} · {u.storage}
                      </button>
                      <div className="text-xs font-mono-tab text-[#98989D]">{u.unlocked}</div>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="font-mono-tab text-lg font-semibold text-[#F5F5F7]">
                        {formatUsd(u.price)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleBag(u.id)}
                        aria-label={`Remove ${u.serial} from bag`}
                        className="w-9 h-9 flex items-center justify-center border border-[#2C2C2E] bg-[#111111] text-[#98989D] hover:border-[#FF453A] hover:text-[#FF453A] transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Trade-In Credit Box */}
            <div className="mt-6 pt-5 border-t border-[#2C2C2E] flex flex-wrap items-center justify-between gap-4">
              {tradeInCredit ? (
                <>
                  <div className="text-xs font-mono-tab">
                    <span className="font-semibold block text-[#F5F5F7]">Active Trade-In Credit Applied</span>
                    <span className="text-[#98989D]">{tradeInCredit.label}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono-tab text-base font-semibold text-[#FF4D00]">
                      −{formatUsd(tradeInCredit.amount)}
                    </span>
                    <button
                      type="button"
                      onClick={onClearCredit}
                      className="text-xs font-mono-tab underline text-[#98989D] hover:text-[#FF453A]"
                    >
                      Remove
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <p className="text-xs font-mono-tab text-[#98989D]">
                    Have a current iPhone to offset your upgrade?
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('#/trade-in')}
                    className="swiss-link text-xs font-mono-tab font-semibold text-[#F5F5F7]"
                  >
                    Calculate Trade-In credit
                    <ArrowRight className="w-3.5 h-3.5 ml-1 text-[#FF4D00]" />
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Dispatch & Order Form */}
          <form
            onSubmit={handleCheckout}
            className="lg:col-span-5 bg-[#161618] border border-[#2C2C2E] p-6 text-[#F5F5F7] space-y-4"
          >
            <h2 className="font-display text-2xl font-semibold border-b border-[#2C2C2E] pb-4">
              Dispatch summary
            </h2>

            <div className="space-y-2 text-xs font-mono-tab border-b border-[#2C2C2E] pb-4">
              <div className="flex justify-between">
                <span className="text-[#98989D]">Hardware subtotal</span>
                <span className="font-semibold text-[#F5F5F7]">{formatUsd(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#98989D]">Insured DHL Express courier</span>
                <span className="font-semibold text-[#F5F5F7]">Included ($0)</span>
              </div>
              {appliedCreditAmount > 0 && (
                <div className="flex justify-between text-[#FF4D00]">
                  <span>Trade-In credit</span>
                  <span className="font-semibold">−{formatUsd(appliedCreditAmount)}</span>
                </div>
              )}
              <div className="flex justify-between pt-2.5 border-t border-[#2C2C2E] text-base">
                <span className="font-semibold text-[#F5F5F7]">Total due</span>
                <span className="font-bold text-[#F5F5F7]">{formatUsd(netTotal)}</span>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label htmlFor="buyer-name" className="block text-xs font-mono-tab text-[#98989D] mb-1">
                  Full name
                </label>
                <input
                  id="buyer-name"
                  type="text"
                  value={buyerName}
                  onChange={(e) => setBuyerName(e.target.value)}
                  placeholder="Elena Vogt"
                  className="w-full h-10 px-3 border border-[#2C2C2E] bg-[#111111] text-sm text-[#F5F5F7] placeholder:text-[#98989D]/50 focus:border-[#FF4D00] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="buyer-email" className="block text-xs font-mono-tab text-[#98989D] mb-1">
                  Receipt & metrology PDF email
                </label>
                <input
                  id="buyer-email"
                  type="email"
                  value={buyerEmail}
                  onChange={(e) => setBuyerEmail(e.target.value)}
                  placeholder="elena@studio.ch"
                  className="w-full h-10 px-3 border border-[#2C2C2E] bg-[#111111] text-sm text-[#F5F5F7] placeholder:text-[#98989D]/50 focus:border-[#FF4D00] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="buyer-city" className="block text-xs font-mono-tab text-[#98989D] mb-1">
                  Delivery city & postal code
                </label>
                <input
                  id="buyer-city"
                  type="text"
                  value={buyerCity}
                  onChange={(e) => setBuyerCity(e.target.value)}
                  placeholder="8001 Zurich, CH"
                  className="w-full h-10 px-3 border border-[#2C2C2E] bg-[#111111] text-sm text-[#F5F5F7] placeholder:text-[#98989D]/50 focus:border-[#FF4D00] focus:outline-none"
                />
              </div>
            </div>

            {formError && (
              <p className="text-xs font-mono-tab font-semibold text-[#FF453A]" role="alert">
                {formError}
              </p>
            )}

            <button
              type="submit"
              disabled={bagUnits.length === 0}
              className="w-full swiss-cta h-12 text-sm whitespace-nowrap"
            >
              <span>Complete Verified Order — {formatUsd(netTotal)}</span>
            </button>

            <p className="text-[11px] font-mono-tab text-[#98989D] leading-relaxed">
              12-month hardware warranty · 14-day return window · Demo storefront (no card charged).
            </p>
          </form>
        </div>

        {/* Store FAQ Accordion */}
        <div className="mt-20 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-3">
            <p className="text-xs font-mono-tab text-[#FF4D00]">Questions</p>
          </div>
          <div className="lg:col-span-9 border-t border-[#2C2C2E]">
            {STORE_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="border-b border-[#2C2C2E]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="font-display text-lg font-semibold text-[#F5F5F7]">{item.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 text-[#98989D] transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#FF4D00]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-base leading-relaxed text-[#98989D] max-w-2xl">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Verified Receipt Modal */}
      {receipt && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="order-receipt-title"
        >
          <div className="w-full max-w-lg border border-[#FF4D00] bg-[#161618] p-8 text-[#F5F5F7]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-mono-tab text-[#FF4D00]">Order Confirmed · Preparing Dispatch</p>
                <h2 id="order-receipt-title" className="mt-1 font-display text-2xl font-semibold">
                  Order #{receipt.orderId}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setReceipt(null)}
                aria-label="Close receipt"
                className="w-9 h-9 flex items-center justify-center border border-[#2C2C2E] bg-[#111111] text-[#F5F5F7] hover:border-[#FF4D00] hover:text-[#FF4D00]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="mt-4 text-sm font-mono-tab leading-relaxed bg-[#111111] border border-[#2C2C2E] p-4 text-[#F5F5F7]">
              {receipt.summary}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#98989D]">
              Dispatch destination: <strong className="text-[#F5F5F7]">{buyerName}</strong> ({buyerCity}). Net total:{' '}
              <strong className="text-[#F5F5F7]">{formatUsd(receipt.netTotal)}</strong>. Because UNIT/16 is an interactive storefront showcase, no payment was charged.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  onClearBag();
                  setReceipt(null);
                  onNavigate('#/');
                }}
                className="swiss-cta h-11 px-6 text-xs"
              >
                <span>Done & Return to Vault</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
