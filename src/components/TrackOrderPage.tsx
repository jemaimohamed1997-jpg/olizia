import { FormEvent, useState } from 'react';
import { useStore } from '../context/StoreContext';
import { formatMoney } from '../data/defaultData';

export function TrackOrderPage() {
  const { t, orders } = useStore();
  const [query, setQuery] = useState('');
  const [searched, setSearched] = useState(false);

  const match = orders.find((o) => o.id.toLowerCase() === query.trim().toLowerCase());

  const handleLookup = (e: FormEvent) => {
    e.preventDefault();
    setSearched(true);
  };

  return (
    <section className="bg-[#161509] text-[#E9E1CD] py-16 lg:py-24 px-6 min-h-[75vh]">
      <div className="max-w-[780px] mx-auto space-y-10">
        <div className="space-y-3 text-center">
          <p className="text-xs uppercase tracking-[0.22em] text-[#C9A64A]">{t.track.kicker}</p>
          <h1 className="font-serif text-[clamp(2rem,4vw,3.1rem)] text-[#F3EBDD]">
            {t.track.headline}
          </h1>
          <p className="text-sm text-[#E9E1CD]/70">{t.track.subtitle}</p>
        </div>

        <form onSubmit={handleLookup} className="flex border border-[#C9A64A]/35">
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSearched(false);
            }}
            placeholder={t.track.placeholder}
            className="flex-1 bg-transparent px-4 py-3.5 text-sm text-[#F3EBDD] placeholder:text-[#E9E1CD]/40 focus:outline-none tabular-nums"
          />
          <button
            type="submit"
            className="px-6 py-3.5 bg-[#C9A64A] text-[#161509] text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#DDBB67] cursor-pointer"
          >
            {t.track.lookupBtn}
          </button>
        </form>

        {searched && !match && (
          <p className="text-center text-sm text-[#E9E1CD]/60">{t.track.notFound}</p>
        )}

        {match && (
          <div className="border border-[#C9A64A]/30 bg-[#1b1a0e] p-6 space-y-4">
            <div className="flex items-baseline justify-between border-b border-[#E9E1CD]/12 pb-3">
              <p className="font-serif text-2xl text-[#F3EBDD] tabular-nums">{match.id}</p>
              <span className="text-xs uppercase tracking-[0.12em] text-[#DDBB67]">
                {match.status.replace('_', ' ')}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-4 text-xs text-[#E9E1CD]/75">
              <div>
                <p className="text-[#E9E1CD]/45">Customer</p>
                <p>{match.customerName}</p>
              </div>
              <div>
                <p className="text-[#E9E1CD]/45">Destination</p>
                <p>
                  {match.city}, {match.country}
                </p>
              </div>
              <div>
                <p className="text-[#E9E1CD]/45">Total</p>
                <p className="tabular-nums text-[#DDBB67]">
                  {formatMoney(match.subtotal, match.currency)}
                </p>
              </div>
              <div>
                <p className="text-[#E9E1CD]/45">Shipping</p>
                <p>{match.shippingNote}</p>
              </div>
            </div>
          </div>
        )}

        {orders.length > 0 && (
          <div className="space-y-4 pt-6 border-t border-[#E9E1CD]/12">
            <h2 className="text-xs uppercase tracking-[0.16em] text-[#C9A64A]">
              {t.track.recentOrders}
            </h2>
            <div className="divide-y divide-[#E9E1CD]/12 border-b border-[#E9E1CD]/12">
              {orders.map((o) => (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => {
                    setQuery(o.id);
                    setSearched(true);
                  }}
                  className="w-full py-3.5 flex items-center justify-between text-sm hover:text-[#DDBB67] cursor-pointer"
                >
                  <span className="tabular-nums">{o.id}</span>
                  <span className="text-xs text-[#E9E1CD]/60">
                    {o.country} · {o.status.replace('_', ' ')}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
