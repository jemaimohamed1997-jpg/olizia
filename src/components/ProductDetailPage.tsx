import { useEffect, useState } from 'react';
import { ArrowLeft, Mail } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { OliziaBottleCanvas } from './OliziaBottleCanvas';

export function ProductDetailPage() {
  const { t, locale, products, selectedProductId, navigate } = useStore();
  const product = products.find((p) => p.id === selectedProductId) ?? products[0];

  const [mediaMode, setMediaMode] = useState<'3d' | 'photo'>(
    product.id === 'olizia-1l' ? '3d' : 'photo'
  );

  useEffect(() => {
    setMediaMode(product.id === 'olizia-1l' ? '3d' : 'photo');
  }, [product.id]);

  return (
    <section className="bg-[#161509] text-[#E9E1CD] py-12 lg:py-20 px-5 sm:px-6 min-h-[82vh]">
      <div className="max-w-[1360px] mx-auto space-y-8">
        <button
          type="button"
          onClick={() => navigate('collection')}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#C9A64A] hover:text-[#DDBB67] cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" />
          {t.pdp.backToCollection}
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Interactive 3D / Original Photo showcase */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative bg-gradient-to-b from-[#16150b] via-[#111009] to-[#0e0d08] h-[460px] sm:h-[600px] overflow-hidden">
              {mediaMode === '3d' ? (
                <OliziaBottleCanvas
                  volumeText={product.volumeLabel}
                  heightClass="w-full h-full"
                  showControlsDock
                  defaultDockOpen
                  transparentBg
                  labels={t.dock}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#0e0d08]">
                  <img
                    src={product.image}
                    alt={product.name[locale]}
                    className="w-full h-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMediaMode('3d')}
                className={`px-4 py-2 text-xs uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                  mediaMode === '3d'
                    ? 'bg-[#C9A64A] text-[#161509] border-[#C9A64A] font-semibold'
                    : 'border-[#E9E1CD]/22 text-[#E9E1CD]/80 hover:border-[#C9A64A]'
                }`}
              >
                {t.pdp.interactive3d}
              </button>
              <button
                type="button"
                onClick={() => setMediaMode('photo')}
                className={`px-4 py-2 text-xs uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                  mediaMode === 'photo'
                    ? 'bg-[#C9A64A] text-[#161509] border-[#C9A64A] font-semibold'
                    : 'border-[#E9E1CD]/22 text-[#E9E1CD]/80 hover:border-[#C9A64A]'
                }`}
              >
                {t.pdp.photoView}
              </button>
            </div>
          </div>

          {/* Editorial presentation — no price, no quantity, email inquiry CTA */}
          <div className="lg:col-span-5 space-y-7 lg:sticky lg:top-24">
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.18em] text-[#C9A64A] tabular-nums">
                {product.sku} · {product.volumeLabel}
              </p>
              <h1 className="font-serif text-[clamp(2rem,3.4vw,2.8rem)] leading-tight text-[#F3EBDD]">
                {product.name[locale]}
              </h1>
              <p className="text-sm leading-[1.82] text-[#E9E1CD]/78 pt-2">
                {product.description[locale]}
              </p>
            </div>

            {/* Bottle size selector (switches 3D bottle label live!) */}
            <div className="space-y-2.5 pt-4 border-t border-[#E9E1CD]/12">
              <p className="text-xs uppercase tracking-[0.14em] text-[#E9E1CD]/60">
                {t.pdp.selectSize}
              </p>
              <div className="flex flex-wrap gap-2">
                {products.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => navigate('product', p.id)}
                    className={`min-h-[42px] px-4 py-2 text-xs tabular-nums border transition-colors cursor-pointer ${
                      p.id === product.id
                        ? 'border-[#C9A64A] bg-[#C9A64A] text-[#161509] font-semibold'
                        : 'border-[#E9E1CD]/20 text-[#E9E1CD]/75 hover:border-[#C9A64A]/60'
                    }`}
                  >
                    {p.volumeLabel}
                  </button>
                ))}
              </div>
            </div>

            {/* Direct email inquiry CTA (prices & quantities shared strictly by email) */}
            <div className="space-y-3 pt-2">
              <button
                type="button"
                onClick={() => navigate('home', undefined, 'contact-section')}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 py-3.5 bg-[#C9A64A] text-[#161509] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#DDBB67] transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                Demander les tarifs par email
              </button>
              <button
                type="button"
                onClick={() => navigate('distribution')}
                className="w-full min-h-[48px] py-3.5 border border-[#C9A64A]/50 text-[#E9E1CD] text-xs uppercase tracking-[0.14em] hover:border-[#DDBB67] hover:text-[#DDBB67] transition-colors cursor-pointer"
              >
                Distribution & Export International
              </button>
              <p className="text-[11.5px] text-[#E9E1CD]/55 leading-relaxed">
                Les tarifs, volumes disponibles et conditions d’expédition vous sont communiqués directement par email selon votre pays et votre besoin.
              </p>
            </div>

            {/* Specification Ledger */}
            <dl className="divide-y divide-[#E9E1CD]/12 border-t border-b border-[#E9E1CD]/12 text-xs">
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#E9E1CD]/55">{t.pdp.origin}</dt>
                <dd className="text-[#F3EBDD] text-end">{product.origin[locale]}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#E9E1CD]/55">{t.pdp.variety}</dt>
                <dd className="text-[#F3EBDD] text-end">
                  {product.oliveVariety || t.pdp.pendingSpec}
                </dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#E9E1CD]/55">{t.pdp.harvest}</dt>
                <dd className="text-[#F3EBDD] text-end">
                  {product.harvestSeason || t.pdp.pendingSpec}
                </dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#E9E1CD]/55">{t.pdp.extraction}</dt>
                <dd className="text-[#F3EBDD] text-end">{product.extractionMethod[locale]}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#E9E1CD]/55">{t.pdp.packaging}</dt>
                <dd className="text-[#F3EBDD] text-end">{product.packaging[locale]}</dd>
              </div>
              <div className="py-3 space-y-1">
                <dt className="text-[#E9E1CD]/55">{t.pdp.nutrition}</dt>
                <dd className="text-[#E9E1CD]/75 leading-relaxed">{product.nutritionNote[locale]}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
