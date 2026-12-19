import { useState, useEffect } from 'react';
import { Maximize2, X, Check } from 'lucide-react';
import { Product, ProductVariant } from '../data/catalog';
import { formatDzd, formatUrgency, Locale, TRANSLATIONS } from '../data/i18n';
import { StudioImage } from './StudioImage';

interface ProductDetailViewProps {
  locale: Locale;
  product: Product;
  onAddToBag: (product: Product, variant: ProductVariant, size: string) => void;
  onOpenBag: () => void;
}

export function ProductDetailView({
  locale,
  product,
  onAddToBag,
  onOpenBag,
}: ProductDetailViewProps) {
  const t = TRANSLATIONS[locale];

  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    product.variants[0].id
  );
  const [selectedImageIndex, setSelectedImageIndex] = useState<number>(0);
  const [selectedSize, setSelectedSize] = useState<string>(
    product.sizes[1] || product.sizes[0]
  );
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);

  useEffect(() => {
    setSelectedVariantId(product.variants[0].id);
    setSelectedImageIndex(0);
    setSelectedSize(product.sizes[1] || product.sizes[0]);
    setAddedFeedback(false);
    setIsZoomOpen(false);
  }, [product]);

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) || product.variants[0];

  const galleryImages =
    activeVariant.detailImages.length > 0
      ? activeVariant.detailImages
      : [activeVariant.image];

  const currentImage = galleryImages[selectedImageIndex] || activeVariant.image;

  const handleVariantSelect = (variantId: string) => {
    setSelectedVariantId(variantId);
    setSelectedImageIndex(0);
  };

  const handleAdd = () => {
    onAddToBag(product, activeVariant, selectedSize);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 2400);
  };

  const formattedPrice = formatDzd(activeVariant.priceDzd, locale);

  return (
    <section className="px-5 sm:px-10 lg:px-14 py-8 sm:py-12 lg:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        {/* Left Column: Generous Studio Product Imagery */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="relative bg-[#F6F6F3] border border-[#EAEAE5] p-6 sm:p-10 lg:p-14">
            <button
              type="button"
              onClick={() => setIsZoomOpen(true)}
              aria-label={`${product.title[locale]} — ${activeVariant.name[locale]}`}
              className="group relative block w-full aspect-[3/4] cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A]"
            >
              <StudioImage
                src={currentImage}
                alt={`${product.title[locale]} — ${activeVariant.name[locale]}`}
                containerClassName="w-full h-full"
                className="transition-transform duration-300 group-hover:scale-[1.015]"
                fallbackTitle={product.title[locale]}
              />
              <span className="absolute bottom-3 end-3 inline-flex items-center gap-1.5 bg-white/95 border border-[#DCDCD6] px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#0A0A0A] opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-3 h-3" strokeWidth={1.5} />
                {t.pdp.inspect}
              </span>
            </button>
          </div>

          {galleryImages.length > 1 && (
            <div className="flex items-center gap-3">
              {galleryImages.map((imgSrc, idx) => (
                <button
                  key={imgSrc}
                  type="button"
                  onClick={() => setSelectedImageIndex(idx)}
                  aria-label={`${t.pdp.view} ${idx + 1}`}
                  className={`relative w-16 aspect-[3/4] border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] ${
                    selectedImageIndex === idx
                      ? 'border-[#0A0A0A]'
                      : 'border-[#DCDCD6] hover:border-[#787872]'
                  }`}
                >
                  <StudioImage
                    src={imgSrc}
                    alt={`${product.title[locale]} ${idx + 1}`}
                    containerClassName="w-full h-full"
                  />
                </button>
              ))}
              <span dir="ltr" className="ms-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#787872] tabular-nums">
                {t.pdp.view} 0{selectedImageIndex + 1} / 0{galleryImages.length}
              </span>
            </div>
          )}
        </div>

        {/* Right Column: Sticky Editorial Purchase Module */}
        <div className="lg:col-span-5 lg:sticky lg:top-8 flex flex-col">
          {/* Quiet Category / Code Kicker */}
          <p className="text-[11px] uppercase tracking-[0.14em] text-[#6B6B66] mb-3 flex flex-wrap items-center gap-2">
            <span dir="ltr" className="font-mono">
              {product.code}
            </span>
            <span aria-hidden="true">·</span>
            <span>{t.genders[product.gender]}</span>
            <span aria-hidden="true">·</span>
            <span>{t.seasons[product.season]}</span>
            <span aria-hidden="true">·</span>
            <span>{product.subtitle[locale]}</span>
          </p>

          {/* Bold Uppercase Product Title */}
          <h1 className="font-display text-2xl sm:text-3xl lg:text-[2.1rem] font-bold uppercase tracking-[-0.02em] leading-[1.12] text-[#0A0A0A] text-balance">
            {product.title[locale]}
          </h1>

          {/* Clear DZD Price & Subtle Stock Urgency */}
          <div className="mt-4 pb-6 border-b border-[#E6E6E1] flex items-baseline justify-between gap-4">
            <span dir="ltr" className="font-mono tabular-nums text-xl font-medium text-[#0A0A0A] inline-block">
              {formattedPrice}
            </span>
            <span className="text-xs tracking-[0.03em] text-[#8B2E1E]">
              {formatUrgency(activeVariant.stockRemaining, locale)}
            </span>
          </div>

          {/* Compact Thumbnail Variant Selectors */}
          <div className="pt-6 pb-6 border-b border-[#E6E6E1]">
            <div className="flex items-center justify-between gap-3 mb-3">
              <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#6B6B66]">
                {t.pdp.finish}
              </span>
              <span className="text-[11px] uppercase tracking-[0.08em] text-[#0A0A0A] flex items-center gap-1.5">
                <span>{activeVariant.name[locale]}</span>
                <span aria-hidden="true" className="text-[#8A8A84]">·</span>
                <span dir="ltr" className="font-mono text-[#6B6B66]">
                  {activeVariant.sku}
                </span>
              </span>
            </div>

            <div className="flex items-center gap-3">
              {product.variants.map((variant) => {
                const isSelected = variant.id === activeVariant.id;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => handleVariantSelect(variant.id)}
                    aria-label={variant.name[locale]}
                    aria-pressed={isSelected}
                    className={`group relative w-14 aspect-[3/4] border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] ${
                      isSelected
                        ? 'border-[#0A0A0A] ring-1 ring-[#0A0A0A]'
                        : 'border-[#DCDCD6] hover:border-[#6B6B66]'
                    }`}
                  >
                    <StudioImage
                      src={variant.image}
                      alt={variant.name[locale]}
                      containerClassName="w-full h-full"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Minimal Size Matrix */}
          <div className="pt-6 pb-6 border-b border-[#E6E6E1]">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#6B6B66]">
                {t.pdp.size}
              </span>
              <button
                type="button"
                onClick={() => setIsSizeGuideOpen(true)}
                className="text-[11px] uppercase tracking-[0.12em] text-[#0A0A0A] underline underline-offset-4 hover:text-[#6B6B66] transition-colors cursor-pointer"
              >
                {t.pdp.sizeGuide}
              </button>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {product.sizes.map((size) => {
                const isSelected = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    dir="ltr"
                    onClick={() => setSelectedSize(size)}
                    aria-pressed={isSelected}
                    className={`h-11 px-2 border font-mono text-xs uppercase tracking-[0.06em] whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] ${
                      isSelected
                        ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                        : 'bg-white text-[#0A0A0A] border-[#D8D8D2] hover:border-[#0A0A0A]'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>

            <p className="mt-2.5 text-xs text-[#6B6B66]">{product.sizeNote[locale]}</p>
          </div>

          {/* Primary Purchase Action */}
          <div className="pt-6 pb-7 border-b border-[#E6E6E1] flex flex-col gap-2.5">
            <button
              type="button"
              onClick={handleAdd}
              className="w-full h-12 bg-[#0A0A0A] text-white hover:bg-[#242422] active:translate-y-[1px] text-xs font-medium uppercase tracking-[0.14em] transition-all flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
            >
              {addedFeedback ? (
                <>
                  <Check className="w-3.5 h-3.5" strokeWidth={2} />
                  <span>{t.pdp.addedToBag}</span>
                </>
              ) : (
                <span className="inline-flex items-center gap-2">
                  <span>{t.pdp.addToBag}</span>
                  <span aria-hidden="true">—</span>
                  <span dir="ltr" className="font-mono tabular-nums">
                    {formattedPrice}
                  </span>
                </span>
              )}
            </button>

            {addedFeedback && (
              <button
                type="button"
                onClick={onOpenBag}
                className="w-full h-10 border border-[#0A0A0A] bg-white text-[#0A0A0A] hover:bg-[#F5F5F2] text-[11px] font-medium uppercase tracking-[0.14em] transition-colors cursor-pointer"
              >
                {t.pdp.viewBag}
              </button>
            )}

            <p className="mt-1 text-[11px] text-[#6B6B66] leading-relaxed">
              {t.pdp.codNote}
            </p>
          </div>

          {/* Editorial Description & Hairline Specifications */}
          <div className="pt-6 space-y-6">
            <p className="text-sm leading-[1.7] text-[#3F3F3B]">
              {product.description[locale]}
            </p>

            <dl className="border-t border-[#E6E6E1]">
              {product.specs.map((spec) => (
                <div
                  key={spec.label.en}
                  className="py-3 border-b border-[#E6E6E1] flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-6"
                >
                  <dt className="text-[11px] uppercase tracking-[0.12em] text-[#6B6B66] shrink-0">
                    {spec.label[locale]}
                  </dt>
                  <dd className="text-xs text-[#0A0A0A] sm:text-end">
                    {spec.value[locale]}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Fullscreen Studio Inspection Lightbox */}
      {isZoomOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0A0A0A]/92 flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={product.title[locale]}
          onClick={() => setIsZoomOpen(false)}
        >
          <div
            className="relative max-w-2xl w-full bg-[#F6F6F3] border border-[#2C2C2A] p-4 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#E2E2DC]">
              <span className="text-[11px] uppercase tracking-[0.12em] text-[#0A0A0A]">
                {product.title[locale]} · {activeVariant.name[locale]}
              </span>
              <button
                type="button"
                onClick={() => setIsZoomOpen(false)}
                aria-label={t.nav.close}
                className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.12em] text-[#0A0A0A] hover:text-[#6B6B66] cursor-pointer"
              >
                <span>{t.nav.close}</span>
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>
            <div className="aspect-[3/4] w-full max-h-[78vh] mx-auto">
              <StudioImage
                src={currentImage}
                alt={product.title[locale]}
                containerClassName="w-full h-full"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}

      {/* Minimalist Size Guide Modal */}
      {isSizeGuideOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0A0A0A]/75 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={t.pdp.sizeGuideTitle}
          onClick={() => setIsSizeGuideOpen(false)}
        >
          <div
            className="max-w-lg w-full bg-white border border-[#0A0A0A] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#E6E6E1]">
              <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em]">
                {t.pdp.sizeGuideTitle}
              </h2>
              <button
                type="button"
                onClick={() => setIsSizeGuideOpen(false)}
                aria-label={t.nav.close}
                className="p-1 text-[#0A0A0A] hover:text-[#6B6B66] cursor-pointer"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="mt-5 overflow-x-auto">
              <table className="w-full text-start border-collapse font-mono tabular-nums text-xs">
                <thead>
                  <tr className="border-b border-[#0A0A0A] text-[#6B6B66]">
                    <th className="py-2.5 pe-4 font-normal uppercase">{t.pdp.sizeCol}</th>
                    <th className="py-2.5 px-3 font-normal uppercase">{t.pdp.chestCol}</th>
                    <th className="py-2.5 px-3 font-normal uppercase">{t.pdp.shoulderCol}</th>
                    <th className="py-2.5 ps-3 font-normal uppercase">{t.pdp.lengthCol}</th>
                  </tr>
                </thead>
                <tbody dir="ltr" className="divide-y divide-[#E6E6E1] text-[#0A0A0A]">
                  <tr>
                    <td className="py-3 pe-4">01 / S</td>
                    <td className="py-3 px-3">120</td>
                    <td className="py-3 px-3">52</td>
                    <td className="py-3 ps-3">74</td>
                  </tr>
                  <tr>
                    <td className="py-3 pe-4">02 / M</td>
                    <td className="py-3 px-3">126</td>
                    <td className="py-3 px-3">54</td>
                    <td className="py-3 ps-3">76</td>
                  </tr>
                  <tr>
                    <td className="py-3 pe-4">03 / L</td>
                    <td className="py-3 px-3">132</td>
                    <td className="py-3 px-3">56</td>
                    <td className="py-3 ps-3">78</td>
                  </tr>
                  <tr>
                    <td className="py-3 pe-4">04 / XL</td>
                    <td className="py-3 px-3">138</td>
                    <td className="py-3 px-3">58</td>
                    <td className="py-3 ps-3">80</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="mt-5 text-xs text-[#6B6B66] leading-relaxed">
              {t.pdp.sizeGuideFootnote}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
