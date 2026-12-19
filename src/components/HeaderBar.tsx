import { useEffect, useRef } from 'react';
import { ArrowLeft, Phone, Search, X } from 'lucide-react';
import { Product } from '../data/catalog';
import { formatDzd, Locale, TRANSLATIONS } from '../data/i18n';
import { STORE_CONTACT } from '../data/storeConfig';

export type ActiveRoute = 'product' | 'store' | 'vision' | 'magazine';

interface HeaderBarProps {
  locale: Locale;
  onChangeLocale: (locale: Locale) => void;
  activeRoute: ActiveRoute;
  onNavigate: (route: ActiveRoute) => void;
  bagCount: number;
  onOpenBag: () => void;
  isSearchOpen: boolean;
  onToggleSearch: () => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  searchResults: Product[];
  onSelectProduct: (productId: string) => void;
  activeProduct?: Product;
}

const LOCALES: Locale[] = ['en', 'fr', 'ar'];

export function HeaderBar({
  locale,
  onChangeLocale,
  activeRoute,
  onNavigate,
  bagCount,
  onOpenBag,
  isSearchOpen,
  onToggleSearch,
  searchQuery,
  onSearchChange,
  searchResults,
  onSelectProduct,
  activeProduct,
}: HeaderBarProps) {
  const searchInputRef = useRef<HTMLInputElement>(null);
  const t = TRANSLATIONS[locale];

  useEffect(() => {
    if (isSearchOpen) {
      searchInputRef.current?.focus();
    }
  }, [isSearchOpen]);

  return (
    <header className="relative bg-white">
      {/* Main 3-Zone Top Bar */}
      <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-x-4 gap-y-2 px-5 sm:px-10 lg:px-14 min-h-16 py-3 sm:py-0 border-b border-[#E6E6E1]">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          dir="ltr"
          onClick={() => onNavigate('product')}
          className="font-display text-sm sm:text-base font-bold uppercase tracking-[0.2em] text-[#0A0A0A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A] cursor-pointer"
        >
          IRON THEORY
        </button>

        {/* Zone 2: Center Uppercase Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="order-3 sm:order-2 w-full sm:w-auto flex items-center justify-center gap-5 sm:gap-8 text-[11px] sm:text-xs font-medium uppercase tracking-[0.14em] pt-2 sm:pt-0 border-t sm:border-t-0 border-[#F0F0EC]"
        >
          <button
            type="button"
            onClick={() => onNavigate('store')}
            className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A] ${
              activeRoute === 'store' || activeRoute === 'product'
                ? 'border-[#0A0A0A] text-[#0A0A0A]'
                : 'border-transparent text-[#6B6B66] hover:text-[#0A0A0A]'
            }`}
          >
            {t.nav.shop}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('vision')}
            className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A] ${
              activeRoute === 'vision'
                ? 'border-[#0A0A0A] text-[#0A0A0A]'
                : 'border-transparent text-[#6B6B66] hover:text-[#0A0A0A]'
            }`}
          >
            {t.nav.vision}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('magazine')}
            className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A] ${
              activeRoute === 'magazine'
                ? 'border-[#0A0A0A] text-[#0A0A0A]'
                : 'border-transparent text-[#6B6B66] hover:text-[#0A0A0A]'
            }`}
          >
            {t.nav.magazine}
          </button>
        </nav>

        {/* Zone 3: Language Switcher + Search + Bag */}
        <div className="order-2 sm:order-3 flex items-center gap-3.5 sm:gap-5 shrink-0 text-[11px] sm:text-xs font-medium uppercase tracking-[0.12em]">
          <div
            dir="ltr"
            role="group"
            aria-label="Language selector"
            className="flex items-center gap-1.5 font-mono text-[11px] tracking-[0.08em] text-[#8A8A84] shrink-0"
          >
            {LOCALES.map((loc, idx) => {
              const isActive = locale === loc;
              return (
                <span key={loc} className="inline-flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onChangeLocale(loc)}
                    aria-pressed={isActive}
                    className={`uppercase py-0.5 border-b transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'text-[#0A0A0A] border-[#0A0A0A] font-medium'
                        : 'text-[#8A8A84] border-transparent hover:text-[#0A0A0A]'
                    }`}
                  >
                    {loc.toUpperCase()}
                  </button>
                  {idx < LOCALES.length - 1 && (
                    <span aria-hidden="true" className="text-[#D4D4CE]">
                      /
                    </span>
                  )}
                </span>
              );
            })}
          </div>

          <span aria-hidden="true" className="h-3 w-px bg-[#E2E2DC]" />

          <button
            type="button"
            onClick={onToggleSearch}
            aria-expanded={isSearchOpen}
            className="whitespace-nowrap shrink-0 py-1 text-[#0A0A0A] hover:text-[#6B6B66] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A]"
          >
            {isSearchOpen ? t.nav.close : t.nav.search}
          </button>

          <button
            type="button"
            onClick={onOpenBag}
            className="whitespace-nowrap shrink-0 py-1 text-[#0A0A0A] hover:text-[#6B6B66] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A]"
          >
            {t.nav.bag} (
            <span dir="ltr" className="font-mono tabular-nums">
              {bagCount}
            </span>
            )
          </button>
        </div>
      </div>

      {/* Expandable Minimal Search Strip */}
      {isSearchOpen && (
        <div className="border-b border-[#E6E6E1] bg-[#FAF9F7] px-5 sm:px-10 lg:px-14 py-4">
          <div className="flex items-center gap-3 border-b border-[#0A0A0A] pb-2">
            <Search className="w-4 h-4 text-[#0A0A0A] shrink-0" strokeWidth={1.5} />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={t.nav.searchPlaceholder}
              className="w-full bg-transparent text-sm text-[#0A0A0A] placeholder:text-[#8A8A84] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search query"
                className="p-1 text-[#6B6B66] hover:text-[#0A0A0A] cursor-pointer"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            )}
          </div>

          <div className="mt-4">
            {searchResults.length === 0 ? (
              <p className="text-xs text-[#6B6B66] uppercase tracking-[0.12em] py-2">
                {t.nav.noSearchMatches}
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 max-h-72 overflow-y-auto">
                {searchResults.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onSelectProduct(item.id);
                      onToggleSearch();
                    }}
                    className="flex items-center gap-3 text-start p-2 border border-[#E6E6E1] bg-white hover:border-[#0A0A0A] transition-colors cursor-pointer"
                  >
                    <img
                      src={item.variants[0].image}
                      alt={item.title[locale]}
                      referrerPolicy="no-referrer"
                      className="w-12 h-16 object-cover bg-[#F5F5F2] shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-[10px] text-[#6B6B66] uppercase tracking-[0.1em] truncate">
                        <span dir="ltr" className="font-mono">
                          {item.code}
                        </span>{' '}
                        · {t.genders[item.gender]} · {t.seasons[item.season]}
                      </p>
                      <p className="font-display text-xs font-semibold uppercase tracking-[0.04em] text-[#0A0A0A] truncate">
                        {item.title[locale]}
                      </p>
                      <p
                        dir="ltr"
                        className="font-mono tabular-nums text-xs text-[#0A0A0A] mt-0.5 inline-block"
                      >
                        {formatDzd(item.variants[0].priceDzd, locale)}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Subtle Secondary Sub-bar: BACK TO STORE + Customer Service Line */}
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 sm:px-10 lg:px-14 py-3 border-b border-[#EFEFEB]">
        {activeRoute === 'store' ? (
          <span className="text-[11px] uppercase tracking-[0.14em] text-[#6B6B66]">
            {t.nav.archiveIndex}
          </span>
        ) : (
          <button
            type="button"
            onClick={() => onNavigate('store')}
            className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#6B6B66] hover:text-[#0A0A0A] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A]"
          >
            <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" strokeWidth={1.5} />
            <span>{t.nav.backToStore}</span>
          </button>
        )}

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] uppercase tracking-[0.1em] text-[#6B6B66]">
          {activeRoute === 'product' && activeProduct && (
            <>
              <span className="hidden md:inline-flex items-center gap-1.5 text-[#85857F]">
                <span dir="ltr" className="font-mono">
                  {activeProduct.code}
                </span>
                <span aria-hidden="true">/</span>
                <span>{t.genders[activeProduct.gender]}</span>
                <span aria-hidden="true">·</span>
                <span>{t.seasons[activeProduct.season]}</span>
              </span>
              <span aria-hidden="true" className="hidden md:inline text-[#D4D4CE]">
                |
              </span>
            </>
          )}

          <a
            href={STORE_CONTACT.phoneHref}
            className="inline-flex items-center gap-1.5 text-[#0A0A0A] hover:text-[#6B6B66] transition-colors whitespace-nowrap"
          >
            <Phone className="w-3 h-3 shrink-0" strokeWidth={1.5} />
            <span>{t.contact.customerService}:</span>
            <span dir="ltr" className="font-mono tabular-nums font-medium">
              {STORE_CONTACT.phoneDisplay}
            </span>
          </a>

          <a
            href={STORE_CONTACT.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-block text-[#6B6B66] hover:text-[#0A0A0A] underline underline-offset-4 transition-colors whitespace-nowrap"
          >
            {t.contact.whatsapp}
          </a>
        </div>
      </div>
    </header>
  );
}
