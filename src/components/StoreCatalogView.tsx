import { useMemo, useState } from 'react';
import { Product } from '../data/catalog';
import {
  CategoryKey,
  formatDzd,
  formatUrgency,
  GenderFilterKey,
  Locale,
  SeasonFilterKey,
  TRANSLATIONS,
} from '../data/i18n';
import { StudioImage } from './StudioImage';

interface StoreCatalogViewProps {
  locale: Locale;
  products: Product[];
  onSelectProduct: (productId: string) => void;
}

const GENDERS: GenderFilterKey[] = ['All', 'Men', 'Women', 'Unisex'];
const SEASONS: SeasonFilterKey[] = ['All', 'Winter', 'Summer', 'All-Season'];
const CATEGORIES: CategoryKey[] = [
  'All',
  'Outerwear',
  'Knitwear',
  'Tailoring',
  'Shirts & Tees',
  'Dresses & Sets',
  'Footwear',
  'Accessories',
];

export function StoreCatalogView({
  locale,
  products,
  onSelectProduct,
}: StoreCatalogViewProps) {
  const [selectedGender, setSelectedGender] = useState<GenderFilterKey>('All');
  const [selectedSeason, setSelectedSeason] = useState<SeasonFilterKey>('All');
  const [selectedCategory, setSelectedCategory] = useState<CategoryKey>('All');

  const t = TRANSLATIONS[locale];

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const genderMatch =
        selectedGender === 'All'
          ? true
          : selectedGender === 'Unisex'
            ? p.gender === 'Unisex'
            : p.gender === selectedGender || p.gender === 'Unisex';

      const seasonMatch =
        selectedSeason === 'All' ? true : p.season === selectedSeason;

      const categoryMatch =
        selectedCategory === 'All' ? true : p.category === selectedCategory;

      return genderMatch && seasonMatch && categoryMatch;
    });
  }, [products, selectedGender, selectedSeason, selectedCategory]);

  const resetFilters = () => {
    setSelectedGender('All');
    setSelectedSeason('All');
    setSelectedCategory('All');
  };

  return (
    <section className="px-5 sm:px-10 lg:px-14 py-8 sm:py-12">
      {/* Store Heading */}
      <div className="pb-7 border-b border-[#E6E6E1]">
        <h1 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[-0.02em] text-[#0A0A0A]">
          {t.store.heading}
        </h1>
        <p className="mt-2 text-sm text-[#5A5A55] max-w-3xl">
          {t.store.subheading}
        </p>
      </div>

      {/* Structured Brutalist Filter Matrix: Gender + Season + Category */}
      <div className="py-5 border-b border-[#E6E6E1] space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Gender Filter */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#787872] min-w-[76px]">
              {t.store.genderLabel}
            </span>
            <div
              role="tablist"
              aria-label={t.store.genderLabel}
              className="flex flex-wrap items-center gap-1 border border-[#D8D8D2] p-1"
            >
              {GENDERS.map((gender) => {
                const active = selectedGender === gender;
                return (
                  <button
                    key={gender}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedGender(gender)}
                    className={`px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#0A0A0A] text-white'
                        : 'text-[#6B6B66] hover:text-[#0A0A0A]'
                    }`}
                  >
                    {t.genders[gender]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Season Filter */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#787872] min-w-[76px] lg:min-w-0">
              {t.store.seasonLabel}
            </span>
            <div
              role="tablist"
              aria-label={t.store.seasonLabel}
              className="flex flex-wrap items-center gap-1 border border-[#D8D8D2] p-1"
            >
              {SEASONS.map((season) => {
                const active = selectedSeason === season;
                return (
                  <button
                    key={season}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedSeason(season)}
                    className={`px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#0A0A0A] text-white'
                        : 'text-[#6B6B66] hover:text-[#0A0A0A]'
                    }`}
                  >
                    {t.seasons[season]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Category Hairline Filter Row */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#787872] min-w-[76px]">
            {t.store.categoryLabel}
          </span>
          <div
            role="tablist"
            aria-label={t.store.categoryLabel}
            className="flex flex-wrap items-center gap-x-5 gap-y-2"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`py-1 text-[11px] font-medium uppercase tracking-[0.12em] whitespace-nowrap border-b transition-colors cursor-pointer ${
                    active
                      ? 'border-[#0A0A0A] text-[#0A0A0A]'
                      : 'border-transparent text-[#6B6B66] hover:text-[#0A0A0A]'
                  }`}
                >
                  {t.categories[category]}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Count + COD Notice */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-[0.12em] text-[#6B6B66]">
        <span>
          <span dir="ltr" className="font-mono tabular-nums text-[#0A0A0A]">
            {filtered.length}
          </span>{' '}
          {t.store.pieceCount}
        </span>
        <span>{t.pdp.codNote}</span>
      </div>

      {/* Product Grid or Empty State */}
      {filtered.length === 0 ? (
        <div className="my-14 py-12 border border-[#E6E6E1] bg-[#FAF9F7] text-center px-6">
          <p className="text-xs uppercase tracking-[0.14em] text-[#6B6B66]">
            {t.store.emptyFilter}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 h-10 px-6 bg-[#0A0A0A] text-white text-[11px] font-medium uppercase tracking-[0.14em] cursor-pointer"
          >
            {t.store.resetFilters}
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((product) => {
            const primaryVariant = product.variants[0];
            const finishCount = product.variants.length;
            return (
              <button
                key={product.id}
                type="button"
                onClick={() => onSelectProduct(product.id)}
                className="group text-start flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A]"
              >
                <div className="w-full aspect-[3/4] bg-[#F6F6F3] border border-[#EAEAE5] p-6 transition-transform duration-200 group-hover:-translate-y-0.5">
                  <StudioImage
                    src={primaryVariant.image}
                    alt={product.title[locale]}
                    containerClassName="w-full h-full"
                    fallbackTitle={product.title[locale]}
                  />
                </div>

                <div className="mt-4 flex items-baseline justify-between gap-3">
                  <span className="text-[11px] uppercase tracking-[0.1em] text-[#6B6B66] inline-flex flex-wrap items-center gap-1.5">
                    <span dir="ltr" className="font-mono">
                      {product.code}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{t.genders[product.gender]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{t.seasons[product.season]}</span>
                  </span>
                  <span className="text-[11px] text-[#8B2E1E] shrink-0">
                    {formatUrgency(primaryVariant.stockRemaining, locale)}
                  </span>
                </div>

                <div className="mt-1.5 flex items-baseline justify-between gap-4">
                  <h2 className="font-display text-sm font-bold uppercase tracking-[0.04em] text-[#0A0A0A] group-hover:underline underline-offset-4">
                    {product.title[locale]}
                  </h2>
                  <span
                    dir="ltr"
                    className="font-mono tabular-nums text-sm font-medium text-[#0A0A0A] shrink-0"
                  >
                    {formatDzd(primaryVariant.priceDzd, locale)}
                  </span>
                </div>

                <p className="mt-1 text-xs text-[#6B6B66]">
                  {t.categories[product.category]} ·{' '}
                  <span dir="ltr" className="font-mono tabular-nums">
                    {finishCount}
                  </span>{' '}
                  {finishCount === 1
                    ? t.store.finishSingular
                    : t.store.finishPlural}
                </p>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
