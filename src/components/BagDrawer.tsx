import { useState, FormEvent } from 'react';
import { Minus, Phone, Plus, X, Check } from 'lucide-react';
import { CATALOG } from '../data/catalog';
import {
  formatDzd,
  FREE_DELIVERY_THRESHOLD_DZD,
  Locale,
  STANDARD_DELIVERY_FEE_DZD,
  TRANSLATIONS,
} from '../data/i18n';
import { STORE_CONTACT } from '../data/storeConfig';
import { StudioImage } from './StudioImage';

export interface BagItem {
  key: string;
  productId: string;
  variantId: string;
  sku: string;
  size: string;
  priceDzd: number;
  image: string;
  quantity: number;
}

interface OrderReceipt {
  orderCode: string;
  customerName: string;
  phone: string;
  address: string;
  postalCode: string;
  totalDzd: number;
}

interface BagDrawerProps {
  locale: Locale;
  isOpen: boolean;
  onClose: () => void;
  items: BagItem[];
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearBag: () => void;
}

export function BagDrawer({
  locale,
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
}: BagDrawerProps) {
  const [step, setStep] = useState<'bag' | 'cod-form' | 'confirmed'>('bag');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [wilayaAddress, setWilayaAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [formError, setFormError] = useState('');
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  if (!isOpen) return null;

  const t = TRANSLATIONS[locale];
  const subtotal = items.reduce(
    (acc, item) => acc + item.priceDzd * item.quantity,
    0
  );
  const isFreeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD_DZD || subtotal === 0;
  const deliveryFee = isFreeDelivery ? 0 : STANDARD_DELIVERY_FEE_DZD;
  const totalDue = subtotal + deliveryFee;
  const totalCount = items.reduce((acc, item) => acc + item.quantity, 0);

  const handleClose = () => {
    if (step === 'confirmed') {
      setStep('bag');
      setReceipt(null);
    }
    setFormError('');
    onClose();
  };

  const handleConfirmCod = (e: FormEvent) => {
    e.preventDefault();
    if (
      !fullName.trim() ||
      !phone.trim() ||
      !wilayaAddress.trim() ||
      !postalCode.trim()
    ) {
      setFormError(t.bag.validationError);
      return;
    }

    const orderCode = `IT-${Math.floor(100000 + Math.random() * 900000)}`;
    setReceipt({
      orderCode,
      customerName: fullName.trim(),
      phone: phone.trim(),
      address: wilayaAddress.trim(),
      postalCode: postalCode.trim(),
      totalDzd: totalDue,
    });
    setFormError('');
    onClearBag();
    setStep('confirmed');
  };

  return (
    <div
      dir={locale === 'ar' ? 'rtl' : 'ltr'}
      className="fixed inset-0 z-50 flex justify-end bg-[#0A0A0A]/75"
      role="dialog"
      aria-modal="true"
      aria-label={t.bag.title}
      onClick={handleClose}
    >
      <aside
        className="w-full max-w-md bg-white h-full border-s border-[#0A0A0A] flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between px-6 h-16 border-b border-[#E6E6E1] shrink-0">
          <span className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[#0A0A0A]">
            {t.bag.title} (
            <span dir="ltr" className="font-mono tabular-nums">
              {totalCount}
            </span>
            )
          </span>
          <button
            type="button"
            onClick={handleClose}
            aria-label={t.nav.close}
            className="p-2 text-[#0A0A0A] hover:text-[#6B6B66] cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {step === 'confirmed' && receipt ? (
            <div className="border border-[#E6E6E1] bg-[#FAF9F7] p-6">
              <div className="inline-flex items-center justify-center w-8 h-8 bg-[#0A0A0A] text-white mb-4">
                <Check className="w-4 h-4" strokeWidth={2} />
              </div>
              <p className="text-[11px] uppercase tracking-[0.12em] text-[#6B6B66]">
                {t.bag.orderConfirmed} ·{' '}
                <span dir="ltr" className="font-mono text-[#0A0A0A]">
                  {receipt.orderCode}
                </span>
              </p>
              <h3 className="mt-2 font-display text-lg font-bold uppercase tracking-[0.02em] text-[#0A0A0A]">
                {t.bag.dispatchTitle}
              </h3>
              <p className="mt-2 text-xs text-[#5A5A55] leading-relaxed">
                {t.bag.dispatchBody}
              </p>

              <dl className="mt-6 pt-4 border-t border-[#E2E2DC] space-y-2.5 text-xs">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#6B6B66]">{t.bag.fullName}</dt>
                  <dd className="text-[#0A0A0A] font-medium text-end">{receipt.customerName}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#6B6B66]">{t.bag.phone}</dt>
                  <dd dir="ltr" className="font-mono text-[#0A0A0A]">{receipt.phone}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#6B6B66]">{t.bag.wilayaAddress}</dt>
                  <dd className="text-[#0A0A0A] text-end">
                    {receipt.address}, {receipt.postalCode}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#6B6B66]">{t.bag.paymentMethodLabel}</dt>
                  <dd className="text-[#0A0A0A]">{t.bag.paymentMethodValue}</dd>
                </div>
                <div className="flex justify-between gap-4 pt-2 border-t border-[#E2E2DC]">
                  <dt className="font-medium uppercase text-[#0A0A0A]">{t.bag.total}</dt>
                  <dd dir="ltr" className="font-mono tabular-nums font-medium text-[#0A0A0A]">
                    {formatDzd(receipt.totalDzd, locale)}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={handleClose}
                className="mt-6 w-full h-11 bg-[#0A0A0A] text-white text-[11px] font-medium uppercase tracking-[0.14em] cursor-pointer"
              >
                {t.bag.returnToStore}
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#6B6B66]">
                {t.bag.emptyTitle}
              </p>
              <p className="mt-2 text-xs text-[#8A8A84]">{t.bag.emptyBody}</p>
            </div>
          ) : step === 'cod-form' ? (
            <form id="cod-checkout-form" onSubmit={handleConfirmCod} className="space-y-4">
              <div className="pb-3 border-b border-[#E6E6E1]">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B6B66]">
                  {t.bag.codBadge}
                </p>
                <h3 className="mt-1 font-display text-base font-bold uppercase tracking-[0.04em] text-[#0A0A0A]">
                  {t.bag.codTitle}
                </h3>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.12em] text-[#6B6B66] mb-1.5">
                  {t.bag.fullName}
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full h-10 px-3 border border-[#D8D8D2] focus:border-[#0A0A0A] focus:outline-none text-sm text-[#0A0A0A]"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.12em] text-[#6B6B66] mb-1.5">
                  {t.bag.phone}
                </label>
                <input
                  type="tel"
                  dir="ltr"
                  placeholder="+213 550 00 00 00"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full h-10 px-3 border border-[#D8D8D2] focus:border-[#0A0A0A] focus:outline-none text-sm font-mono text-[#0A0A0A]"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.12em] text-[#6B6B66] mb-1.5">
                  {t.bag.wilayaAddress}
                </label>
                <input
                  type="text"
                  value={wilayaAddress}
                  onChange={(e) => setWilayaAddress(e.target.value)}
                  className="w-full h-10 px-3 border border-[#D8D8D2] focus:border-[#0A0A0A] focus:outline-none text-sm text-[#0A0A0A]"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.12em] text-[#6B6B66] mb-1.5">
                  {t.bag.postalCode}
                </label>
                <input
                  type="text"
                  dir="ltr"
                  placeholder="16000"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  className="w-full h-10 px-3 border border-[#D8D8D2] focus:border-[#0A0A0A] focus:outline-none text-sm font-mono text-[#0A0A0A]"
                  required
                />
              </div>

              {formError && (
                <p className="text-xs text-[#8B2E1E]" role="alert">
                  {formError}
                </p>
              )}

              <button
                type="button"
                onClick={() => {
                  setFormError('');
                  setStep('bag');
                }}
                className="text-[11px] uppercase tracking-[0.12em] text-[#6B6B66] hover:text-[#0A0A0A] underline underline-offset-4 cursor-pointer"
              >
                {t.bag.backToBag}
              </button>
            </form>
          ) : (
            <ul className="divide-y divide-[#E6E6E1]">
              {items.map((item) => {
                const product = CATALOG.find((p) => p.id === item.productId);
                const variant = product?.variants.find(
                  (v) => v.id === item.variantId
                );
                const displayTitle = product
                  ? product.title[locale]
                  : item.productId;
                const displayVariant = variant
                  ? variant.name[locale]
                  : item.variantId;

                return (
                  <li key={item.key} className="py-5 flex gap-4">
                    <div className="w-20 aspect-[3/4] bg-[#F6F6F3] border border-[#EAEAE5] shrink-0">
                      <StudioImage
                        src={item.image}
                        alt={displayTitle}
                        containerClassName="w-full h-full"
                      />
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-display text-xs font-bold uppercase tracking-[0.04em] text-[#0A0A0A]">
                            {displayTitle}
                          </h3>
                          <span
                            dir="ltr"
                            className="font-mono tabular-nums text-xs font-medium text-[#0A0A0A] shrink-0"
                          >
                            {formatDzd(item.priceDzd * item.quantity, locale)}
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] text-[#6B6B66]">
                          {displayVariant} ·{' '}
                          <span dir="ltr" className="font-mono">
                            {item.size}
                          </span>
                        </p>
                        <p
                          dir="ltr"
                          className="font-mono text-[10px] text-[#8A8A84] mt-0.5 inline-block"
                        >
                          {item.sku}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between">
                        <div
                          dir="ltr"
                          className="inline-flex items-center border border-[#D8D8D2]"
                        >
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.key, -1)}
                            aria-label={`Decrease quantity for ${displayTitle}`}
                            className="w-8 h-8 flex items-center justify-center text-[#0A0A0A] hover:bg-[#F5F5F2] cursor-pointer"
                          >
                            <Minus className="w-3 h-3" strokeWidth={1.5} />
                          </button>
                          <span className="w-8 text-center font-mono tabular-nums text-xs">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.key, 1)}
                            aria-label={`Increase quantity for ${displayTitle}`}
                            className="w-8 h-8 flex items-center justify-center text-[#0A0A0A] hover:bg-[#F5F5F2] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" strokeWidth={1.5} />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          className="text-[10px] uppercase tracking-[0.12em] text-[#6B6B66] hover:text-[#0A0A0A] underline underline-offset-4 cursor-pointer"
                        >
                          {t.bag.remove}
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && step !== 'confirmed' && (
          <div className="px-6 py-5 border-t border-[#E6E6E1] bg-[#FAF9F7] shrink-0">
            <div className="space-y-1.5 mb-3 text-xs">
              <div className="flex items-baseline justify-between text-[#6B6B66]">
                <span className="text-[11px] uppercase tracking-[0.12em]">
                  {t.bag.subtotal}
                </span>
                <span dir="ltr" className="font-mono tabular-nums text-[#0A0A0A]">
                  {formatDzd(subtotal, locale)}
                </span>
              </div>
              <div className="flex items-baseline justify-between text-[#6B6B66]">
                <span className="text-[11px] uppercase tracking-[0.12em]">
                  {t.bag.delivery}
                </span>
                <span dir="ltr" className="font-mono tabular-nums text-[#0A0A0A]">
                  {isFreeDelivery ? t.bag.free : formatDzd(deliveryFee, locale)}
                </span>
              </div>
              <div className="flex items-baseline justify-between pt-2 border-t border-[#E2E2DC]">
                <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#0A0A0A]">
                  {t.bag.total}
                </span>
                <span
                  dir="ltr"
                  className="font-mono tabular-nums text-base font-medium text-[#0A0A0A]"
                >
                  {formatDzd(totalDue, locale)}
                </span>
              </div>
            </div>

            <p className="text-[11px] text-[#6B6B66] mb-4">
              {t.bag.freeThresholdHint}
            </p>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('cod-form')}
                className="w-full h-12 bg-[#0A0A0A] text-white hover:bg-[#242422] text-xs font-medium uppercase tracking-[0.14em] transition-colors cursor-pointer"
              >
                {t.bag.proceedToCod}
              </button>
            ) : (
              <button
                type="submit"
                form="cod-checkout-form"
                className="w-full h-12 bg-[#0A0A0A] text-white hover:bg-[#242422] text-xs font-medium uppercase tracking-[0.14em] transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <span>{t.bag.confirmCodOrder}</span>
                <span aria-hidden="true">—</span>
                <span dir="ltr" className="font-mono tabular-nums">
                  {formatDzd(totalDue, locale)}
                </span>
              </button>
            )}

            {/* Dedicated Order Support Strip */}
            <div className="mt-4 pt-3.5 border-t border-[#E2E2DC] flex flex-col gap-1.5 text-[11px] text-[#6B6B66]">
              <p>{t.contact.codSupportPrompt}</p>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <a
                  href={STORE_CONTACT.phoneHref}
                  className="inline-flex items-center gap-1.5 text-[#0A0A0A] hover:text-[#6B6B66] transition-colors"
                >
                  <Phone className="w-3 h-3 shrink-0" strokeWidth={1.5} />
                  <span className="uppercase tracking-[0.1em]">
                    {t.contact.orderSupport}:
                  </span>
                  <span dir="ltr" className="font-mono tabular-nums font-medium">
                    {STORE_CONTACT.phoneDisplay}
                  </span>
                </a>
                <a
                  href={STORE_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="uppercase tracking-[0.12em] text-[#0A0A0A] underline underline-offset-4 hover:text-[#6B6B66]"
                >
                  {t.contact.whatsapp}
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Order Support Strip when bag is empty or confirmed */}
        {(items.length === 0 || step === 'confirmed') && (
          <div className="px-6 py-4 border-t border-[#E6E6E1] bg-[#FAF9F7] shrink-0 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#6B6B66]">
            <a
              href={STORE_CONTACT.phoneHref}
              className="inline-flex items-center gap-1.5 text-[#0A0A0A] hover:text-[#6B6B66]"
            >
              <Phone className="w-3 h-3 shrink-0" strokeWidth={1.5} />
              <span className="uppercase tracking-[0.1em]">
                {t.contact.orderSupport}:
              </span>
              <span dir="ltr" className="font-mono tabular-nums font-medium">
                {STORE_CONTACT.phoneDisplay}
              </span>
            </a>
            <span className="text-[10px]">{STORE_CONTACT.hours[locale]}</span>
          </div>
        )}
      </aside>
    </div>
  );
}
