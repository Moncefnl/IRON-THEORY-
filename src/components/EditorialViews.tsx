import { MAGAZINE_ISSUES } from '../data/catalog';
import { Locale, TRANSLATIONS } from '../data/i18n';
import { StudioImage } from './StudioImage';

interface EditorialViewProps {
  locale: Locale;
  onExploreShell: () => void;
}

export function VisionView({ locale, onExploreShell }: EditorialViewProps) {
  const t = TRANSLATIONS[locale];

  return (
    <section className="px-5 sm:px-10 lg:px-14 py-10 sm:py-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
        <div className="lg:col-span-6 bg-[#F6F6F3] border border-[#EAEAE5] p-6 sm:p-10 flex items-center">
          <div className="w-full aspect-[3/4]">
            <StudioImage
              src="/src/assets/images/product_jacket_detail_1797529486563.jpg"
              alt={t.vision.heading}
              containerClassName="w-full h-full"
            />
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col justify-between py-2">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6B6B66]">
              {t.vision.kicker}
            </p>
            <h1 className="mt-4 font-display text-3xl sm:text-4xl font-bold uppercase tracking-[-0.02em] leading-[1.12] text-[#0A0A0A] text-balance">
              {t.vision.heading}
            </h1>
            <p className="mt-6 text-sm sm:text-[15px] leading-[1.75] text-[#3F3F3B]">
              {t.vision.p1}
            </p>
            <p className="mt-4 text-sm sm:text-[15px] leading-[1.75] text-[#3F3F3B]">
              {t.vision.p2}
            </p>
          </div>

          <div className="mt-10 pt-8 border-t border-[#E6E6E1]">
            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
              {t.vision.pillars.map((pillar) => (
                <div key={pillar.label}>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6B6B66]">
                    {pillar.label}
                  </dt>
                  <dd className="mt-1.5 text-xs text-[#0A0A0A] leading-relaxed">
                    {pillar.value}
                  </dd>
                </div>
              ))}
            </dl>

            <button
              type="button"
              onClick={onExploreShell}
              className="h-11 px-7 bg-[#0A0A0A] text-white hover:bg-[#242422] text-[11px] font-medium uppercase tracking-[0.14em] transition-colors cursor-pointer"
            >
              {t.vision.cta}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function MagazineView({ locale, onExploreShell }: EditorialViewProps) {
  const t = TRANSLATIONS[locale];

  return (
    <section className="px-5 sm:px-10 lg:px-14 py-10 sm:py-14">
      <div className="pb-8 border-b border-[#E6E6E1]">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6B6B66]">
          {t.magazine.kicker}
        </p>
        <h1 className="mt-3 font-display text-3xl sm:text-4xl font-bold uppercase tracking-[-0.02em] text-[#0A0A0A]">
          {t.magazine.heading}
        </h1>
      </div>

      <div className="divide-y divide-[#E6E6E1]">
        {MAGAZINE_ISSUES.map((entry) => (
          <article
            key={entry.issue}
            className="py-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
          >
            <div className="md:col-span-4 bg-[#F6F6F3] border border-[#EAEAE5] p-4">
              <div className="aspect-[3/4]">
                <StudioImage
                  src={entry.image}
                  alt={entry.title[locale]}
                  containerClassName="w-full h-full"
                />
              </div>
            </div>

            <div className="md:col-span-8 flex flex-col justify-between">
              <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.12em] text-[#6B6B66]">
                <span dir="ltr" className="font-mono">
                  {entry.issue}
                </span>
                <span aria-hidden="true">/</span>
                <span>{entry.date[locale]}</span>
              </div>

              <h2 className="mt-3 font-display text-xl sm:text-2xl font-bold uppercase tracking-[-0.01em] text-[#0A0A0A] text-balance">
                {entry.title[locale]}
              </h2>

              <p className="mt-4 text-sm font-medium text-[#0A0A0A] leading-relaxed max-w-2xl">
                {entry.summary[locale]}
              </p>

              <p className="mt-3 text-sm text-[#5A5A55] leading-[1.75] max-w-2xl">
                {entry.excerpt[locale]}
              </p>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={onExploreShell}
                  className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#0A0A0A] border-b border-[#0A0A0A] pb-0.5 hover:text-[#6B6B66] hover:border-[#6B6B66] transition-colors cursor-pointer"
                >
                  {t.magazine.cta}
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
