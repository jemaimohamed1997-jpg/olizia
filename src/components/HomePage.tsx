import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Globe2, Mail, Moon, ShieldCheck, Sun } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CinemaAmbiance, OliziaCinemaStage } from './OliziaCinemaStage';
import { OliziaLogo } from './OliziaLogo';
import { OliziaWorldSection } from './OliziaWorldSection';

const FORMAT_SCALES: Record<number, number> = {
  3000: 1.0,
  1000: 1.0,
  750: 0.94,
  500: 0.87,
  250: 0.75,
};

function MaskReveal({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '105%', opacity: 0.2 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.85, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function HomePage() {
  const { t, locale, products, navigate, reviews, content } = useStore();
  const [collectionFilter, setCollectionFilter] = useState<'all' | 'bottles' | 'gift'>('all');
  const [ambiance, setAmbiance] = useState<CinemaAmbiance>('dark');
  const [activeChapter, setActiveChapter] = useState(0);
  const [cinemaVisible, setCinemaVisible] = useState(true);
  const [selectedFormatId, setSelectedFormatId] = useState('olizia-1l');

  // Subtle opening gold-curtain flash (dismisses swiftly to reveal big centered 3D bottle)
  const [curtainOpen, setCurtainOpen] = useState(false);

  // Scroll & interactive drag refs shared directly with the 60fps Three.js loop (zero React re-renders per frame!)
  const cinemaZoneRef = useRef<HTMLDivElement | null>(null);
  const chapterRefs = useRef<(HTMLElement | null)[]>([]);
  const progressRef = useRef(0);
  const visibilityRef = useRef(1);
  const dragSpinRef = useRef(0);
  const dragStartRef = useRef<{ x: number; spin: number } | null>(null);

  // Live typewriter hero reveal synchronized with opening bottle glide
  const [typingStarted, setTypingStarted] = useState(false);
  const [typedBrand, setTypedBrand] = useState('');
  const [typedHeadline, setTypedHeadline] = useState('');
  const [typedSubtitle, setTypedSubtitle] = useState('');
  const [typingStage, setTypingStage] = useState<'waiting' | 'brand' | 'headline' | 'subtitle' | 'done'>('waiting');

  const handleGlideStart = useCallback(() => setTypingStarted(true), []);

  useEffect(() => {
    const id = window.setTimeout(() => setCurtainOpen(true), 220);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!typingStarted) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const brandTarget = 'Olizia';
    const headlineTarget = 'Une histoire d’huile qui remonte à 1720';
    const subtitleTarget =
      'Depuis 1720, notre histoire prend racine à Gabès, lorsque notre ancêtre planta les premiers oliviers sur cette terre, sans imaginer que son geste donnerait naissance à un héritage transmis de génération en génération.';

    if (prefersReduced) {
      setTypedBrand(brandTarget);
      setTypedHeadline(headlineTarget);
      setTypedSubtitle(subtitleTarget);
      setTypingStage('done');
      return;
    }

    let cancelled = false;
    let timer = 0;

    setTypedBrand('');
    setTypedHeadline('');
    setTypedSubtitle('');
    setTypingStage('brand');

    const typeString = (
      target: string,
      setter: (val: string) => void,
      charMs: number,
      onComplete: () => void
    ) => {
      let i = 0;
      const step = () => {
        if (cancelled) return;
        i++;
        setter(target.slice(0, i));
        if (i < target.length) timer = window.setTimeout(step, charMs);
        else onComplete();
      };
      timer = window.setTimeout(step, charMs);
    };

    timer = window.setTimeout(() => {
      typeString(brandTarget, setTypedBrand, 80, () => {
        setTypingStage('headline');
        timer = window.setTimeout(() => {
          typeString(headlineTarget, setTypedHeadline, 28, () => {
            setTypingStage('subtitle');
            timer = window.setTimeout(() => {
              typeString(subtitleTarget, setTypedSubtitle, 10, () => {
                setTypingStage('done');
              });
            }, 80);
          });
        }, 70);
      });
    }, 180);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [typingStarted]);

  // Continuous scroll tracker driving the 5-chapter persistent 3D bottle choreography
  useEffect(() => {
    let lastRounded = 0;
    let lastVisBool = true;

    const updateScroll = () => {
      const zone = cinemaZoneRef.current;
      if (!zone) return;
      const rect = zone.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const totalScrollable = Math.max(1, zone.offsetHeight - vh);
      const scrolled = Math.max(0, Math.min(totalScrollable + vh * 0.65, -rect.top));

      // Progress normalized across [0 .. 4] for the 5 chapters
      const p = Math.max(0, Math.min(4, (scrolled / totalScrollable) * 4));
      progressRef.current = p;

      // Smooth fade-out right after Chapter 5 leaves the viewport
      const bottomRemaining = rect.bottom;
      let vis = 1;
      if (bottomRemaining < vh * 0.72) {
        vis = Math.max(0, (bottomRemaining - vh * 0.08) / (vh * 0.64));
      }
      visibilityRef.current = vis;

      const visBool = vis > 0.1;
      if (visBool !== lastVisBool) {
        lastVisBool = visBool;
        setCinemaVisible(visBool);
      }

      const rounded = Math.min(4, Math.max(0, Math.round(p)));
      if (rounded !== lastRounded) {
        lastRounded = rounded;
        setActiveChapter(rounded);
      }
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  // Gentle horizontal drag-to-spin anywhere across the cinema stage
  const handleStagePointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest('button, a, input, select, textarea')) return;
    dragStartRef.current = { x: e.clientX, spin: dragSpinRef.current };
  };
  const handleStagePointerMove = (e: React.PointerEvent) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    dragSpinRef.current = dragStartRef.current.spin + dx * 0.008;
  };
  const handleStagePointerUp = () => {
    dragStartRef.current = null;
  };

  const scrollToChapter = (idx: number) => {
    chapterRefs.current[idx]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const selectedProduct = products.find((p) => p.id === selectedFormatId) ?? products[0];
  const bottleOnlyProducts = products.filter(
    (p) => p.category !== 'gift' && p.volumeMl <= 1000
  );
  const activeScale = FORMAT_SCALES[selectedProduct.volumeMl] ?? 1.0;

  const isMorning = ambiance === 'morning';
  const surfaceBg = isMorning ? 'bg-[#EFE7D6] text-[#211F08]' : 'bg-[#111009] text-[#E9E1CD]';
  const headingColor = isMorning ? 'text-[#211F08]' : 'text-[#F3EBDD]';
  const bodyColor = isMorning ? 'text-[#34351B]/85' : 'text-[#E9E1CD]/78';
  const mutedColor = isMorning ? 'text-[#52583A]' : 'text-[#E9E1CD]/52';
  const accentText = isMorning ? 'text-[#8C6D22]' : 'text-[#DDBB67]';
  const hairline = isMorning ? 'border-[#34351B]/20' : 'border-[#C9A64A]/25';
  const mobileFadeBg = isMorning
    ? 'bg-gradient-to-t from-[#EFE7D6] via-[#EFE7D6]/90 via-70% to-transparent lg:bg-none'
    : 'bg-gradient-to-t from-[#111009] via-[#111009]/88 via-70% to-transparent lg:bg-none';
  const engravedHeadingShadow = isMorning
    ? ''
    : 'drop-shadow-[0_2px_16px_rgba(0,0,0,0.65)] lg:drop-shadow-none';

  const filteredProducts = products.filter((p) => {
    if (collectionFilter === 'all') return true;
    if (collectionFilter === 'gift') return p.category === 'gift';
    return p.category !== 'gift';
  });

  const publishedReviews = reviews.filter((r) => r.verified && r.published);

  return (
    <div>
      {/* Subtle luxury editorial curtain reveal using official high-res OLIZIA logo */}
      <div
        className={`fixed inset-0 z-50 bg-[#0d0c07] flex items-center justify-center pointer-events-none transition-opacity duration-700 ease-out ${
          curtainOpen ? 'opacity-0' : 'opacity-100'
        }`}
        aria-hidden="true"
      >
        <OliziaLogo variant="full" tone="gold" height={128} />
      </div>

      {/* Persistent full-bleed transparent 3D OLIZIA bottle cinema stage */}
      <OliziaCinemaStage
        progressRef={progressRef}
        visibilityRef={visibilityRef}
        volumeText={selectedProduct.volumeLabel}
        formatScale={activeScale}
        ambiance={ambiance}
        dragSpinRef={dragSpinRef}
        onGlideStart={handleGlideStart}
      />

      {/* Apple-style minimalist vertical chapter rail (desktop only, vanishes smoothly past chapter 5) */}
      <nav
        aria-label="Story chapters"
        className={`hidden xl:flex fixed right-7 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-4 transition-opacity duration-500 ${
          cinemaVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        {['01', '02', '03', '04', '05'].map((num, idx) => (
          <button
            key={num}
            type="button"
            onClick={() => scrollToChapter(idx)}
            className="group flex items-center gap-2.5 cursor-pointer py-0.5"
          >
            <span
              className={`h-px transition-all duration-300 ${
                activeChapter === idx
                  ? `w-7 ${isMorning ? 'bg-[#8C6D22]' : 'bg-[#C9A64A]'}`
                  : `w-2.5 group-hover:w-5 ${isMorning ? 'bg-[#34351B]/30' : 'bg-[#E9E1CD]/30'}`
              }`}
            />
            <span
              className={`text-[11px] tabular-nums tracking-[0.14em] transition-colors ${
                activeChapter === idx
                  ? `${accentText} font-semibold`
                  : isMorning
                  ? 'text-[#52583A] group-hover:text-[#211F08]'
                  : 'text-[#E9E1CD]/52 group-hover:text-[#F3EBDD]'
              }`}
            >
              {num}
            </span>
          </button>
        ))}
      </nav>

      {/* Discreet Dual Ambiance Toggle (clears MobileBottomNav cleanly on phones) */}
      <div
        className={`fixed bottom-[76px] lg:bottom-5 left-4 lg:left-7 z-30 transition-opacity duration-500 ${
          cinemaVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className={`inline-flex items-center border ${hairline} backdrop-blur-md ${
            isMorning ? 'bg-[#EFE7D6]/92' : 'bg-[#14130b]/88'
          } p-0.5 text-[11px] shadow-[0_8px_24px_rgba(0,0,0,0.28)]`}
          role="group"
          aria-label="Lighting ambiance"
        >
          <button
            type="button"
            onClick={() => setAmbiance('dark')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 transition-colors cursor-pointer whitespace-nowrap ${
              !isMorning
                ? 'bg-[#C9A64A] text-[#161509] font-semibold'
                : 'text-[#34351B]/75 hover:text-[#211F08]'
            }`}
          >
            <Moon className="w-3 h-3" />
            Atelier
          </button>
          <button
            type="button"
            onClick={() => setAmbiance('morning')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 transition-colors cursor-pointer whitespace-nowrap ${
              isMorning
                ? 'bg-[#211F08] text-[#F3EBDD] font-semibold'
                : 'text-[#E9E1CD]/75 hover:text-[#E9E1CD]'
            }`}
          >
            <Sun className="w-3 h-3" />
            Morning
          </button>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 5-CHAPTER SCROLL-DRIVEN CINEMA ZONE (unified seamless surface, NO box) */}
      {/* ===================================================================== */}
      <div
        ref={cinemaZoneRef}
        onPointerDown={handleStagePointerDown}
        onPointerMove={handleStagePointerMove}
        onPointerUp={handleStagePointerUp}
        onPointerCancel={handleStagePointerUp}
        className={`relative transition-colors duration-700 cursor-grab active:cursor-grabbing touch-pan-y ${surfaceBg}`}
      >
        {/* Seamless atmospheric golden light glow shifting across the backdrop */}
        <div
          className="pointer-events-none sticky top-0 h-screen -mb-[100vh] w-full transition-opacity duration-700"
          style={{
            background: isMorning
              ? 'radial-gradient(circle at 68% 48%, rgba(201,166,74,0.18) 0%, rgba(239,231,214,0) 62%)'
              : 'radial-gradient(circle at 68% 48%, rgba(201,166,74,0.15) 0%, rgba(52,53,27,0.16) 28%, rgba(17,16,9,0) 65%)',
          }}
        />

        {/* CHAPTER 01: CINEMATIC HERO (text engraved directly on the page below floating bottle) */}
        <section
          ref={(el) => {
            chapterRefs.current[0] = el;
          }}
          className="relative z-20 min-h-[100svh] flex items-end lg:items-center max-w-[1360px] mx-auto px-5 sm:px-6 lg:px-10 pt-[42vh] sm:pt-[44vh] lg:pt-[84px] pb-24 lg:pb-14"
        >
          <div className={`pointer-events-none absolute inset-x-0 bottom-0 h-[62%] -z-10 ${mobileFadeBg}`} aria-hidden="true" />
          <div className={`w-full max-w-[590px] space-y-3.5 lg:space-y-4 ${engravedHeadingShadow}`} dir="ltr">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: typingStarted ? 1 : 0, y: typingStarted ? 0 : 8 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className={`text-xs uppercase tracking-[0.24em] ${accentText}`}
            >
              Gabès, Tunisie · Depuis 1720
            </motion.p>

            <div className="min-h-[196px] sm:min-h-[250px] lg:min-h-[275px] space-y-1.5">
              <h1 className={`font-script text-[clamp(3.3rem,13vw,6.4rem)] leading-[0.94] ${headingColor}`}>
                {typedBrand}
                {typingStage === 'brand' && (
                  <span
                    className="inline-block w-[2px] h-[0.65em] bg-[#C9A64A] ms-1 align-middle"
                    aria-hidden="true"
                  />
                )}
              </h1>

              <p className={`font-serif italic text-[clamp(1.38rem,4.8vw,2.45rem)] leading-[1.16] ${accentText}`}>
                {typedHeadline}
                {typingStage === 'headline' && (
                  <span
                    className="inline-block w-[2px] h-[0.8em] bg-[#C9A64A] ms-1 align-middle"
                    aria-hidden="true"
                  />
                )}
              </p>

              <p className={`text-[13.5px] sm:text-[15px] leading-[1.7] sm:leading-[1.78] max-w-[540px] pt-2.5 min-h-[4.2rem] sm:min-h-[4.8rem] ${bodyColor}`}>
                {typedSubtitle}
                {typingStage === 'subtitle' && (
                  <span
                    className="inline-block w-[2px] h-[0.88em] bg-[#C9A64A] ms-0.5 align-middle"
                    aria-hidden="true"
                  />
                )}
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{
                opacity: typingStage === 'subtitle' || typingStage === 'done' ? 1 : 0,
                y: typingStage === 'subtitle' || typingStage === 'done' ? 0 : 12,
              }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-4 pt-2"
            >
              <button
                type="button"
                onClick={() => scrollToChapter(1)}
                className="w-full sm:w-auto min-h-[48px] px-7 py-3.5 bg-[#C9A64A] text-[#161509] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#DDBB67] transition-colors whitespace-nowrap shrink-0 cursor-pointer text-center"
              >
                Lire notre histoire
              </button>
              <button
                type="button"
                onClick={() => scrollToChapter(4)}
                className={`w-full sm:w-auto min-h-[48px] px-7 py-3.5 border ${hairline} ${headingColor} text-xs uppercase tracking-[0.14em] hover:border-[#C9A64A] transition-colors whitespace-nowrap shrink-0 cursor-pointer text-center`}
              >
                {t.hero.ctaSecondary}
              </button>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: typingStage === 'done' ? 1 : 0 }}
              transition={{ duration: 0.7 }}
              className={`text-[10.5px] sm:text-[11px] tracking-[0.16em] uppercase pt-1 sm:pt-2 text-center sm:text-start ${mutedColor}`}
            >
              {t.hero.dragHint}
            </motion.p>
          </div>
        </section>

        {/* CHAPTER 02: L'HISTOIRE COMPLÈTE (1720 – Gabès, verbatim founder story engraved directly on page) */}
        <section
          ref={(el) => {
            chapterRefs.current[1] = el;
          }}
          id="heritage-section"
          dir="ltr"
          className="relative z-20 min-h-[100svh] flex items-end lg:items-center justify-end max-w-[1360px] mx-auto px-5 sm:px-6 lg:px-10 pt-[36vh] lg:pt-24 pb-12 lg:pb-24"
        >
          <div className={`pointer-events-none absolute inset-x-0 bottom-0 h-[78%] -z-10 ${mobileFadeBg}`} aria-hidden="true" />
          <div className={`w-full max-w-[600px] space-y-5 lg:space-y-6 ${engravedHeadingShadow}`}>
            <MaskReveal>
              <p className={`text-xs uppercase tracking-[0.22em] ${accentText}`}>
                02 · Gabès · Depuis {content.foundingYear || '1720'}
              </p>
            </MaskReveal>
            <MaskReveal delay={0.08}>
              <h2 className={`font-serif text-[clamp(1.75rem,3.5vw,3.1rem)] leading-[1.12] ${headingColor}`}>
                OLIZIA – Une histoire d’huile qui remonte à 1720
              </h2>
            </MaskReveal>

            <div className={`space-y-4 text-[14px] sm:text-[15px] leading-[1.8] sm:leading-[1.85] border-s border-[#C9A64A]/45 ps-4 sm:ps-5 ${bodyColor}`}>
              <p>
                Depuis 1720, notre histoire prend racine à Gabès, lorsque notre ancêtre planta les premiers oliviers sur cette terre, sans imaginer que son geste donnerait naissance à un héritage transmis de génération en génération. Au fil des années, les oliveraies se sont étendues, les récoltes ont grandi et notre quête de qualité n’a cessé de se renforcer.
              </p>
              <p>
                Chez nous, l’olivier est bien plus qu’un arbre : c’est une tradition, une passion et un symbole de partage. Chaque saison, les familles de la région unissent leur savoir-faire et leur amour de la terre, de la culture des oliviers jusqu’à la récolte de chaque olive, avec patience, soin et dévouement.
              </p>
              <p>
                Après des générations de travail et d’efforts, notre huile d’olive a acquis une belle réputation dans notre région, reconnue pour ses qualités et son authenticité. C’est alors qu’un nouveau rêve a commencé à prendre forme : faire découvrir au monde entier la richesse de notre terroir.
              </p>
              <p>
                C’est ainsi qu’est née <strong className={`font-semibold ${headingColor}`}>OLIZIA</strong>, bien plus qu’une simple marque : le symbole d’un héritage de plus de trois siècles, d’une passion familiale et d’un engagement permanent envers l’excellence. Notre ambition est de valoriser notre huile d’olive tunisienne et de lui offrir la place qu’elle mérite sur les plus grands marchés internationaux.
              </p>
              <p>
                Aujourd’hui, nous portons fièrement un rêve né sur les terres de Gabès, avec l’ambition de le faire voyager à travers les cinq continents. Nous voulons que chaque bouteille d’OLIZIA raconte une histoire, transmette les saveurs de notre terre et fasse découvrir au monde la richesse de notre patrimoine.
              </p>
              <p className={`font-serif italic font-semibold text-[18px] sm:text-[19.5px] leading-[1.5] pt-2 ${accentText}`}>
                OLIZIA – Depuis 1720, des racines profondes, une passion éternelle et une qualité tournée vers le monde.
              </p>
            </div>

            <div className={`grid grid-cols-2 gap-6 pt-5 border-t ${hairline}`}>
              <div>
                <p className={`text-[11px] uppercase tracking-[0.14em] ${mutedColor}`}>
                  Fondation
                </p>
                <p className={`font-serif text-2xl mt-1 tabular-nums ${headingColor}`}>
                  {content.foundingYear || '1720'}
                </p>
              </div>
              <div>
                <p className={`text-[11px] uppercase tracking-[0.14em] ${mutedColor}`}>
                  Origine
                </p>
                <p className={`font-serif text-2xl mt-1 ${headingColor}`}>
                  {content.productionRegion || 'Gabès, Tunisie'}
                </p>
              </div>
            </div>

            {/* Subtle borderless feathered preview linking to the full Gabès harvest gallery */}
            <div className="grid grid-cols-3 gap-3 pt-3">
              {[
                {
                  src: '/assets/aistudio/Gemini_Generated_Image_2c1952f509a0920f_60a47761.jpeg',
                  alt: 'Agriculteur de Gabès',
                  pos: 'object-top',
                },
                {
                  src: '/assets/aistudio/Gemini_Generated_Image_076b67c495a22279_f04171d7.jpeg',
                  alt: 'Récolte des olives en famille',
                  pos: 'object-center',
                },
                {
                  src: '/assets/aistudio/Gemini_Generated_Image_a8d575357f727ab3_01180664.jpeg',
                  alt: 'Générations réunies sous l’olivier',
                  pos: 'object-center',
                },
              ].map((img) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={() =>
                    document.getElementById('farmers-section')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="group relative aspect-[4/3] overflow-hidden cursor-pointer focus:outline-none"
                  aria-label="Voir la galerie de la récolte à Gabès"
                  style={{
                    WebkitMaskImage:
                      'radial-gradient(ellipse 84% 80% at 50% 50%, #000 50%, transparent 100%)',
                    maskImage:
                      'radial-gradient(ellipse 84% 80% at 50% 50%, #000 50%, transparent 100%)',
                  }}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className={`w-full h-full object-cover ${img.pos} brightness-[0.9] contrast-[1.06] saturate-[0.86] transition-transform duration-500 group-hover:scale-[1.06]`}
                    referrerPolicy="no-referrer"
                  />
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* CHAPTER 03: THE GOLD SEAL */}
        <section
          ref={(el) => {
            chapterRefs.current[2] = el;
          }}
          className="relative z-20 min-h-[92svh] flex items-end lg:items-center max-w-[1360px] mx-auto px-5 sm:px-6 lg:px-10 pt-[40vh] lg:pt-24 pb-12 lg:pb-24"
        >
          <div className={`pointer-events-none absolute inset-x-0 bottom-0 h-[58%] -z-10 ${mobileFadeBg}`} aria-hidden="true" />
          <div className={`w-full max-w-md space-y-4 lg:space-y-6 ${engravedHeadingShadow}`}>
            <MaskReveal>
              <p className={`text-xs uppercase tracking-[0.22em] ${accentText}`}>
                03 · The Gold Seal
              </p>
            </MaskReveal>
            <MaskReveal delay={0.08}>
              <h2 className={`font-serif text-[clamp(1.85rem,4vw,3.4rem)] leading-[1.08] ${headingColor}`}>
                Sculpted in Embossed Gold & Cotton Paper.
              </h2>
            </MaskReveal>
            <p className={`text-[14px] sm:text-[15px] leading-[1.78] sm:leading-[1.82] ${bodyColor}`}>
              Every bottle wears OLIZIA’s official droplet-and-leaf monogram embossed on uncoated matte charcoal stock, catching soft moving studio light as you inspect the silhouette.
            </p>

            {/* Minimal Apple-style hairline callout line */}
            <div className={`pt-2 lg:pt-4 space-y-2.5 lg:space-y-3 text-xs ${mutedColor}`}>
              <div className="flex items-center gap-3">
                <span className="w-8 lg:w-10 h-px bg-[#C9A64A]" aria-hidden="true" />
                <span className={headingColor}>Embossed Metallic Gold Crest</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-8 lg:w-10 h-px bg-[#C9A64A]/60" aria-hidden="true" />
                <span className={headingColor}>Bilingual EN / FR Wrap Label</span>
              </div>
            </div>
          </div>
        </section>

        {/* CHAPTER 04: THE CAP & OLIVE GLASS */}
        <section
          ref={(el) => {
            chapterRefs.current[3] = el;
          }}
          className="relative z-20 min-h-[95svh] flex items-end lg:items-center justify-end max-w-[1360px] mx-auto px-5 sm:px-6 lg:px-10 pt-[40vh] lg:pt-24 pb-12 lg:pb-24"
        >
          <div className={`pointer-events-none absolute inset-x-0 bottom-0 h-[58%] -z-10 ${mobileFadeBg}`} aria-hidden="true" />
          <div className={`w-full max-w-md space-y-4 lg:space-y-6 ${engravedHeadingShadow}`}>
            <MaskReveal>
              <p className={`text-xs uppercase tracking-[0.22em] ${accentText}`}>
                04 · Protection & Precision
              </p>
            </MaskReveal>
            <MaskReveal delay={0.08}>
              <h2 className={`font-serif text-[clamp(1.85rem,4vw,3.4rem)] leading-[1.08] ${headingColor}`}>
                Dark UV Glass. Sealed in Olive Metal.
              </h2>
            </MaskReveal>
            <p className={`text-[14px] sm:text-[15px] leading-[1.78] sm:leading-[1.82] ${bodyColor}`}>
              Heavy dark amber-olive glass shields delicate olive oil from light exposure, finished with a knurled matte olive-green metallic cap and flared neck sleeve.
            </p>

            <div className={`pt-2 lg:pt-4 space-y-2.5 lg:space-y-3 text-xs ${mutedColor}`}>
              <div className="flex items-center gap-3">
                <span className="w-8 lg:w-10 h-px bg-[#C9A64A]" aria-hidden="true" />
                <span className={headingColor}>Knurled Olive-Green Screw Cap</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-8 lg:w-10 h-px bg-[#C9A64A]/60" aria-hidden="true" />
                <span className={headingColor}>Heavy Dark Amber-Olive Glass</span>
              </div>
            </div>
          </div>
        </section>

        {/* CHAPTER 05: INTERACTIVE FORMAT MORPH */}
        <section
          ref={(el) => {
            chapterRefs.current[4] = el;
          }}
          className="relative z-20 min-h-[95svh] flex items-end lg:items-center max-w-[1360px] mx-auto px-5 sm:px-6 lg:px-10 pt-[38vh] lg:pt-24 pb-14 lg:pb-24"
        >
          <div className={`pointer-events-none absolute inset-x-0 bottom-0 h-[62%] -z-10 ${mobileFadeBg}`} aria-hidden="true" />
          <div className={`w-full max-w-lg space-y-5 lg:space-y-7 ${engravedHeadingShadow}`}>
            <MaskReveal>
              <p className={`text-xs uppercase tracking-[0.22em] ${accentText}`}>
                05 · {t.collection.kicker}
              </p>
            </MaskReveal>
            <MaskReveal delay={0.08}>
              <h2 className={`font-serif text-[clamp(1.85rem,3.8vw,3.3rem)] leading-[1.08] ${headingColor}`}>
                {selectedProduct.name[locale]}
              </h2>
            </MaskReveal>
            <p className={`text-[13.5px] sm:text-sm leading-[1.72] sm:leading-[1.8] ${bodyColor}`}>
              {selectedProduct.description[locale]}
            </p>

            {/* Live 3D format morph switcher */}
            <div className="grid grid-cols-3 sm:flex sm:flex-wrap gap-2">
              {bottleOnlyProducts.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedFormatId(p.id)}
                  className={`min-h-[44px] px-3 sm:px-4 py-2.5 text-xs tabular-nums border transition-colors cursor-pointer ${
                    p.id === selectedProduct.id
                      ? 'bg-[#C9A64A] text-[#161509] border-[#C9A64A] font-semibold'
                      : `${hairline} ${headingColor} hover:border-[#C9A64A]`
                  }`}
                >
                  {p.volumeLabel}
                </button>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
              <button
                type="button"
                onClick={() =>
                  document.getElementById('contact-section')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#C9A64A] text-[#161509] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#DDBB67] transition-colors cursor-pointer text-center"
              >
                <Mail className="w-3.5 h-3.5" />
                Demander les tarifs par email
              </button>
              <button
                type="button"
                onClick={() => navigate('product', selectedProduct.id)}
                className={`inline-flex items-center justify-center sm:justify-start gap-2 min-h-[44px] sm:min-h-0 text-xs uppercase tracking-[0.14em] ${headingColor} sm:border-b border-[#C9A64A] pb-1 hover:text-[#C9A64A] transition-colors cursor-pointer`}
              >
                {t.collection.viewProduct}
                <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
              </button>
            </div>
            <p className={`text-[11.5px] leading-relaxed ${mutedColor}`}>
              Les tarifs et disponibilités sont communiqués directement par email selon votre pays et votre demande.
            </p>
          </div>
        </section>
      </div>

      {/* ===================================================================== */}
      {/* LOWER EDITORIAL SECTIONS (3D stage smoothly faded out for crisp focus) */}
      {/* ===================================================================== */}

      {/* 1. HISTOIRE & FAMILLES DE GABÈS (grouped right after the 3D showcase) */}
      <OliziaWorldSection group="farmers" />

      {/* 2. HUILERIE JEMAI · معصرة الجماعي (standalone dedicated section) */}
      <OliziaWorldSection group="huilerie" />

      {/* 3. LA BOUTEILLE — Formats Showcase (ZERO prices, ZERO quantities, ZERO cart) */}
      <section
        id="collection-section"
        className="relative z-20 bg-[#161509] text-[#E9E1CD] py-16 sm:py-22 lg:py-28 px-5 sm:px-6 border-t border-[#C9A64A]/20"
      >
        <div className="max-w-[1360px] mx-auto space-y-8 sm:space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-xl">
              <p className="text-xs uppercase tracking-[0.22em] text-[#C9A64A]">
                La Bouteille OLIZIA
              </p>
              <h2 className="font-serif text-[clamp(1.85rem,3.4vw,2.9rem)] leading-tight text-[#F3EBDD]">
                Nos formats en verre foncé protecteur.
              </h2>
              <p className="text-sm text-[#E9E1CD]/72 leading-relaxed">
                Découvrez les silhouettes OLIZIA conçues pour préserver la pureté de notre huile d’olive. Les tarifs et disponibilités sont transmis directement par email.
              </p>
            </div>

            <div className="flex items-center overflow-x-auto max-w-full border border-[#C9A64A]/25 p-1 self-start">
              {(
                [
                  ['all', t.collection.allFilter],
                  ['bottles', t.collection.signatureFilter],
                  ['gift', t.collection.giftFilter],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setCollectionFilter(key)}
                  className={`px-4 py-2 text-xs tracking-[0.08em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    collectionFilter === key
                      ? 'bg-[#C9A64A] text-[#161509] font-semibold'
                      : 'text-[#E9E1CD]/75 hover:text-[#E9E1CD]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <p className="sm:hidden text-[10.5px] uppercase tracking-[0.18em] text-[#C9A64A]/80">
            Glisser pour explorer →
          </p>

          <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 -mx-5 px-5 pb-3 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-x-8 sm:gap-y-12">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="group shrink-0 w-[80vw] max-w-[320px] sm:w-auto sm:max-w-none snap-center flex flex-col gap-5"
              >
                <button
                  type="button"
                  onClick={() => navigate('product', product.id)}
                  className="relative aspect-[3/4] w-full bg-[#100f09] overflow-hidden cursor-pointer"
                >
                  <img
                    src={product.image}
                    alt={product.name[locale]}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    referrerPolicy="no-referrer"
                  />
                </button>
                <div className="flex-1 flex flex-col justify-between gap-4 border-t border-[#C9A64A]/22 pt-4">
                  <div className="space-y-1.5">
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#C9A64A] tabular-nums">
                      {product.volumeLabel} · {product.origin[locale]}
                    </p>
                    <h3 className="font-serif text-xl text-[#F3EBDD] leading-snug">
                      {product.name[locale]}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#E9E1CD]/68 line-clamp-2">
                      {product.shortDesc[locale]}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => navigate('product', product.id)}
                      className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.12em] text-[#DDBB67] border-b border-[#C9A64A]/60 pb-0.5 hover:text-[#F3EBDD] transition-colors cursor-pointer"
                    >
                      {t.collection.viewProduct}
                      <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        document
                          .getElementById('contact-section')
                          ?.scrollIntoView({ behavior: 'smooth' })
                      }
                      className="text-[11px] uppercase tracking-[0.12em] text-[#E9E1CD]/75 hover:text-[#DDBB67] transition-colors cursor-pointer"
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

      {/* From Olive Grove to Bottle (snap-scroll on mobile) */}
      <section id="process-section" className="relative z-20 bg-[#F3EBDD] text-[#211F08] py-16 sm:py-22 lg:py-28 px-5 sm:px-6">
        <div className="max-w-[1360px] mx-auto space-y-8 sm:space-y-14">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs uppercase tracking-[0.22em] text-[#52583A]">
              {t.process.kicker}
            </p>
            <h2 className="font-serif text-[clamp(1.85rem,3.6vw,3.1rem)] leading-tight text-[#211F08]">
              {t.process.headline}
            </h2>
            <p className="text-sm text-[#34351B]/80 leading-relaxed">
              {t.process.subtitle}
            </p>
          </div>

          <div className="flex overflow-x-auto snap-x snap-mandatory gap-7 -mx-5 px-5 pb-2 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-5 md:gap-8">
            {t.process.steps.map((step) => (
              <div
                key={step.num}
                className="shrink-0 w-[74vw] max-w-[280px] md:w-auto md:max-w-none snap-center border-t border-[#34351B]/25 pt-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3.5">
                  <p className="font-serif text-3xl text-[#9a7d33] tabular-nums">{step.num}</p>
                  <h3 className="font-serif text-2xl text-[#211F08]">{step.title}</h3>
                  <p className="text-[13px] leading-[1.8] text-[#34351B]/82">{step.desc}</p>
                </div>
                <div className="w-8 h-px bg-[#C9A64A]" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality & Authenticity Transparency Ledger */}
      <section className="relative z-20 bg-[#211F08] text-[#E9E1CD] py-24 px-6 border-t border-[#C9A64A]/15">
        <div className="max-w-[1360px] mx-auto space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs uppercase tracking-[0.22em] text-[#C9A64A]">
              {t.quality.kicker}
            </p>
            <h2 className="font-serif text-[clamp(1.9rem,3.4vw,2.8rem)] text-[#F3EBDD]">
              {t.quality.headline}
            </h2>
            <p className="text-sm text-[#E9E1CD]/70 leading-relaxed">
              {t.quality.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-[#E9E1CD]/15">
            {t.quality.items.map((item, idx) => (
              <div
                key={item.title}
                className={`py-8 border-b border-[#E9E1CD]/15 flex items-start justify-between gap-6 ${
                  idx % 2 === 0 ? 'md:pe-10' : 'md:ps-10 md:border-s'
                }`}
              >
                <div className="space-y-2 max-w-md">
                  <h3 className="font-serif text-2xl text-[#F3EBDD]">{item.title}</h3>
                  <p className="text-sm text-[#E9E1CD]/68 leading-relaxed">{item.desc}</p>
                </div>
                <div className="text-end shrink-0">
                  <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.1em] text-[#C9A64A]">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SAVOIR-FAIRE, QUALITÉ & DURABILITÉ (grouped together!) */}
      <OliziaWorldSection group="sustainability" />

      {/* 5. SAVEURS, PROFILS DE GOÛT, RECETTES & JOURNAL (grouped together!) */}
      <OliziaWorldSection group="flavors" />

      {/* 6. CONTACT & DEVIS EXPORT (prices & quantities by email) */}
      <OliziaWorldSection group="contact" />

      {/* International Distribution Banner */}
      <section className="relative z-20 bg-[#161509] text-[#E9E1CD] py-24 px-6 border-t border-[#C9A64A]/20">
        <div className="max-w-[1180px] mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-10">
          <div className="space-y-5 max-w-2xl">
            <p className="text-xs uppercase tracking-[0.22em] text-[#C9A64A] inline-flex items-center gap-2">
              <Globe2 className="w-3.5 h-3.5" />
              {t.b2b.kicker}
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.8vw,3.2rem)] leading-tight text-[#F3EBDD]">
              {t.b2b.headline}
            </h2>
            <p className="text-sm sm:text-base text-[#E9E1CD]/72 leading-relaxed">
              {t.b2b.subtitle}
            </p>
            <p className="text-xs text-[#E9E1CD]/55 tracking-[0.04em]">
              {t.b2b.targets.join(' · ')}
            </p>
          </div>
          <div className="shrink-0 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => navigate('distribution')}
              className="w-full sm:w-auto min-h-[48px] px-8 py-4 bg-[#C9A64A] text-[#161509] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#DDBB67] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.b2b.ctaButton}
            </button>
          </div>
        </div>
      </section>

      {/* Customer Testimonials — Strictly Verified Only */}
      <section className="relative z-20 bg-[#F3EBDD] text-[#211F08] py-16 sm:py-20 px-5 sm:px-6">
        <div className="max-w-[1180px] mx-auto space-y-10">
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <p className="text-xs uppercase tracking-[0.22em] text-[#52583A]">
              {t.reviews.kicker}
            </p>
            <h2 className="font-serif text-[clamp(1.8rem,3vw,2.6rem)] text-[#211F08]">
              {t.reviews.headline}
            </h2>
            <p className="text-sm text-[#34351B]/75">{t.reviews.subtitle}</p>
          </div>

          {publishedReviews.length === 0 ? (
            <div className="max-w-xl mx-auto text-center border-y border-[#34351B]/20 py-9 px-2 space-y-3">
              <p className="font-serif text-2xl text-[#211F08]">{t.reviews.emptyTitle}</p>
              <p className="text-sm text-[#52583A] leading-relaxed">
                Les témoignages vérifiés de nos partenaires et clients internationaux seront publiés ici prochainement.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {publishedReviews.map((rev) => (
                <blockquote
                  key={rev.id}
                  className="border-t border-[#34351B]/20 pt-6 space-y-4"
                >
                  <p className="font-serif italic text-xl leading-relaxed text-[#211F08]">
                    “{rev.comment[locale]}”
                  </p>
                  <footer className="text-xs text-[#52583A] space-y-0.5">
                    <p className="font-semibold text-[#211F08] inline-flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#52583A]" />
                      {rev.author}
                    </p>
                    <p>
                      {rev.role} · {rev.location}
                    </p>
                  </footer>
                </blockquote>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Final Luxury Conversion Closing */}
      <section className="relative z-20 bg-[#14130b] text-[#E9E1CD] py-18 sm:py-24 lg:py-32 px-5 sm:px-6 border-t border-[#C9A64A]/20">
        <div className="max-w-[780px] mx-auto text-center space-y-7 flex flex-col items-center">
          <OliziaLogo variant="full" height={104} />
          <p className="text-xs uppercase tracking-[0.22em] text-[#C9A64A]">
            {t.finalCta.kicker}
          </p>
          <h2 className="font-serif text-[clamp(1.9rem,4vw,3.4rem)] leading-[1.1] text-[#F3EBDD]">
            {t.finalCta.headline}
          </h2>
          <p className="text-sm sm:text-base text-[#E9E1CD]/72 max-w-lg leading-relaxed">
            {t.finalCta.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-4 pt-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => navigate('collection')}
              className="w-full sm:w-auto min-h-[48px] px-8 py-4 bg-[#C9A64A] text-[#161509] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#DDBB67] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.finalCta.primary}
            </button>
            <button
              type="button"
              onClick={() => navigate('distribution')}
              className="w-full sm:w-auto min-h-[48px] px-8 py-4 border border-[#C9A64A]/45 text-[#E9E1CD] text-xs uppercase tracking-[0.14em] hover:border-[#DDBB67] hover:text-[#DDBB67] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.finalCta.secondary}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
