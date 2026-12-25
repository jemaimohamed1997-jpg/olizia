import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Locale } from '../types/olizia';
import { OliziaLogo } from './OliziaLogo';

const LOCALES: { code: Locale; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'fr', label: 'FR' },
  { code: 'ar', label: 'AR' },
];

export function Header() {
  const { locale, setLocale, view, navigate, content } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  // Every thematic paragraph group has its own direct link in the top bar (no prices, no cart, no admin)
  const navItems: { label: string; action: () => void; active?: boolean }[] = [
    {
      label: 'Histoire',
      action: () => navigate('home', undefined, 'heritage-section'),
      active: false,
    },
    {
      label: 'Huilerie Jemai',
      action: () => navigate('home', undefined, 'huilerie-section'),
      active: false,
    },
    {
      label: 'La Bouteille',
      action: () => navigate('home', undefined, 'collection-section'),
      active: view === 'collection' || view === 'product',
    },
    {
      label: 'Savoir-Faire',
      action: () => navigate('home', undefined, 'process-section'),
      active: false,
    },
    {
      label: 'Saveurs',
      action: () => navigate('home', undefined, 'recipes-section'),
      active: false,
    },
    {
      label: 'Export',
      action: () => navigate('distribution'),
      active: view === 'distribution',
    },
    {
      label: 'Contact',
      action: () => navigate('home', undefined, 'contact-section'),
      active: false,
    },
  ];

  const mobileSections: { group: string; items: { label: string; sub: string; action: () => void }[] }[] = [
    {
      group: 'Histoire & Origine',
      items: [
        { label: 'Accueil', sub: 'Expérience 3D', action: () => navigate('home') },
        {
          label: 'Histoire 1720',
          sub: 'Nos racines à Gabès',
          action: () => navigate('home', undefined, 'heritage-section'),
        },
        {
          label: 'Nos Agriculteurs',
          sub: 'Familles & récolte',
          action: () => navigate('home', undefined, 'farmers-section'),
        },
      ],
    },
    {
      group: 'L’Huilerie & Le Savoir-Faire',
      items: [
        {
          label: 'Huilerie Jemai',
          sub: 'معصرة الجماعي · 2026',
          action: () => navigate('home', undefined, 'huilerie-section'),
        },
        {
          label: 'Savoir-Faire & Qualité',
          sub: 'De l’oliveraie à la bouteille',
          action: () => navigate('home', undefined, 'process-section'),
        },
        {
          label: 'Durabilité',
          sub: 'Engagement zéro déchet',
          action: () => navigate('home', undefined, 'sustainability-section'),
        },
      ],
    },
    {
      group: 'La Bouteille & Saveurs',
      items: [
        {
          label: 'La Bouteille',
          sub: '1L · 500ML · 250ML · Coffret',
          action: () => navigate('home', undefined, 'collection-section'),
        },
        {
          label: 'Profils de goût',
          sub: 'Expressions sensorielles',
          action: () => navigate('home', undefined, 'profiles-section'),
        },
        {
          label: 'Recettes',
          sub: 'Accords méditerranéens',
          action: () => navigate('home', undefined, 'recipes-section'),
        },
        {
          label: 'Journal',
          sub: 'Culture & dégustation',
          action: () => navigate('home', undefined, 'journal-section'),
        },
      ],
    },
    {
      group: 'Relations & Devis',
      items: [
        {
          label: 'Distribution & Export',
          sub: 'Partenaires internationaux',
          action: () => navigate('distribution'),
        },
        {
          label: 'Contact',
          sub: 'Tarifs & informations par email',
          action: () => navigate('home', undefined, 'contact-section'),
        },
      ],
    },
  ];

  const isTransparent = !scrolled && !mobileOpen && view === 'home';

  return (
    <div className="fixed top-0 inset-x-0 z-40">
      {content.showAnnouncement && (
        <div className="bg-[#C9A64A] text-[#161509] text-center text-[10.5px] sm:text-[11px] font-medium tracking-[0.06em] py-1.5 px-4 truncate">
          {content.announcementBanner[locale]}
        </div>
      )}

      {/* Truly transparent floating header organized by thematic chapters */}
      <header
        className={`h-[64px] lg:h-[76px] transition-all duration-500 ${
          isTransparent
            ? 'bg-gradient-to-b from-black/60 via-black/22 to-transparent border-b border-transparent'
            : 'bg-[#12110a]/88 backdrop-blur-md border-b border-[#C9A64A]/20'
        }`}
      >
        <div className="max-w-[1360px] mx-auto h-full px-4 sm:px-8 flex items-center justify-between gap-4 sm:gap-6">
          <button
            type="button"
            onClick={() => {
              navigate('home');
              setMobileOpen(false);
            }}
            className="cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A64A] shrink-0 drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]"
            aria-label="OLIZIA Home"
          >
            <span className="lg:hidden block">
              <OliziaLogo variant="horizontal" tone="gold" height={28} />
            </span>
            <span className="hidden lg:block">
              <OliziaLogo variant="horizontal" tone="gold" height={34} />
            </span>
          </button>

          <nav
            className="hidden lg:flex items-center gap-5 xl:gap-7 text-[11.5px] font-medium tracking-[0.09em] uppercase text-[#F3EBDD] drop-shadow-[0_1px_6px_rgba(0,0,0,0.55)]"
            aria-label="Navigation principale"
          >
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.action}
                className={`cursor-pointer whitespace-nowrap shrink-0 py-1 border-b transition-colors ${
                  item.active
                    ? 'text-[#DDBB67] border-[#DDBB67]'
                    : 'border-transparent hover:text-[#DDBB67] hover:border-[#DDBB67]/60'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3 sm:gap-5 shrink-0">
            <div
              className="hidden sm:flex items-center gap-2 text-[11px] font-medium tracking-[0.12em] text-[#F3EBDD]/85 drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)]"
              role="group"
              aria-label="Language"
            >
              {LOCALES.map((loc, idx) => (
                <span key={loc.code} className="inline-flex items-center gap-2">
                  {idx > 0 && <span className="text-[#C9A64A]/45" aria-hidden="true">·</span>}
                  <button
                    type="button"
                    onClick={() => setLocale(loc.code)}
                    className={`cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                      locale === loc.code
                        ? 'text-[#DDBB67] font-semibold'
                        : 'text-[#F3EBDD]/75 hover:text-[#F3EBDD]'
                    }`}
                  >
                    {loc.label}
                  </button>
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-[#C9A64A]/35 bg-[#12110a]/55 backdrop-blur-sm text-[#F3EBDD] hover:text-[#DDBB67] hover:border-[#C9A64A] transition-colors cursor-pointer shrink-0"
              aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Full-height thematic mobile drawer */}
        {mobileOpen && (
          <div className="lg:hidden h-[calc(100dvh-64px)] overflow-y-auto overscroll-contain bg-[#111009]/98 backdrop-blur-xl border-t border-[#C9A64A]/20 px-5 pt-5 pb-[calc(env(safe-area-inset-bottom)+88px)] space-y-6">
            {mobileSections.map((section) => (
              <div key={section.group} className="space-y-1.5">
                <p className="text-[10.5px] uppercase tracking-[0.2em] text-[#C9A64A] px-1 pb-1">
                  {section.group}
                </p>
                <div className="border-t border-[#C9A64A]/18">
                  {section.items.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => {
                        item.action();
                        setMobileOpen(false);
                      }}
                      className="w-full min-h-[48px] flex items-center justify-between gap-4 px-1 py-2.5 border-b border-[#E9E1CD]/10 text-start active:bg-[#C9A64A]/10 transition-colors cursor-pointer"
                    >
                      <span className="font-serif text-[19px] text-[#F3EBDD] leading-none">
                        {item.label}
                      </span>
                      <span className="text-[11px] text-[#E9E1CD]/48 whitespace-nowrap">
                        {item.sub}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ))}

            <div className="flex items-center justify-between gap-3 border-t border-[#C9A64A]/20 pt-4">
              <span className="text-[11px] uppercase tracking-[0.14em] text-[#E9E1CD]/55">
                Langue
              </span>
              <div className="flex items-center gap-1.5">
                {LOCALES.map((loc) => (
                  <button
                    key={loc.code}
                    type="button"
                    onClick={() => setLocale(loc.code)}
                    className={`px-3 py-1.5 text-xs transition-colors cursor-pointer ${
                      locale === loc.code
                        ? 'bg-[#C9A64A] text-[#161509] font-semibold'
                        : 'text-[#E9E1CD]/75 border border-[#E9E1CD]/15'
                    }`}
                  >
                    {loc.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>
    </div>
  );
}
