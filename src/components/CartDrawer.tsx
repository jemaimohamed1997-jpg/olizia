import { FormEvent, useState } from 'react';
import { Check, Minus, Plus, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatMoney } from '../data/defaultData';
import { OrderRecord } from '../types/olizia';

export function CartDrawer() {
  const {
    t,
    locale,
    currency,
    cart,
    cartOpen,
    setCartOpen,
    products,
    updateCartQty,
    removeFromCart,
    cartSubtotalEur,
    navigate,
    placeOrder,
  } = useStore();

  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);
  const [form, setForm] = useState({
    customerName: '',
    email: '',
    phone: '',
    country: 'France',
    city: '',
    address: '',
  });

  if (!cartOpen) return null;

  const close = () => {
    setCartOpen(false);
    if (step === 'confirmed') setStep('bag');
  };

  const handleCheckout = (e: FormEvent) => {
    e.preventDefault();
    const items = cart
      .map((ci) => {
        const prod = products.find((p) => p.id === ci.productId);
        if (!prod) return null;
        return {
          productId: prod.id,
          name: prod.name[locale],
          volume: prod.volumeLabel,
          qty: ci.quantity,
          unitPrice: prod.priceEur,
        };
      })
      .filter(Boolean) as OrderRecord['items'];

    const order = placeOrder({
      ...form,
      currency,
      subtotal: cartSubtotalEur,
      shippingNote: 'International shipping quote pending destination verification',
      items,
      paymentMethod: 'Gateway configuration pending — Order request recorded',
    });
    setConfirmedOrder(order);
    setStep('confirmed');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-black/70" onClick={close} aria-hidden="true" />

      <div className="relative w-full max-w-md bg-[#161509] text-[#E9E1CD] border-s border-[#C9A64A]/25 flex flex-col h-full">
        {/* Drawer header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#E9E1CD]/12">
          <h2 className="font-serif text-2xl text-[#F3EBDD]">
            {step === 'bag'
              ? t.cart.title
              : step === 'checkout'
              ? t.cart.checkoutTitle
              : t.cart.orderConfirmedTitle}
          </h2>
          <button
            type="button"
            onClick={close}
            aria-label="Close bag"
            className="p-1.5 text-[#E9E1CD]/70 hover:text-[#DDBB67] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto olizia-scroll px-6 py-6">
          {step === 'bag' && (
            <>
              {cart.length === 0 ? (
                <div className="py-16 text-center space-y-5">
                  <p className="text-sm text-[#E9E1CD]/65">{t.cart.empty}</p>
                  <button
                    type="button"
                    onClick={() => {
                      close();
                      navigate('collection');
                    }}
                    className="px-6 py-3 bg-[#C9A64A] text-[#161509] text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#DDBB67] cursor-pointer"
                  >
                    {t.cart.browse}
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {cart.map((item) => {
                    const product = products.find((p) => p.id === item.productId);
                    if (!product) return null;
                    return (
                      <div
                        key={item.productId}
                        className="flex gap-4 pb-6 border-b border-[#E9E1CD]/12"
                      >
                        <div className="w-20 h-24 bg-[#100f08] shrink-0 overflow-hidden flex items-center justify-center">
                          <img
                            src={product.image}
                            alt={product.name[locale]}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-serif text-lg leading-snug text-[#F3EBDD]">
                            {product.name[locale]}
                          </p>
                          <p className="text-[11px] text-[#E9E1CD]/55 mt-0.5 tabular-nums">
                            {product.volumeLabel}
                          </p>
                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center border border-[#E9E1CD]/20">
                              <button
                                type="button"
                                onClick={() => updateCartQty(item.productId, item.quantity - 1)}
                                className="p-1.5 hover:text-[#DDBB67] cursor-pointer"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="px-3 text-xs tabular-nums">{item.quantity}</span>
                              <button
                                type="button"
                                onClick={() => updateCartQty(item.productId, item.quantity + 1)}
                                className="p-1.5 hover:text-[#DDBB67] cursor-pointer"
                                aria-label="Increase quantity"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <span className="text-sm text-[#DDBB67] tabular-nums">
                              {formatMoney(product.priceEur * item.quantity, currency)}
                            </span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.productId)}
                          className="self-start p-1 text-[#E9E1CD]/40 hover:text-red-400 cursor-pointer"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}

          {step === 'checkout' && (
            <form id="olizia-checkout-form" onSubmit={handleCheckout} className="space-y-4">
              <button
                type="button"
                onClick={() => setStep('bag')}
                className="text-xs text-[#C9A64A] hover:underline mb-2 cursor-pointer"
              >
                ← {t.cart.backToBag}
              </button>

              <div>
                <label className="block text-xs text-[#E9E1CD]/70 mb-1.5">{t.cart.fullName}</label>
                <input
                  required
                  value={form.customerName}
                  onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                  className="w-full bg-[#1f1e11] border border-[#E9E1CD]/20 px-3.5 py-2.5 text-sm text-[#F3EBDD] focus:border-[#C9A64A] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#E9E1CD]/70 mb-1.5">{t.cart.email}</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-[#1f1e11] border border-[#E9E1CD]/20 px-3.5 py-2.5 text-sm text-[#F3EBDD] focus:border-[#C9A64A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#E9E1CD]/70 mb-1.5">{t.cart.phone}</label>
                  <input
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full bg-[#1f1e11] border border-[#E9E1CD]/20 px-3.5 py-2.5 text-sm text-[#F3EBDD] focus:border-[#C9A64A] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#E9E1CD]/70 mb-1.5">{t.cart.country}</label>
                  <select
                    value={form.country}
                    onChange={(e) => setForm({ ...form, country: e.target.value })}
                    className="w-full bg-[#1f1e11] border border-[#E9E1CD]/20 px-3.5 py-2.5 text-sm text-[#F3EBDD] focus:border-[#C9A64A] focus:outline-none"
                  >
                    <option value="France">France (EU)</option>
                    <option value="Germany">Germany (EU)</option>
                    <option value="Italy">Italy (EU)</option>
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="United States">United States</option>
                    <option value="United Arab Emirates">UAE (GCC)</option>
                    <option value="Saudi Arabia">Saudi Arabia (GCC)</option>
                    <option value="Qatar">Qatar (GCC)</option>
                    <option value="Tunisia">Tunisia</option>
                    <option value="Other">Other International</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-[#E9E1CD]/70 mb-1.5">{t.cart.city}</label>
                  <input
                    required
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className="w-full bg-[#1f1e11] border border-[#E9E1CD]/20 px-3.5 py-2.5 text-sm text-[#F3EBDD] focus:border-[#C9A64A] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-[#E9E1CD]/70 mb-1.5">{t.cart.address}</label>
                <textarea
                  rows={2}
                  required
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className="w-full bg-[#1f1e11] border border-[#E9E1CD]/20 px-3.5 py-2.5 text-sm text-[#F3EBDD] focus:border-[#C9A64A] focus:outline-none"
                />
              </div>

              <div className="pt-4 border-t border-[#E9E1CD]/12 space-y-2">
                <p className="text-xs uppercase tracking-[0.12em] text-[#C9A64A]">
                  {t.cart.paymentTitle}
                </p>
                <p className="text-xs leading-relaxed text-[#E9E1CD]/60">
                  {t.cart.paymentNote}
                </p>
              </div>
            </form>
          )}

          {step === 'confirmed' && confirmedOrder && (
            <div className="py-10 space-y-6 text-center">
              <div className="w-12 h-12 mx-auto flex items-center justify-center border border-[#C9A64A] text-[#C9A64A]">
                <Check className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.16em] text-[#C9A64A]">
                  {t.cart.orderIdLabel}
                </p>
                <p className="font-serif text-3xl text-[#F3EBDD] tabular-nums">
                  {confirmedOrder.id}
                </p>
              </div>
              <p className="text-sm text-[#E9E1CD]/70 leading-relaxed max-w-xs mx-auto">
                {t.cart.orderConfirmedBody}
              </p>
              <button
                type="button"
                onClick={() => {
                  close();
                  navigate('track');
                }}
                className="px-6 py-3 bg-[#C9A64A] text-[#161509] text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#DDBB67] cursor-pointer"
              >
                {t.cart.trackOrder}
              </button>
            </div>
          )}
        </div>

        {/* Footer totals */}
        {step !== 'confirmed' && cart.length > 0 && (
          <div className="px-6 py-5 border-t border-[#E9E1CD]/12 bg-[#121109] space-y-4">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-[#E9E1CD]/65">{t.cart.subtotal}</span>
                <span className="text-[#F3EBDD] tabular-nums">
                  {formatMoney(cartSubtotalEur, currency)}
                </span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-[#E9E1CD]/55">{t.cart.shipping}</span>
                <span className="text-[#E9E1CD]/65">{t.cart.shippingPending}</span>
              </div>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full py-3.5 bg-[#C9A64A] text-[#161509] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#DDBB67] transition-colors cursor-pointer"
              >
                {t.cart.checkoutCta}
              </button>
            ) : (
              <button
                type="submit"
                form="olizia-checkout-form"
                className="w-full py-3.5 bg-[#C9A64A] text-[#161509] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#DDBB67] transition-colors cursor-pointer"
              >
                {t.cart.placeOrder}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
