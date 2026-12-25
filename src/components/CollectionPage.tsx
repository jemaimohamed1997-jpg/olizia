import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function CollectionPage() {
  const { t, locale, products, navigate } = useStore();
  const [filter, setFilter] = useState<'all' | 'bottles' | 'gift'>('all');

  const items = products.filter((p) => {
    if (filter === 'all') return true;
    if (filter === 'gift') return p.category === 'gift';
    return p.category !== 'gift';
  });

  return (
    <section className="bg-[#161509] text-[#E9E1CD] min-h-[75vh] py-16 lg:py-24 px-5 sm:px-6">
      <div className="max-w-[1360px] mx-auto space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#C9A64A]/20 pb-8">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs uppercase tracking-[0.22em] text-[#C9A64A]">
              La Bouteille OLIZIA
            </p>
            <h1 className="font-serif text-[clamp(2.1rem,4.2vw,3.6rem)] leading-tight text-[#F3EBDD]">
              {t.collection.headline}
            </h1>
            <p className="text-sm sm:text-base text-[#E9E1CD]/72 leading-relaxed">
              Découvrez nos différents formats présentés en verre foncé protecteur. Les tarifs et disponibilités sont communiqués exclusivement sur demande par email.
            </p>
          </div>

          <div className="flex overflow-x-auto max-w-full items-center border border-[#C9A64A]/25 p-1 self-start">
            {(
              [
                ['all', t.collection.allFilter],
                ['bottles', t.collection.signatureFilter],
                ['gift', t.collection.giftFilter],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => setFilter(k)}
                className={`px-4 py-2 text-xs tracking-[0.08em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === k
                    ? 'bg-[#C9A64A] text-[#161509] font-semibold'
                    : 'text-[#E9E1CD]/75 hover:text-[#E9E1CD]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {items.map((product) => (
            <article key={product.id} className="group flex flex-col gap-5">
              <button
                type="button"
                onClick={() => navigate('product', product.id)}
                className="aspect-[3/4] w-full bg-[#100f09] overflow-hidden cursor-pointer"
              >
                <img
                  src={product.image}
                  alt={product.name[locale]}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  referrerPolicy="no-referrer"
                />
              </button>
              <div className="flex-1 flex flex-col justify-between gap-4 border-t border-[#C9A64A]/22 pt-4">
                <div className="space-y-1.5">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#C9A64A] tabular-nums">
                    {product.volumeLabel} · {product.origin[locale]}
                  </p>
                  <h2 className="font-serif text-xl text-[#F3EBDD]">{product.name[locale]}</h2>
                  <p className="text-xs text-[#E9E1CD]/68 leading-relaxed">
                    {product.shortDesc[locale]}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => navigate('product', product.id)}
                    className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.12em] text-[#DDBB67] border-b border-[#C9A64A]/60 pb-0.5 hover:text-[#F3EBDD] cursor-pointer"
                  >
                    {t.collection.viewProduct}
                    <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('home', undefined, 'contact-section')}
                    className="text-[11px] uppercase tracking-[0.12em] text-[#E9E1CD]/75 hover:text-[#DDBB67] cursor-pointer"
                  >
                    Devis email
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
