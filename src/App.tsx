import React, { useEffect, useState } from 'react';
import { ArrowUp, Menu, X } from 'lucide-react';
import { CategoryId, STORE_META, TOKENS } from './data/catalog';
import { BitmapText } from './components/BitmapText';
import { HomePage } from './pages/HomePage';
import { InventoryPage } from './pages/InventoryPage';
import { ModelsPage } from './pages/ModelsPage';
import { SpecsPage } from './pages/SpecsPage';
import { GradeGuidePage } from './pages/GradeGuidePage';
import { TradeInCredit, TradeInPage } from './pages/TradeInPage';
import { CheckoutPage } from './pages/CheckoutPage';

interface ParsedRoute {
  view: 'home' | 'inventory' | 'models' | 'specs' | 'grades' | 'trade-in' | 'buy' | '404';
  param?: string;
}

function parseHash(hash: string): ParsedRoute {
  const clean = (hash || '#/').replace(/^#/, '');
  if (clean === '' || clean === '/') return { view: 'home' };
  const parts = clean.split('/').filter(Boolean);
  if (parts[0] === 'inventory') return { view: 'inventory' };
  if (parts[0] === 'models') return { view: 'models', param: parts[1] };
  if (parts[0] === 'specs') return { view: 'specs' };
  if (parts[0] === 'grades') return { view: 'grades' };
  if (parts[0] === 'trade-in') return { view: 'trade-in' };
  if (parts[0] === 'buy') return { view: 'buy' };
  return { view: '404' };
}

const NAV_ITEMS = [
  { label: 'Inventory', href: '#/inventory', view: 'inventory' },
  { label: 'Models', href: '#/models', view: 'models' },
  { label: 'Specs', href: '#/specs', view: 'specs' },
  { label: 'Grade Guide', href: '#/grades', view: 'grades' },
  { label: 'Trade-In', href: '#/trade-in', view: 'trade-in' },
] as const;

export function App() {
  const [route, setRoute] = useState<ParsedRoute>(() => parseHash(window.location.hash));
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [wiping, setWiping] = useState(false);
  const [inventoryCategory, setInventoryCategory] = useState<CategoryId | 'all'>('all');

  const [motionOn, setMotionOn] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return false;
    }
    return true;
  });

  const [bagIds, setBagIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('unit16.bag');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore
    }
    return ['u16-0402'];
  });

  const [tradeInCredit, setTradeInCredit] = useState<TradeInCredit | null>(() => {
    try {
      const raw = localStorage.getItem('unit16.tradein');
      if (raw) return JSON.parse(raw);
    } catch {
      // ignore
    }
    return null;
  });

  useEffect(() => {
    try {
      localStorage.setItem('unit16.bag', JSON.stringify(bagIds));
    } catch {
      // ignore
    }
  }, [bagIds]);

  useEffect(() => {
    try {
      if (tradeInCredit) localStorage.setItem('unit16.tradein', JSON.stringify(tradeInCredit));
      else localStorage.removeItem('unit16.tradein');
    } catch {
      // ignore
    }
  }, [tradeInCredit]);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHash(window.location.hash);
      setMenuOpen(false);
      if (motionOn) {
        setWiping(true);
        window.setTimeout(() => {
          setRoute(next);
          window.scrollTo(0, 0);
        }, 90);
        window.setTimeout(() => setWiping(false), 190);
      } else {
        setRoute(next);
        window.scrollTo(0, 0);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [motionOn]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navigate = (hash: string) => {
    setMenuOpen(false);
    if (window.location.hash === hash) {
      window.scrollTo({ top: 0, behavior: motionOn ? 'smooth' : 'auto' });
      return;
    }
    window.location.hash = hash;
  };

  const toggleBag = (unitId: string) => {
    setBagIds((prev) =>
      prev.includes(unitId) ? prev.filter((id) => id !== unitId) : [...prev, unitId]
    );
  };

  const handleSelectCategoryForInventory = (categoryId: CategoryId) => {
    setInventoryCategory(categoryId);
    navigate('#/inventory');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0A0A0A] text-[#F5F5F7]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-4 focus:z-50 focus:bg-[#FF4D00] focus:text-[#0A0A0A] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
      >
        Skip to content
      </a>

      {/* Strict 3-Zone Top Bar Contract */}
      <header className="fixed top-0 left-0 right-0 z-40 h-[64px] bg-[#0A0A0A]/95 backdrop-blur-sm border-b border-[#2C2C2E]">
        <div className="max-w-[1440px] mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element Brand Wordmark */}
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              setInventoryCategory('all');
              navigate('#/');
            }}
            className="font-display text-xl font-bold tracking-tight text-[#F5F5F7] whitespace-nowrap shrink-0"
          >
            {STORE_META.name}
          </a>

          {/* Zone 2: 5 concise single-line text navigation links */}
          <nav className="hidden md:flex items-center gap-6" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const active = route.view === item.view;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    if (item.view === 'inventory') setInventoryCategory('all');
                    navigate(item.href);
                  }}
                  className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 transition-colors ${
                    active
                      ? 'text-[#FF4D00] border-b-2 border-[#FF4D00]'
                      : 'text-[#98989D] swiss-link'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single primary Buy Now CTA */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#/buy"
              onClick={(e) => {
                e.preventDefault();
                navigate('#/buy');
              }}
              className="hidden sm:inline-flex swiss-cta h-10 px-5 text-xs font-mono-tab whitespace-nowrap shrink-0"
            >
              <span>{bagIds.length > 0 ? `Buy Now (${bagIds.length})` : 'Buy Now'}</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 border border-[#2C2C2E] bg-[#161618] text-[#F5F5F7]"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 top-[64px] z-30 bg-[#0A0A0A] px-6 py-8 flex flex-col justify-between overflow-y-auto md:hidden"
          role="dialog"
          aria-label="Mobile navigation"
        >
          <nav className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => {
              const active = route.view === item.view;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(item.href);
                  }}
                  className={`font-display text-3xl font-semibold py-2.5 border-b border-[#2C2C2E] ${
                    active ? 'text-[#FF4D00]' : 'text-[#F5F5F7]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
          <div className="pt-8">
            <button
              type="button"
              onClick={() => navigate('#/buy')}
              className="w-full swiss-cta h-12 text-sm font-mono-tab"
            >
              <span>{bagIds.length > 0 ? `Buy Now (${bagIds.length})` : 'Buy Now'}</span>
            </button>
          </div>
        </div>
      )}

      {/* Subtle Stepped Route Transition Curtain */}
      {wiping && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-50 pointer-events-none bg-[#0A0A0A]/95 transition-opacity duration-150"
        />
      )}

      {/* Main Content */}
      <main id="main-content" className="flex-1">
        {route.view === 'home' && (
          <HomePage
            motionOn={motionOn}
            onToggleMotion={() => setMotionOn((m) => !m)}
            bagIds={bagIds}
            onToggleBag={toggleBag}
            onNavigate={navigate}
            onSelectCategoryForInventory={handleSelectCategoryForInventory}
          />
        )}
        {route.view === 'inventory' && (
          <InventoryPage
            bagIds={bagIds}
            onToggleBag={toggleBag}
            initialCategory={inventoryCategory}
            onNavigate={navigate}
          />
        )}
        {route.view === 'models' && (
          <ModelsPage
            unitId={route.param}
            bagIds={bagIds}
            onToggleBag={toggleBag}
            onNavigate={navigate}
          />
        )}
        {route.view === 'specs' && <SpecsPage onNavigate={navigate} />}
        {route.view === 'grades' && <GradeGuidePage />}
        {route.view === 'trade-in' && (
          <TradeInPage
            activeCredit={tradeInCredit}
            onApplyCredit={(credit) => setTradeInCredit(credit)}
            onNavigate={navigate}
          />
        )}
        {route.view === 'buy' && (
          <CheckoutPage
            bagIds={bagIds}
            onToggleBag={toggleBag}
            onClearBag={() => setBagIds([])}
            tradeInCredit={tradeInCredit}
            onClearCredit={() => setTradeInCredit(null)}
            onNavigate={navigate}
          />
        )}
        {route.view === '404' && (
          <section className="surface-obsidian min-h-[70vh] px-4 sm:px-6 lg:px-8 py-24">
            <div className="max-w-[1440px] mx-auto">
              <BitmapText text="404" cellSize={12} fill={TOKENS.accent} className="mb-6" />
              <h1 className="font-display text-4xl font-semibold text-[#F5F5F7]">
                Serial not found in vault.
              </h1>
              <button
                type="button"
                onClick={() => navigate('#/')}
                className="mt-6 swiss-cta h-11 px-6 text-sm"
              >
                <span>Return to storefront</span>
              </button>
            </div>
          </section>
        )}
      </main>

      {/* Quiet Swiss Footer */}
      <footer className="bg-[#0A0A0A] border-t border-[#2C2C2E] px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-[#2C2C2E]">
            <div className="lg:col-span-4">
              <BitmapText text="UNIT/16" cellSize={3.8} fill={TOKENS.silver} className="mb-4" />
              <p className="text-sm text-[#98989D] max-w-sm leading-relaxed">
                {STORE_META.tagline}
              </p>
            </div>

            <div className="lg:col-span-3">
              <p className="text-xs font-mono-tab text-[#FF4D00] mb-3">Storefront</p>
              <ul className="space-y-2 text-sm text-[#F5F5F7]/85">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(item.href);
                      }}
                      className="swiss-link"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#/buy"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('#/buy');
                    }}
                    className="swiss-link"
                  >
                    Buy Now & Live Stock
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <p className="text-xs font-mono-tab text-[#FF4D00] mb-3">Inspection Vault</p>
              <address className="not-italic text-sm text-[#F5F5F7]/85 space-y-1">
                <p>{STORE_META.operator}</p>
                <p>{STORE_META.location}</p>
                <p className="pt-2 font-mono-tab text-xs text-[#98989D]">{STORE_META.warranty}</p>
              </address>
            </div>

            <div className="lg:col-span-2">
              <p className="text-xs font-mono-tab text-[#FF4D00] mb-3">Guarantee</p>
              <p className="text-xs text-[#98989D] leading-relaxed">
                42-point optical inspection, clean GSMA IMEI, and verified battery cycles on every serial.
              </p>
            </div>
          </div>

          <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-xs font-mono-tab text-[#98989D]">
            <p>
              UNIT/16 is a boutique e-commerce showcase. All orders generate local verification receipts only.
            </p>
            <p>© 2026 {STORE_META.operator}</p>
          </div>
        </div>
      </footer>

      {/* Scroll to top */}
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: motionOn ? 'smooth' : 'auto' })}
          aria-label="Scroll back to top"
          className="fixed bottom-5 right-5 z-30 w-11 h-11 flex items-center justify-center bg-[#161618] text-[#F5F5F7] border border-[#2C2C2E] hover:border-[#FF4D00] hover:text-[#FF4D00] transition-colors"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}

export default App;
