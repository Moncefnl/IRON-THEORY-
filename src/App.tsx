import { useEffect, useMemo, useState } from 'react';
import { Phone } from 'lucide-react';
import { CATALOG, Product, ProductVariant } from './data/catalog';
import { Locale, TRANSLATIONS } from './data/i18n';
import { STORE_CONTACT } from './data/storeConfig';
import { ActiveRoute, HeaderBar } from './components/HeaderBar';
import { ProductDetailView } from './components/ProductDetailView';
import { StoreCatalogView } from './components/StoreCatalogView';
import { MagazineView, VisionView } from './components/EditorialViews';
import { BagDrawer, BagItem } from './components/BagDrawer';

const BAG_STORAGE_KEY = 'iron_theory_bag_v2';
const LOCALE_STORAGE_KEY = 'iron_theory_locale_v1';

export default function App() {
  const [locale, setLocale] = useState<Locale>(() => {
    try {
      const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
      if (saved === 'en' || saved === 'fr' || saved === 'ar') return saved;
    } catch {
      // Ignore storage errors
    }
    return 'en';
  });

  const [activeRoute, setActiveRoute] = useState<ActiveRoute>('product');
  const [activeProductId, setActiveProductId] = useState<string>(CATALOG[0].id);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isBagOpen, setIsBagOpen] = useState<boolean>(false);

  const [bagItems, setBagItems] = useState<BagItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(BAG_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as BagItem[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bagItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [bagItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // Ignore storage quota errors
    }
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
  }, [locale]);

  const t = TRANSLATIONS[locale];

  const activeProduct = useMemo(
    () => CATALOG.find((p) => p.id === activeProductId) || CATALOG[0],
    [activeProductId]
  );

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return CATALOG;
    return CATALOG.filter(
      (item) =>
        item.title.en.toLowerCase().includes(q) ||
        item.title.fr.toLowerCase().includes(q) ||
        item.title.ar.toLowerCase().includes(q) ||
        item.subtitle[locale].toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        t.categories[item.category].toLowerCase().includes(q) ||
        item.gender.toLowerCase().includes(q) ||
        t.genders[item.gender].toLowerCase().includes(q) ||
        item.season.toLowerCase().includes(q) ||
        t.seasons[item.season].toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q)
    );
  }, [searchQuery, locale, t.categories, t.genders, t.seasons]);

  const bagCount = useMemo(
    () => bagItems.reduce((sum, item) => sum + item.quantity, 0),
    [bagItems]
  );

  const handleSelectProduct = (productId: string) => {
    setActiveProductId(productId);
    setActiveRoute('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToBag = (
    product: Product,
    variant: ProductVariant,
    size: string
  ) => {
    const key = `${product.id}__${variant.id}__${size}`;
    setBagItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          variantId: variant.id,
          sku: variant.sku,
          size,
          priceDzd: variant.priceDzd,
          image: variant.image,
          quantity: 1,
        },
      ];
    });
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setBagItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClearBag = () => {
    setBagItems([]);
  };

  return (
    <div
      dir={locale === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen bg-[#090909] p-2.5 sm:p-5 md:p-8 flex flex-col justify-between"
    >
      {/* Crisp White Inner Editorial Product Canvas */}
      <div className="w-full max-w-[1380px] mx-auto bg-white border border-[#242422] flex-1 flex flex-col">
        <HeaderBar
          locale={locale}
          onChangeLocale={setLocale}
          activeRoute={activeRoute}
          onNavigate={(route) => {
            setActiveRoute(route);
            setIsSearchOpen(false);
          }}
          bagCount={bagCount}
          onOpenBag={() => setIsBagOpen(true)}
          isSearchOpen={isSearchOpen}
          onToggleSearch={() => setIsSearchOpen((prev) => !prev)}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          searchResults={searchResults}
          onSelectProduct={handleSelectProduct}
          activeProduct={activeProduct}
        />

        <main className="flex-1">
          {activeRoute === 'product' && (
            <ProductDetailView
              locale={locale}
              product={activeProduct}
              onAddToBag={handleAddToBag}
              onOpenBag={() => setIsBagOpen(true)}
            />
          )}

          {activeRoute === 'store' && (
            <StoreCatalogView
              locale={locale}
              products={CATALOG}
              onSelectProduct={handleSelectProduct}
            />
          )}

          {activeRoute === 'vision' && (
            <VisionView
              locale={locale}
              onExploreShell={() => handleSelectProduct(CATALOG[0].id)}
            />
          )}

          {activeRoute === 'magazine' && (
            <MagazineView
              locale={locale}
              onExploreShell={() => handleSelectProduct(CATALOG[0].id)}
            />
          )}
        </main>

        {/* Minimal Quiet Footer with Customer Service Contact */}
        <footer className="px-5 sm:px-10 lg:px-14 py-6 border-t border-[#E6E6E1] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 text-[11px] uppercase tracking-[0.12em] text-[#6B6B66]">
          <span>{t.footer.rights}</span>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href={STORE_CONTACT.phoneHref}
              className="inline-flex items-center gap-1.5 text-[#0A0A0A] hover:text-[#6B6B66] transition-colors whitespace-nowrap"
            >
              <Phone className="w-3 h-3 shrink-0" strokeWidth={1.5} />
              <span>{t.contact.callUs}:</span>
              <span dir="ltr" className="font-mono tabular-nums font-medium">
                {STORE_CONTACT.phoneDisplay}
              </span>
            </a>
            <a
              href={STORE_CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0A0A0A] underline underline-offset-4 transition-colors whitespace-nowrap"
            >
              {t.contact.whatsapp}
            </a>
            <span className="text-[#8A8A84]">{STORE_CONTACT.hours[locale]}</span>
          </div>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setActiveRoute('store')}
              className="hover:text-[#0A0A0A] transition-colors cursor-pointer"
            >
              {t.nav.shop}
            </button>
            <button
              type="button"
              onClick={() => setActiveRoute('vision')}
              className="hover:text-[#0A0A0A] transition-colors cursor-pointer"
            >
              {t.nav.vision}
            </button>
            <button
              type="button"
              onClick={() => setActiveRoute('magazine')}
              className="hover:text-[#0A0A0A] transition-colors cursor-pointer"
            >
              {t.nav.magazine}
            </button>
          </div>
        </footer>
      </div>

      <BagDrawer
        locale={locale}
        isOpen={isBagOpen}
        onClose={() => setIsBagOpen(false)}
        items={bagItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearBag={handleClearBag}
      />
    </div>
  );
}
