import { FormEvent, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatMoney } from '../data/defaultData';
import { B2BInquiry, OrderRecord } from '../types/olizia';

type AdminTab = 'products' | 'orders' | 'inquiries' | 'shipping' | 'reviews' | 'content';

export function AdminPage() {
  const {
    t,
    locale,
    currency,
    products,
    updateProduct,
    orders,
    updateOrderStatus,
    inquiries,
    updateInquiryStatus,
    shippingZones,
    updateShippingZone,
    paymentGateways,
    updatePaymentGateway,
    reviews,
    addReview,
    toggleReviewPublished,
    deleteReview,
    content,
    updateContent,
    newsletterEmails,
  } = useStore();

  const [tab, setTab] = useState<AdminTab>('products');
  const [newReview, setNewReview] = useState({
    author: '',
    role: '',
    location: '',
    commentEn: '',
    rating: 5,
  });

  const handleAddReview = (e: FormEvent) => {
    e.preventDefault();
    if (!newReview.author.trim() || !newReview.commentEn.trim()) return;
    addReview({
      author: newReview.author,
      role: newReview.role || 'Verified Customer',
      location: newReview.location,
      rating: newReview.rating,
      comment: {
        en: newReview.commentEn,
        fr: newReview.commentEn,
        ar: newReview.commentEn,
      },
      verified: true,
      published: true,
    });
    setNewReview({ author: '', role: '', location: '', commentEn: '', rating: 5 });
  };

  return (
    <section className="bg-[#161509] text-[#E9E1CD] py-14 lg:py-20 px-6 min-h-[82vh]">
      <div className="max-w-[1360px] mx-auto space-y-8">
        <div className="space-y-2 border-b border-[#C9A64A]/20 pb-6">
          <h1 className="font-serif text-[clamp(2rem,3.6vw,3rem)] text-[#F3EBDD]">
            {t.admin.title}
          </h1>
          <p className="text-sm text-[#E9E1CD]/70">{t.admin.subtitle}</p>
          <p className="text-xs text-[#C9A64A]/85 pt-1">{t.admin.localNotice}</p>
        </div>

        {/* Navigation tabs */}
        <div className="flex flex-wrap gap-1 border border-[#C9A64A]/25 p-1 w-fit">
          {(
            [
              ['products', t.admin.tabs.products],
              ['orders', `${t.admin.tabs.orders} (${orders.length})`],
              ['inquiries', `${t.admin.tabs.inquiries} (${inquiries.length})`],
              ['shipping', t.admin.tabs.shipping],
              ['reviews', `${t.admin.tabs.reviews} (${reviews.length})`],
              ['content', t.admin.tabs.content],
            ] as [AdminTab, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`px-4 py-2 text-xs tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                tab === id
                  ? 'bg-[#C9A64A] text-[#161509] font-semibold'
                  : 'text-[#E9E1CD]/75 hover:text-[#E9E1CD]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* PRODUCTS */}
        {tab === 'products' && (
          <div className="space-y-4">
            {products.map((p) => (
              <div
                key={p.id}
                className="border border-[#E9E1CD]/15 bg-[#1b1a0e] p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-end"
              >
                <div className="lg:col-span-3 space-y-1">
                  <p className="text-[11px] text-[#C9A64A] tabular-nums">{p.sku}</p>
                  <p className="font-serif text-xl text-[#F3EBDD]">{p.name[locale]}</p>
                  <p className="text-xs text-[#E9E1CD]/55 tabular-nums">{p.volumeLabel}</p>
                </div>

                <div className="lg:col-span-2">
                  <label className="block text-[11px] text-[#E9E1CD]/55 mb-1">Price (EUR)</label>
                  <input
                    type="number"
                    min={0}
                    step={0.5}
                    value={p.priceEur}
                    onChange={(e) =>
                      updateProduct(p.id, { priceEur: Math.max(0, Number(e.target.value) || 0) })
                    }
                    className="w-full bg-[#14130b] border border-[#E9E1CD]/20 px-3 py-2 text-sm tabular-nums focus:border-[#C9A64A] focus:outline-none"
                  />
                </div>

                <div className="lg:col-span-2">
                  <label className="block text-[11px] text-[#E9E1CD]/55 mb-1">Stock</label>
                  <input
                    type="number"
                    min={0}
                    value={p.stock}
                    onChange={(e) =>
                      updateProduct(p.id, { stock: Math.max(0, Number(e.target.value) || 0) })
                    }
                    className="w-full bg-[#14130b] border border-[#E9E1CD]/20 px-3 py-2 text-sm tabular-nums focus:border-[#C9A64A] focus:outline-none"
                  />
                </div>

                <div className="lg:col-span-2">
                  <label className="block text-[11px] text-[#E9E1CD]/55 mb-1">Olive Variety</label>
                  <input
                    placeholder="e.g. Chemlali"
                    value={p.oliveVariety}
                    onChange={(e) => updateProduct(p.id, { oliveVariety: e.target.value })}
                    className="w-full bg-[#14130b] border border-[#E9E1CD]/20 px-3 py-2 text-sm focus:border-[#C9A64A] focus:outline-none"
                  />
                </div>

                <div className="lg:col-span-2">
                  <label className="block text-[11px] text-[#E9E1CD]/55 mb-1">Harvest</label>
                  <input
                    placeholder="e.g. 2026"
                    value={p.harvestSeason}
                    onChange={(e) => updateProduct(p.id, { harvestSeason: e.target.value })}
                    className="w-full bg-[#14130b] border border-[#E9E1CD]/20 px-3 py-2 text-sm focus:border-[#C9A64A] focus:outline-none"
                  />
                </div>

                <div className="lg:col-span-1 flex justify-end">
                  <button
                    type="button"
                    onClick={() => updateProduct(p.id, { available: !p.available })}
                    className={`px-3 py-2 text-[11px] border cursor-pointer ${
                      p.available
                        ? 'border-[#C9A64A] text-[#DDBB67]'
                        : 'border-[#E9E1CD]/20 text-[#E9E1CD]/45'
                    }`}
                  >
                    {p.available ? 'Active' : 'Hidden'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ORDERS */}
        {tab === 'orders' && (
          <div className="space-y-4">
            {orders.length === 0 ? (
              <p className="text-sm text-[#E9E1CD]/55 py-10">
                No customer orders recorded yet. Place a test request via the shopping bag checkout.
              </p>
            ) : (
              orders.map((o) => (
                <div
                  key={o.id}
                  className="border border-[#E9E1CD]/15 bg-[#1b1a0e] p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <p className="font-serif text-xl text-[#F3EBDD] tabular-nums">{o.id}</p>
                    <p className="text-xs text-[#E9E1CD]/75">
                      {o.customerName} · {o.email} · {o.city}, {o.country}
                    </p>
                    <p className="text-xs text-[#DDBB67] tabular-nums">
                      {formatMoney(o.subtotal, currency)} · {o.items.length} item(s)
                    </p>
                  </div>

                  <select
                    value={o.status}
                    onChange={(e) =>
                      updateOrderStatus(o.id, e.target.value as OrderRecord['status'])
                    }
                    className="bg-[#14130b] border border-[#C9A64A]/40 px-3 py-2 text-xs text-[#F3EBDD]"
                  >
                    <option value="pending_confirmation">Pending Confirmation</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="preparing">Preparing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                  </select>
                </div>
              ))
            )}
          </div>
        )}

        {/* B2B INQUIRIES */}
        {tab === 'inquiries' && (
          <div className="space-y-4">
            {inquiries.length === 0 ? (
              <p className="text-sm text-[#E9E1CD]/55 py-10">
                No B2B partner inquiries yet. Submit a partner inquiry from the Distribute page.
              </p>
            ) : (
              inquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="border border-[#E9E1CD]/15 bg-[#1b1a0e] p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-serif text-xl text-[#F3EBDD]">
                        {inq.companyName} — {inq.country}
                      </p>
                      <p className="text-xs text-[#E9E1CD]/65">
                        {inq.contactPerson} · {inq.email} · {inq.phone} · {inq.businessType}
                      </p>
                    </div>
                    <select
                      value={inq.status}
                      onChange={(e) =>
                        updateInquiryStatus(inq.id, e.target.value as B2BInquiry['status'])
                      }
                      className="bg-[#14130b] border border-[#C9A64A]/40 px-3 py-1.5 text-xs text-[#F3EBDD]"
                    >
                      <option value="new">New</option>
                      <option value="reviewed">Reviewed</option>
                      <option value="proposal_sent">Proposal Sent</option>
                    </select>
                  </div>
                  <p className="text-xs text-[#C9A64A]">Qty: {inq.estimatedQuantity || '—'}</p>
                  <p className="text-sm text-[#E9E1CD]/75 leading-relaxed">{inq.message}</p>
                </div>
              ))
            )}
          </div>
        )}

        {/* SHIPPING & PAYMENTS */}
        {tab === 'shipping' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="space-y-4">
              <h2 className="font-serif text-2xl text-[#F3EBDD]">International Shipping Zones</h2>
              {shippingZones.map((z) => (
                <div
                  key={z.id}
                  className="border border-[#E9E1CD]/15 bg-[#1b1a0e] p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-[#F3EBDD]">{z.region}</span>
                    <button
                      type="button"
                      onClick={() => updateShippingZone(z.id, { configured: !z.configured })}
                      className={`px-3 py-1 text-[11px] border cursor-pointer ${
                        z.configured
                          ? 'border-[#C9A64A] text-[#DDBB67]'
                          : 'border-[#E9E1CD]/20 text-[#E9E1CD]/55'
                      }`}
                    >
                      {z.configured ? 'Configured' : 'Pending'}
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      placeholder="Transit time"
                      value={z.estimatedDays}
                      onChange={(e) =>
                        updateShippingZone(z.id, { estimatedDays: e.target.value })
                      }
                      className="bg-[#14130b] border border-[#E9E1CD]/20 px-3 py-2 text-xs"
                    />
                    <input
                      type="number"
                      placeholder="Flat EUR rate"
                      value={z.flatRateEur ?? ''}
                      onChange={(e) =>
                        updateShippingZone(z.id, {
                          flatRateEur: e.target.value === '' ? null : Number(e.target.value),
                        })
                      }
                      className="bg-[#14130b] border border-[#E9E1CD]/20 px-3 py-2 text-xs tabular-nums"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <h2 className="font-serif text-2xl text-[#F3EBDD]">Payment Gateways</h2>
              {paymentGateways.map((g) => (
                <div
                  key={g.id}
                  className="border border-[#E9E1CD]/15 bg-[#1b1a0e] p-4 flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-sm text-[#F3EBDD]">{g.label}</p>
                    <p className="text-xs text-[#E9E1CD]/55">{g.note}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => updatePaymentGateway(g.id, { configured: !g.configured })}
                    className={`px-3 py-1.5 text-[11px] border shrink-0 cursor-pointer ${
                      g.configured
                        ? 'border-[#C9A64A] text-[#DDBB67]'
                        : 'border-[#E9E1CD]/20 text-[#E9E1CD]/55'
                    }`}
                  >
                    {g.configured ? 'Ready' : 'Not Connected'}
                  </button>
                </div>
              ))}

              <div className="pt-6 border-t border-[#E9E1CD]/15 space-y-2">
                <p className="text-xs uppercase tracking-[0.12em] text-[#C9A64A]">
                  Newsletter Subscribers ({newsletterEmails.length})
                </p>
                <p className="text-xs text-[#E9E1CD]/60">
                  {newsletterEmails.length === 0
                    ? 'No subscribers recorded yet.'
                    : newsletterEmails.join(', ')}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* REVIEWS */}
        {tab === 'reviews' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <form
              onSubmit={handleAddReview}
              className="lg:col-span-5 border border-[#C9A64A]/25 bg-[#1b1a0e] p-6 space-y-4 h-fit"
            >
              <h2 className="font-serif text-2xl text-[#F3EBDD]">Add Verified Review</h2>
              <input
                required
                placeholder="Customer Full Name"
                value={newReview.author}
                onChange={(e) => setNewReview({ ...newReview, author: e.target.value })}
                className="w-full bg-[#14130b] border border-[#E9E1CD]/20 px-3 py-2.5 text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  placeholder="Role (e.g. Chef, Buyer)"
                  value={newReview.role}
                  onChange={(e) => setNewReview({ ...newReview, role: e.target.value })}
                  className="bg-[#14130b] border border-[#E9E1CD]/20 px-3 py-2.5 text-sm"
                />
                <input
                  placeholder="City / Country"
                  value={newReview.location}
                  onChange={(e) => setNewReview({ ...newReview, location: e.target.value })}
                  className="bg-[#14130b] border border-[#E9E1CD]/20 px-3 py-2.5 text-sm"
                />
              </div>
              <textarea
                required
                rows={3}
                placeholder="Verified review quote"
                value={newReview.commentEn}
                onChange={(e) => setNewReview({ ...newReview, commentEn: e.target.value })}
                className="w-full bg-[#14130b] border border-[#E9E1CD]/20 px-3 py-2.5 text-sm"
              />
              <button
                type="submit"
                className="w-full py-3 bg-[#C9A64A] text-[#161509] text-xs font-semibold uppercase tracking-[0.12em] cursor-pointer"
              >
                Publish Verified Review
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {reviews.length === 0 ? (
                <p className="text-sm text-[#E9E1CD]/55">No verified reviews added yet.</p>
              ) : (
                reviews.map((r) => (
                  <div
                    key={r.id}
                    className="border border-[#E9E1CD]/15 bg-[#1b1a0e] p-4 flex items-start justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-[#F3EBDD]">
                        {r.author} · {r.location}
                      </p>
                      <p className="text-xs text-[#E9E1CD]/70">{r.comment.en}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => toggleReviewPublished(r.id)}
                        className="px-2.5 py-1 text-[11px] border border-[#C9A64A]/40 text-[#DDBB67] cursor-pointer"
                      >
                        {r.published ? 'Published' : 'Hidden'}
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteReview(r.id)}
                        className="p-1 text-[#E9E1CD]/45 hover:text-red-400 cursor-pointer"
                        aria-label="Delete review"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* BRAND CONTENT */}
        {tab === 'content' && (
          <div className="max-w-2xl border border-[#E9E1CD]/15 bg-[#1b1a0e] p-6 space-y-5">
            <h2 className="font-serif text-2xl text-[#F3EBDD]">Editable Provenance & Contact</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-[#E9E1CD]/60 mb-1">Production Region</label>
                <input
                  placeholder="Enter verified Tunisian region"
                  value={content.productionRegion}
                  onChange={(e) => updateContent({ productionRegion: e.target.value })}
                  className="w-full bg-[#14130b] border border-[#E9E1CD]/20 px-3 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-[#E9E1CD]/60 mb-1">Olive Varieties</label>
                <input
                  placeholder="e.g. Chemlali / Chetoui"
                  value={content.oliveVarieties}
                  onChange={(e) => updateContent({ oliveVarieties: e.target.value })}
                  className="w-full bg-[#14130b] border border-[#E9E1CD]/20 px-3 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-[#E9E1CD]/60 mb-1">Harvest / Founding Year</label>
                <input
                  placeholder="Optional verified year"
                  value={content.foundingYear}
                  onChange={(e) => updateContent({ foundingYear: e.target.value })}
                  className="w-full bg-[#14130b] border border-[#E9E1CD]/20 px-3 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-[#E9E1CD]/60 mb-1">WhatsApp Number</label>
                <input
                  placeholder="+216 ..."
                  value={content.whatsappNumber}
                  onChange={(e) => updateContent({ whatsappNumber: e.target.value })}
                  className="w-full bg-[#14130b] border border-[#E9E1CD]/20 px-3 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-[#E9E1CD]/60 mb-1">Export Email</label>
                <input
                  value={content.contactEmail}
                  onChange={(e) => updateContent({ contactEmail: e.target.value })}
                  className="w-full bg-[#14130b] border border-[#E9E1CD]/20 px-3 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-[#E9E1CD]/60 mb-1">Instagram Handle</label>
                <input
                  value={content.instagramHandle}
                  onChange={(e) => updateContent({ instagramHandle: e.target.value })}
                  className="w-full bg-[#14130b] border border-[#E9E1CD]/20 px-3 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-[#E9E1CD]/60 mb-1">Company Profile PDF URL</label>
                <input
                  placeholder="https://..."
                  value={content.profilePdfUrl}
                  onChange={(e) => updateContent({ profilePdfUrl: e.target.value })}
                  className="w-full bg-[#14130b] border border-[#E9E1CD]/20 px-3 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-[#E9E1CD]/60 mb-1">Product Catalog PDF URL</label>
                <input
                  placeholder="https://..."
                  value={content.catalogPdfUrl}
                  onChange={(e) => updateContent({ catalogPdfUrl: e.target.value })}
                  className="w-full bg-[#14130b] border border-[#E9E1CD]/20 px-3 py-2.5 text-sm"
                />
              </div>
            </div>

            <div className="pt-3 flex items-center justify-between border-t border-[#E9E1CD]/12">
              <span className="text-xs text-[#E9E1CD]/70">Show Top Announcement Strip</span>
              <button
                type="button"
                onClick={() => updateContent({ showAnnouncement: !content.showAnnouncement })}
                className={`px-4 py-1.5 text-xs border cursor-pointer ${
                  content.showAnnouncement
                    ? 'border-[#C9A64A] bg-[#C9A64A] text-[#161509] font-semibold'
                    : 'border-[#E9E1CD]/25 text-[#E9E1CD]/70'
                }`}
              >
                {content.showAnnouncement ? 'Visible' : 'Hidden'}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
