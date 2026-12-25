import { FormEvent, useState } from 'react';
import { ArrowRight, Mail, MessageCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Locale } from '../types/olizia';
import { OliziaLogo } from './OliziaLogo';

export function Footer() {
  const {
    t,
    locale,
    setLocale,
    navigate,
    subscribeNewsletter,
    content,
  } = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    subscribeNewsletter(email);
    setEmail('');
    setSubscribed(true);
  };

  return (
    <footer className="bg-[#0e0d07] text-[#E9E1CD] border-t border-[#C9A64A]/20">
      {/* Newsletter strip */}
      <div className="max-w-[1360px] mx-auto px-6 py-14 border-b border-[#E9E1CD]/10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-lg">
            <p className="font-serif text-2xl sm:text-3xl text-[#F3EBDD]">
              {t.newsletter.headline}
            </p>
          </div>

          {subscribed ? (
            <p className="text-sm text-[#DDBB67]">{t.newsletter.success}</p>
          ) : (
            <form onSubmit={handleSubscribe} className="flex w-full max-w-md border border-[#C9A64A]/35">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.newsletter.placeholder}
                className="flex-1 bg-transparent px-4 py-3 text-base sm:text-sm text-[#E9E1CD] placeholder:text-[#E9E1CD]/40 focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#C9A64A] text-[#161509] text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#DDBB67] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.newsletter.button}
                <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Main footer grid */}
      <div className="max-w-[1360px] mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="space-y-4">
          <OliziaLogo variant="horizontal" height={34} />
          <p className="text-xs tracking-[0.12em] uppercase text-[#C9A64A]">
            {t.footer.tagline}
          </p>
          <p className="text-xs leading-relaxed text-[#E9E1CD]/55 max-w-xs">
            Tarifs et disponibilités transmis directement par email sur simple demande.
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="text-xs uppercase tracking-[0.16em] text-[#C9A64A]">
            {t.footer.explore}
          </h3>
          <ul className="space-y-2 text-sm text-[#E9E1CD]/75">
            <li>
              <button onClick={() => navigate('home', undefined, 'heritage-section')} className="hover:text-[#DDBB67] cursor-pointer">
                Histoire (1720)
              </button>
            </li>
            <li>
              <button onClick={() => navigate('home', undefined, 'farmers-section')} className="hover:text-[#DDBB67] cursor-pointer">
                Nos Agriculteurs
              </button>
            </li>
            <li>
              <button onClick={() => navigate('home', undefined, 'huilerie-section')} className="hover:text-[#DDBB67] cursor-pointer">
                Huilerie Jemai
              </button>
            </li>
            <li>
              <button onClick={() => navigate('home', undefined, 'collection-section')} className="hover:text-[#DDBB67] cursor-pointer">
                La Bouteille
              </button>
            </li>
            <li>
              <button onClick={() => navigate('home', undefined, 'process-section')} className="hover:text-[#DDBB67] cursor-pointer">
                Savoir-Faire & Qualité
              </button>
            </li>
            <li>
              <button onClick={() => navigate('home', undefined, 'sustainability-section')} className="hover:text-[#DDBB67] cursor-pointer">
                Durabilité
              </button>
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="text-xs uppercase tracking-[0.16em] text-[#C9A64A]">
            {t.footer.international}
          </h3>
          <ul className="space-y-2 text-sm text-[#E9E1CD]/75">
            <li>
              <button onClick={() => navigate('home', undefined, 'recipes-section')} className="hover:text-[#DDBB67] cursor-pointer">
                Saveurs & Recettes
              </button>
            </li>
            <li>
              <button onClick={() => navigate('home', undefined, 'journal-section')} className="hover:text-[#DDBB67] cursor-pointer">
                Journal & Dégustation
              </button>
            </li>
            <li>
              <button onClick={() => navigate('distribution')} className="hover:text-[#DDBB67] cursor-pointer">
                Distribution & Export
              </button>
            </li>
            <li>
              <button onClick={() => navigate('home', undefined, 'contact-section')} className="hover:text-[#DDBB67] cursor-pointer">
                Contact & Devis
              </button>
            </li>
          </ul>

          <div className="pt-3 flex flex-wrap items-center gap-3 text-xs text-[#E9E1CD]/60">
            {(['en', 'fr', 'ar'] as Locale[]).map((l) => (
              <button
                key={l}
                onClick={() => setLocale(l)}
                className={`cursor-pointer uppercase ${
                  locale === l ? 'text-[#DDBB67] font-semibold' : 'hover:text-[#E9E1CD]'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-xs uppercase tracking-[0.16em] text-[#C9A64A]">
            {t.footer.contact}
          </h3>
          <div className="space-y-2 text-sm text-[#E9E1CD]/75">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#C9A64A]" />
              <span>{content.contactEmail || 'export@olizia.com'}</span>
            </div>
            {content.whatsappNumber && (
              <div className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-[#C9A64A]" />
                <span>
                  {t.footer.whatsapp}: {content.whatsappNumber}
                </span>
              </div>
            )}
            <p className="text-xs text-[#E9E1CD]/45 pt-1">{content.instagramHandle}</p>
            <a
              href="https://www.facebook.com/huilerie.jemai"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 pt-2 text-xs text-[#DDBB67] hover:text-[#F3EBDD] transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 shrink-0" aria-hidden="true">
                <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
              </svg>
              <span>Huilerie Jemai · معصرة الجماعي</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom copyright bar */}
      <div className="border-t border-[#E9E1CD]/10 py-5 px-6 text-center text-xs text-[#E9E1CD]/45">
        © {new Date().getFullYear()} {t.footer.rights}
      </div>
    </footer>
  );
}
