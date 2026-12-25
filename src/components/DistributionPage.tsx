import { FormEvent, useState } from 'react';
import { Check, FileText, Globe2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function DistributionPage() {
  const { t, submitInquiry, content } = useStore();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    companyName: '',
    contactPerson: '',
    country: '',
    email: '',
    phone: '',
    businessType: 'Importer / Distributor',
    estimatedQuantity: '',
    message: '',
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    submitInquiry(form);
    setSubmitted(true);
  };

  return (
    <section className="bg-[#161509] text-[#E9E1CD] min-h-[82vh]">
      {/* Seamlessly feathered OLIZIA bottling & international export video showcase */}
      <div className="relative w-full bg-[#fcfcfc] overflow-hidden">
        {/* Soft obsidian gradient melts top & bottom directly into the page (no hard box/border) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-14 sm:h-20 bg-gradient-to-b from-[#161509] via-[#161509]/45 to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 sm:h-24 bg-gradient-to-t from-[#161509] via-[#161509]/55 to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-[#161509]/70 via-[#161509]/15 to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute inset-y-0 right-0 w-28 bg-gradient-to-l from-[#161509]/70 via-[#161509]/15 to-transparent z-10"
        />

        <div className="max-w-[1180px] mx-auto px-0 sm:px-6 py-4 sm:py-8">
          <video
            src="/assets/olizia_export_video.mp4"
            poster="/assets/olizia_export_poster.jpg"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            aria-label="OLIZIA — Conditionnement & Export International"
            className="w-full h-auto block aspect-[4/3] object-contain mx-auto select-none"
          />
        </div>
      </div>

      <div className="max-w-[1360px] mx-auto px-6 pt-10 lg:pt-16 pb-16 lg:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
        {/* Left editorial B2B overview */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.22em] text-[#C9A64A] inline-flex items-center gap-2">
              <Globe2 className="w-3.5 h-3.5" />
              {t.b2b.kicker}
            </p>
            <h1 className="font-serif text-[clamp(2.2rem,4vw,3.4rem)] leading-tight text-[#F3EBDD]">
              {t.b2b.headline}
            </h1>
            <p className="text-sm sm:text-base text-[#E9E1CD]/75 leading-relaxed">
              {t.b2b.subtitle}
            </p>
          </div>

          <div className="space-y-3 pt-6 border-t border-[#E9E1CD]/12">
            <h2 className="text-xs uppercase tracking-[0.16em] text-[#C9A64A]">
              {t.b2b.targetsLabel}
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#E9E1CD]/80">
              {t.b2b.targets.map((target) => (
                <li key={target} className="border-b border-[#E9E1CD]/10 pb-2">
                  {target}
                </li>
              ))}
            </ul>
          </div>

          {/* Downloadable official company profile & catalog slots */}
          <div className="space-y-4 pt-6 border-t border-[#E9E1CD]/12">
            <h2 className="text-xs uppercase tracking-[0.16em] text-[#C9A64A]">
              {t.b2b.downloadsTitle}
            </h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-4 border border-[#C9A64A]/22 p-4">
                <div className="flex items-center gap-3">
                  <FileText className="w-4 h-4 text-[#C9A64A] shrink-0" />
                  <div>
                    <p className="text-sm text-[#F3EBDD]">{t.b2b.profileDoc}</p>
                    <p className="text-[11px] text-[#E9E1CD]/50">
                      {content.profilePdfUrl ? 'PDF Ready' : t.b2b.docPending}
                    </p>
                  </div>
                </div>
                {content.profilePdfUrl && (
                  <a
                    href={content.profilePdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs uppercase tracking-[0.1em] text-[#DDBB67] underline"
                  >
                    Open
                  </a>
                )}
              </div>

              <div className="flex items-center justify-between gap-4 border border-[#C9A64A]/22 p-4">
                <div className="flex items-center gap-3">
                  <FileText className="w-4 h-4 text-[#C9A64A] shrink-0" />
                  <div>
                    <p className="text-sm text-[#F3EBDD]">{t.b2b.catalogDoc}</p>
                    <p className="text-[11px] text-[#E9E1CD]/50">
                      {content.catalogPdfUrl ? 'PDF Ready' : t.b2b.docPending}
                    </p>
                  </div>
                </div>
                {content.catalogPdfUrl && (
                  <a
                    href={content.catalogPdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs uppercase tracking-[0.1em] text-[#DDBB67] underline"
                  >
                    Open
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right partner inquiry form (engraved directly on page, no box) */}
        <div className="lg:col-span-7 border-t lg:border-t-0 lg:border-s border-[#C9A64A]/25 pt-8 lg:pt-0 lg:ps-12">
          {submitted ? (
            <div className="py-12 space-y-5">
              <Check className="w-7 h-7 text-[#C9A64A]" />
              <h2 className="font-serif text-3xl text-[#F3EBDD]">{t.b2b.submittedTitle}</h2>
              <p className="text-sm text-[#E9E1CD]/72 max-w-md leading-relaxed">
                Votre demande a bien été enregistrée. Les tarifs et conditions vous seront envoyés directement par email.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setForm({
                    companyName: '',
                    contactPerson: '',
                    country: '',
                    email: '',
                    phone: '',
                    businessType: 'Importer / Distributor',
                    estimatedQuantity: '',
                    message: '',
                  });
                }}
                className="px-6 py-3 border border-[#C9A64A]/45 text-xs uppercase tracking-[0.14em] text-[#DDBB67] hover:border-[#DDBB67] cursor-pointer"
              >
                Nouvelle demande
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <h2 className="font-serif text-3xl text-[#F3EBDD] mb-2">{t.b2b.formTitle}</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-[#C9A64A] mb-1.5">{t.b2b.companyName}</label>
                  <input
                    required
                    value={form.companyName}
                    onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                    className="w-full bg-transparent border-0 border-b border-[#E9E1CD]/26 px-0 py-3 text-base sm:text-sm text-[#F3EBDD] focus:border-[#C9A64A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-[#C9A64A] mb-1.5">{t.b2b.contactPerson}</label>
                  <input
                    required
                    value={form.contactPerson}
                    onChange={(e) => setForm({ ...form, contactPerson: e.target.value })}
                    className="w-full bg-transparent border-0 border-b border-[#E9E1CD]/26 px-0 py-3 text-base sm:text-sm text-[#F3EBDD] focus:border-[#C9A64A] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-[#C9A64A] mb-1.5">{t.b2b.country}</label>
                  <input
                    required
                    value={form.country}
                    onChange={(e) => setForm({ ...form, country: e.target.value })}
                    className="w-full bg-transparent border-0 border-b border-[#E9E1CD]/26 px-0 py-3 text-base sm:text-sm text-[#F3EBDD] focus:border-[#C9A64A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-[#C9A64A] mb-1.5">{t.b2b.businessType}</label>
                  <select
                    value={form.businessType}
                    onChange={(e) => setForm({ ...form, businessType: e.target.value })}
                    className="w-full bg-[#161509] border-0 border-b border-[#E9E1CD]/26 px-0 py-3 text-base sm:text-sm text-[#F3EBDD] focus:border-[#C9A64A] focus:outline-none"
                  >
                    <option>Importer / Distributor</option>
                    <option>Wholesale Buyer</option>
                    <option>Gourmet Food Store</option>
                    <option>Luxury Hotel / Resort</option>
                    <option>Fine Dining Restaurant</option>
                    <option>Premium Supermarket</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-[#C9A64A] mb-1.5">{t.b2b.email}</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-transparent border-0 border-b border-[#E9E1CD]/26 px-0 py-3 text-base sm:text-sm text-[#F3EBDD] focus:border-[#C9A64A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-[#C9A64A] mb-1.5">{t.b2b.phone}</label>
                  <input
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full bg-transparent border-0 border-b border-[#E9E1CD]/26 px-0 py-3 text-base sm:text-sm text-[#F3EBDD] focus:border-[#C9A64A] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.14em] text-[#C9A64A] mb-1.5">{t.b2b.message}</label>
                <textarea
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-transparent border-0 border-b border-[#E9E1CD]/26 px-0 py-3 text-base sm:text-sm text-[#F3EBDD] focus:border-[#C9A64A] focus:outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[#C9A64A] text-[#161509] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#DDBB67] transition-colors cursor-pointer"
              >
                {t.b2b.submit}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
