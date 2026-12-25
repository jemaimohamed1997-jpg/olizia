import { FormEvent, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChefHat,
  Clock,
  Cpu,
  Droplets,
  FlaskConical,
  Leaf,
  Mail,
  MapPin,
  Send,
  Sprout,
  Users,
  Warehouse,
  X,
} from 'lucide-react';
import {
  JOURNAL_ARTICLES,
  JournalArticle,
  RECIPES,
  RecipeItem,
  SUSTAINABILITY_PILLARS,
  TASTE_PROFILES,
} from '../data/editorialData';
import { useStore } from '../context/StoreContext';
import { HuilerieEmblem } from './HuilerieEmblem';

export const HUILERIE_JEMAI_FB = 'https://www.facebook.com/huilerie.jemai';

function FacebookIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
    </svg>
  );
}

const HERITAGE_PHOTOS = [
  {
    src: '/assets/aistudio/Gemini_Generated_Image_2c1952f509a0920f_60a47761.jpeg',
    alt: 'Agriculteur tunisien de Gabès tenant des olives fraîchement récoltées à la main',
    caption: 'La transmission',
    sub: 'Un geste transmis de génération en génération depuis 1720.',
    position: 'object-top',
  },
  {
    src: '/assets/aistudio/Gemini_Generated_Image_076b67c495a22279_f04171d7.jpeg',
    alt: 'Récolte traditionnelle des olives en famille dans les oliveraies',
    caption: 'La récolte à la main',
    sub: 'Les familles unissent patience, soin et amour de la terre.',
    position: 'object-center',
  },
  {
    src: '/assets/aistudio/Gemini_Generated_Image_a8d575357f727ab3_01180664.jpeg',
    alt: 'Trois générations réunies sous l’olivier pour trier et transporter la récolte',
    caption: 'Générations réunies',
    sub: 'De l’arbre jusqu’au sac de jute, chaque olive compte.',
    position: 'object-center',
  },
];

export type OliziaWorldGroup =
  | 'all'
  | 'farmers'
  | 'huilerie'
  | 'sustainability'
  | 'flavors'
  | 'contact';

export function OliziaWorldSection({ group = 'all' }: { group?: OliziaWorldGroup }) {
  const { navigate } = useStore();
  const [lightboxPhoto, setLightboxPhoto] = useState<(typeof HERITAGE_PHOTOS)[number] | null>(null);

  // #3 Recipe filters & detail modal
  const [recipeFilter, setRecipeFilter] = useState<'all' | 'entrees' | 'plats' | 'desserts'>('all');
  const [activeRecipe, setActiveRecipe] = useState<RecipeItem | null>(null);

  // #5 Journal reader modal
  const [activeArticle, setActiveArticle] = useState<JournalArticle | null>(null);

  // #2 Farmer appreciation message preview (design only)
  const [farmerMsg, setFarmerMsg] = useState('');
  const [farmerName, setFarmerName] = useState('');
  const [farmerSent, setFarmerSent] = useState(false);

  // #8 Professional Contact Box (design only — user will specify delivery destination later)
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    country: '',
    message: '',
  });
  const [contactSent, setContactSent] = useState(false);

  const visibleRecipes = RECIPES.filter((r) =>
    recipeFilter === 'all' ? true : r.category === recipeFilter
  );

  const handleFarmerSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!farmerMsg.trim()) return;
    setFarmerSent(true);
    setFarmerMsg('');
    setFarmerName('');
  };

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.email.trim() || !contactForm.message.trim()) {
      return;
    }
    setContactSent(true);
  };

  const showFlavors = group === 'all' || group === 'flavors';
  const showFarmers = group === 'all' || group === 'farmers';
  const showHuilerie = group === 'all' || group === 'huilerie';
  const showSustainability = group === 'all' || group === 'sustainability';
  const showContact = group === 'all' || group === 'contact';

  return (
    <div className="relative z-20">
      {/* ================================================================= */}
      {/* #6 PROFILS DE GOÛT & GAMMES (Available vs Upcoming Editions)      */}
      {/* ================================================================= */}
      {showFlavors && (
      <section
        id="profiles-section"
        dir="ltr"
        className="bg-[#12110a] text-[#E9E1CD] py-16 sm:py-20 lg:py-24 px-5 sm:px-6 border-t border-[#C9A64A]/18"
      >
        <div className="max-w-[1360px] mx-auto space-y-8 sm:space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs uppercase tracking-[0.22em] text-[#C9A64A]">
                Profils & Gammes
              </p>
              <h2 className="font-serif text-[clamp(1.85rem,3.6vw,3.1rem)] leading-tight text-[#F3EBDD]">
                Des expressions pensées pour chaque table.
              </h2>
              <p className="text-sm text-[#E9E1CD]/72 leading-relaxed">
                Découvrez l’édition signature actuellement présentée ainsi que les déclinaisons sensorielles et coffrets en préparation pour les marchés internationaux.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('collection')}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#DDBB67] border-b border-[#C9A64A] pb-1 hover:text-[#F3EBDD] transition-colors self-start md:self-auto cursor-pointer whitespace-nowrap"
            >
              Voir les formats disponibles
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <p className="md:hidden text-[10.5px] uppercase tracking-[0.18em] text-[#C9A64A]/80">
            Glisser pour comparer →
          </p>

          <div className="flex overflow-x-auto snap-x snap-mandatory gap-7 -mx-5 px-5 pb-2 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-x-10 md:gap-y-12">
            {TASTE_PROFILES.map((profile) => (
              <div
                key={profile.id}
                className="shrink-0 w-[82vw] max-w-[320px] md:w-auto md:max-w-none snap-center border-t border-[#C9A64A]/28 pt-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`text-[10.5px] uppercase tracking-[0.16em] ${
                        profile.status === 'available'
                          ? 'text-[#DDBB67] font-semibold'
                          : 'text-[#E9E1CD]/48'
                      }`}
                    >
                      {profile.statusLabel}
                    </span>
                    <div
                      className="flex items-center gap-1"
                      aria-label={`Intensité ${profile.intensityLabel}`}
                    >
                      {[1, 2, 3].map((dot) => (
                        <span
                          key={dot}
                          className={`w-1.5 h-1.5 rounded-full ${
                            dot <= profile.intensity ? 'bg-[#C9A64A]' : 'bg-[#E9E1CD]/18'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <h3 className="font-serif text-2xl text-[#F3EBDD]">{profile.title}</h3>
                  <p className="text-[11px] uppercase tracking-[0.12em] text-[#C9A64A]/85">
                    {profile.subtitle}
                  </p>
                  <p className="text-xs leading-[1.8] text-[#E9E1CD]/72 pt-1">{profile.notes}</p>
                </div>

                <div className="pt-4 border-t border-[#E9E1CD]/10 flex items-end justify-between gap-4">
                  <p className="text-[11.5px] text-[#E9E1CD]/55 leading-snug">
                    <span className="text-[#C9A64A]/90">Accords :</span> {profile.pairing}
                  </p>
                  <span className="text-[10.5px] uppercase tracking-[0.12em] text-[#E9E1CD]/50 shrink-0">
                    {profile.intensityLabel}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* ================================================================= */}
      {/* #2 NOS AGRICULTEURS & LES FAMILLES DE GABÈS                       */}
      {/* ================================================================= */}
      {showFarmers && (
      <section
        id="farmers-section"
        dir="ltr"
        className="bg-[#1b1a0e] text-[#E9E1CD] py-16 sm:py-20 lg:py-24 px-5 sm:px-6 border-t border-[#C9A64A]/18"
      >
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs uppercase tracking-[0.22em] text-[#C9A64A] inline-flex items-center gap-2">
              <Users className="w-3.5 h-3.5" />
              Nos Agriculteurs · Gabès depuis 1720
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.1] text-[#F3EBDD]">
              Les familles qui veillent sur l’olivier depuis plus de trois siècles.
            </h2>
            <p className="text-[15px] leading-[1.85] text-[#E9E1CD]/78 max-w-2xl">
              Derrière chaque flacon d’OLIZIA vivent les gestes patients des familles de Gabès. De la taille hivernale à la cueillette automnale, les générations unissent leur attachement à la terre, leur exigence et leur esprit de partage.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-5 border-t border-[#C9A64A]/20">
              <div className="space-y-1.5">
                <p className="font-serif text-3xl text-[#DDBB67] tabular-nums">1720</p>
                <p className="text-xs text-[#E9E1CD]/68 leading-relaxed">
                  Année fondatrice des premiers oliviers plantés par notre ancêtre à Gabès.
                </p>
              </div>
              <div className="space-y-1.5">
                <p className="font-serif text-3xl text-[#DDBB67]">Savoir-Faire</p>
                <p className="text-xs text-[#E9E1CD]/68 leading-relaxed">
                  Transmission familiale directe des traditions culturales de saison en saison.
                </p>
              </div>
              <div className="space-y-1.5">
                <p className="font-serif text-3xl text-[#DDBB67]">5 Continents</p>
                <p className="text-xs text-[#E9E1CD]/68 leading-relaxed">
                  Une ambition internationale fidèle aux racines tunisiennes.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-s border-[#C9A64A]/22 pt-8 lg:pt-0 lg:ps-10 space-y-5">
            <div className="space-y-1.5">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#C9A64A]">
                Mot aux producteurs
              </p>
              <h3 className="font-serif text-2xl text-[#F3EBDD]">
                Laisser un message aux familles de Gabès
              </h3>
              <p className="text-xs text-[#E9E1CD]/62 leading-relaxed">
                Un espace convivial dédié aux retours et encouragements de nos clients à travers le monde.
              </p>
            </div>

            {farmerSent ? (
              <div className="border-t border-[#C9A64A]/35 pt-4 space-y-3">
                <div className="flex items-center gap-2 text-[#DDBB67] text-sm font-medium">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  Merci pour votre mot chaleureux.
                </div>
                <p className="text-xs text-[#E9E1CD]/68 leading-relaxed">
                  Aperçu visuel prêt : la destination d’envoi des messages sera connectée prochainement.
                </p>
                <button
                  type="button"
                  onClick={() => setFarmerSent(false)}
                  className="text-[11px] uppercase tracking-[0.14em] text-[#DDBB67] border-b border-[#C9A64A] pb-0.5 cursor-pointer"
                >
                  Écrire un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={handleFarmerSubmit} className="space-y-4">
                <input
                  type="text"
                  value={farmerName}
                  onChange={(e) => setFarmerName(e.target.value)}
                  placeholder="Votre prénom ou ville (optionnel)"
                  className="w-full bg-transparent border-0 border-b border-[#E9E1CD]/25 px-0 py-3 text-base sm:text-sm text-[#F3EBDD] placeholder:text-[#E9E1CD]/38 focus:outline-none focus:border-[#C9A64A] transition-colors"
                />
                <textarea
                  required
                  rows={3}
                  value={farmerMsg}
                  onChange={(e) => setFarmerMsg(e.target.value)}
                  placeholder="Partagez un mot d’appréciation pour nos agriculteurs..."
                  className="w-full bg-transparent border-0 border-b border-[#E9E1CD]/25 px-0 py-3 text-base sm:text-sm text-[#F3EBDD] placeholder:text-[#E9E1CD]/38 focus:outline-none focus:border-[#C9A64A] resize-none transition-colors"
                />
                <button
                  type="submit"
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3 bg-[#C9A64A] text-[#161509] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#DDBB67] transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  Envoyer le message
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Seamless feathered Gabès harvest editorial triptych (zero boxy frames) */}
        <div className="max-w-[1360px] mx-auto mt-16 pt-12 border-t border-[#C9A64A]/15 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#C9A64A]">
              En images · Au cœur des oliveraies de Gabès
            </p>
            <p className="text-[11px] text-[#E9E1CD]/48">
              Cliquez sur une photographie pour l’agrandir
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Left Tall Portrait — feathered seamlessly straight into #1b1a0e */}
            <figure className="lg:col-span-5 group flex flex-col gap-2">
              <button
                type="button"
                onClick={() => setLightboxPhoto(HERITAGE_PHOTOS[0])}
                className="relative w-full aspect-[3/4] overflow-hidden cursor-pointer text-start focus:outline-none"
              >
                <div
                  className="w-full h-full"
                  style={{
                    WebkitMaskImage:
                      'radial-gradient(ellipse 84% 84% at 50% 48%, #000 54%, transparent 100%)',
                    maskImage:
                      'radial-gradient(ellipse 84% 84% at 50% 48%, #000 54%, transparent 100%)',
                  }}
                >
                  <img
                    src={HERITAGE_PHOTOS[0].src}
                    alt={HERITAGE_PHOTOS[0].alt}
                    className={`w-full h-full object-cover ${HERITAGE_PHOTOS[0].position} brightness-[0.93] contrast-[1.06] saturate-[0.88] transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
                    referrerPolicy="no-referrer"
                  />
                </div>
                {/* Soft edge fade vignette reinforcing organic blend into #1b1a0e */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_48%,#1b1a0e_98%)] pointer-events-none" />
              </button>
              <figcaption className="px-2 space-y-0.5 text-center">
                <p className="font-serif italic text-xl text-[#F3EBDD]">
                  {HERITAGE_PHOTOS[0].caption}
                </p>
                <p className="text-xs text-[#E9E1CD]/68 leading-relaxed">
                  {HERITAGE_PHOTOS[0].sub}
                </p>
              </figcaption>
            </figure>

            {/* Right Harvest Scenes — tight 2-column side-by-side on mobile, stacked on desktop */}
            <div className="lg:col-span-7 grid grid-cols-2 lg:flex lg:flex-col gap-3 sm:gap-5 lg:gap-8">
              {[HERITAGE_PHOTOS[1], HERITAGE_PHOTOS[2]].map((photo) => (
                <figure key={photo.src} className="group flex flex-col gap-1.5 sm:gap-2">
                  <button
                    type="button"
                    onClick={() => setLightboxPhoto(photo)}
                    className="relative w-full aspect-[4/3] lg:aspect-[16/10] overflow-hidden cursor-pointer text-start focus:outline-none"
                  >
                    <div
                      className="w-full h-full"
                      style={{
                        WebkitMaskImage:
                          'radial-gradient(ellipse 86% 82% at 50% 50%, #000 52%, transparent 100%)',
                        maskImage:
                          'radial-gradient(ellipse 86% 82% at 50% 50%, #000 52%, transparent 100%)',
                      }}
                    >
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        className={`w-full h-full object-cover ${photo.position} brightness-[0.93] contrast-[1.06] saturate-[0.88] transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_48%,#1b1a0e_98%)] pointer-events-none" />
                  </button>
                  <figcaption className="px-1 sm:px-2 flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5 sm:gap-1">
                    <p className="font-serif italic text-base sm:text-xl text-[#F3EBDD] leading-snug">{photo.caption}</p>
                    <p className="hidden sm:block text-xs text-[#E9E1CD]/66">{photo.sub}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>
      )}

      {/* ================================================================= */}
      {/* NOTRE HUILERIE : معصرة الجماعي · HUILERIE JEMAI                   */}
      {/* ================================================================= */}
      {showHuilerie && (
      <section
        id="huilerie-section"
        dir="ltr"
        className="bg-[#12110a] text-[#E9E1CD] py-16 sm:py-20 lg:py-24 px-5 sm:px-6 border-t border-[#C9A64A]/22 overflow-x-clip"
      >
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Official Huilerie Jemai Emblem stamped directly on dark obsidian page (zero box!) */}
          <div className="lg:col-span-5 flex flex-col items-center relative">
            <div
              className="pointer-events-none absolute w-[260px] h-[260px] sm:w-[360px] sm:h-[360px] rounded-full opacity-25 blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(201,166,74,0.38) 0%, rgba(18,17,10,0) 70%)',
              }}
              aria-hidden="true"
            />
            <div className="relative z-10 w-full max-w-[250px] sm:max-w-[320px] lg:max-w-[360px] flex items-center justify-center py-2 sm:py-4">
              <HuilerieEmblem size={360} className="w-full h-auto" />
            </div>
            <p className="relative z-10 text-[11px] uppercase tracking-[0.22em] text-[#C9A64A]/85 mt-2 sm:mt-3 text-center">
              Huilerie Jemai · معصرة الجماعي
            </p>
          </div>

          {/* Prestigious editorial description & 4 modern pillars + Facebook link */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs uppercase tracking-[0.22em] text-[#C9A64A]">
              Notre Huilerie · Gabès · 2026
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.1] text-[#F3EBDD]">
              HUILERIE JEMAI – Le savoir-faire au service de l’excellence
            </h2>

            <p className="text-[15px] sm:text-[15.5px] leading-[1.88] text-[#E9E1CD]/82">
              Chaque bouteille d’OLIZIA renferme une huile d’olive extraite exclusivement au sein de <strong className="text-[#DDBB67] font-semibold">HUILERIE JEMAI</strong>, notre huilerie qui a ouvert ses portes en 2026 à Gabès. Équipée de machines de dernière génération et d’installations modernes, notre huilerie repose sur un procédé d’extraction à froid qui permet de préserver au mieux les qualités naturelles, les arômes et les caractéristiques de l’huile d’olive. Notre équipe, composée de professionnels expérimentés et passionnés, partage une même ambition : valoriser la richesse des olives de notre région et offrir une huile d&apos;une qualité remarquable. Pour garantir cette exigence, nous disposons également d’un laboratoire dédié au contrôle et au suivi de la qualité à différentes étapes de la production. De la réception des olives jusqu’à l’extraction et au conditionnement, chaque étape fait l’objet d’une attention particulière, dans le respect des bonnes pratiques de production et des exigences de qualité. Plus qu’une huilerie moderne, HUILERIE JEMAI est un projet porté par une équipe qui croit au potentiel de son terroir et qui œuvre chaque jour pour faire reconnaître la qualité de l’huile d’olive de Gabès au-delà des frontières. C’est dans cette même vision que nous avons créé OLIZIA : unir notre héritage, notre expertise et les technologies modernes pour faire voyager l’excellence tunisienne vers les marchés du monde entier.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 pt-4">
              {[
                {
                  icon: Droplets,
                  title: 'Extraction à froid',
                  desc: 'Préservation intégrale des arômes, de la fraîcheur et des qualités naturelles.',
                },
                {
                  icon: Warehouse,
                  title: 'Stockage grande capacité',
                  desc: 'Conservation soignée de grands volumes d’huile à l’abri de la lumière et de l’air.',
                },
                {
                  icon: FlaskConical,
                  title: 'Laboratoire intégré',
                  desc: 'Contrôle qualité rigoureux et suivi continu pour chaque production.',
                },
                {
                  icon: Cpu,
                  title: 'Technologies de pointe',
                  desc: 'Installations modernes assurant précision, hygiène et régularité exemplaire.',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="border-t border-[#C9A64A]/24 pt-4 flex items-start gap-3.5"
                >
                  <item.icon className="w-4 h-4 text-[#C9A64A] mt-1 shrink-0" />
                  <div className="space-y-1">
                    <h3 className="font-serif text-xl text-[#F3EBDD] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-[13px] text-[#E9E1CD]/72 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-3 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <a
                href={HUILERIE_JEMAI_FB}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#C9A64A] text-[#161509] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#DDBB67] transition-colors whitespace-nowrap"
              >
                <FacebookIcon className="w-4 h-4 shrink-0" />
                Visiter Huilerie Jemai sur Facebook
              </a>
              <span className="text-xs text-[#E9E1CD]/50 text-center sm:text-start">
                facebook.com/huilerie.jemai
              </span>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* ================================================================= */}
      {/* #4 DURABILITÉ & ENGAGEMENT ZÉRO DÉCHET                            */}
      {/* ================================================================= */}
      {showSustainability && (
      <section
        id="sustainability-section"
        dir="ltr"
        className="bg-[#EFE7D6] text-[#211F08] py-16 sm:py-20 lg:py-24 px-5 sm:px-6"
      >
        <div className="max-w-[1360px] mx-auto space-y-8 sm:space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs uppercase tracking-[0.22em] text-[#52583A] inline-flex items-center gap-2">
              <Leaf className="w-3.5 h-3.5" />
              Durabilité & Engagement
            </p>
            <h2 className="font-serif text-[clamp(1.85rem,3.6vw,3.1rem)] leading-tight text-[#211F08]">
              Honorer la terre qui nous nourrit depuis 1720.
            </h2>
            <p className="text-sm text-[#34351B]/82 leading-relaxed">
              Une démarche pragmatique et transparente alliant emballages responsables, respect des ressources de Gabès et feuille de route zéro déchet autour des sous-produits de l’olive.
            </p>
          </div>

          <div className="flex overflow-x-auto snap-x snap-mandatory gap-7 -mx-5 px-5 pb-2 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-10">
            {SUSTAINABILITY_PILLARS.map((pillar) => (
              <div
                key={pillar.num}
                className="shrink-0 w-[78vw] max-w-[290px] md:w-auto md:max-w-none snap-center border-t border-[#34351B]/28 pt-6 flex flex-col justify-between gap-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-3xl text-[#9a7d33] tabular-nums">
                      {pillar.num}
                    </span>
                    <Sprout className="w-4 h-4 text-[#52583A]" />
                  </div>
                  <h3 className="font-serif text-2xl text-[#211F08] leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-xs leading-[1.8] text-[#34351B]/82">{pillar.desc}</p>
                </div>
                <p className="text-[10.5px] uppercase tracking-[0.16em] text-[#52583A] border-t border-[#34351B]/15 pt-3">
                  {pillar.tag}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* ================================================================= */}
      {/* #3 RECETTES & ACCORDS MÉDITERRANÉENS                              */}
      {/* ================================================================= */}
      {showFlavors && (
      <section
        id="recipes-section"
        dir="ltr"
        className="bg-[#161509] text-[#E9E1CD] py-16 sm:py-20 lg:py-24 px-5 sm:px-6 border-t border-[#C9A64A]/20"
      >
        <div className="max-w-[1360px] mx-auto space-y-8 sm:space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs uppercase tracking-[0.22em] text-[#C9A64A] inline-flex items-center gap-2">
                <ChefHat className="w-3.5 h-3.5" />
                Recettes & Accords
              </p>
              <h2 className="font-serif text-[clamp(1.85rem,3.6vw,3rem)] leading-tight text-[#F3EBDD]">
                L’art de cuisiner avec OLIZIA.
              </h2>
              <p className="text-sm text-[#E9E1CD]/72 leading-relaxed">
                Des créations méditerranéennes simples et raffinées, des entrées lumineuses jusqu’aux desserts surprenants à l’huile d’olive vierge extra.
              </p>
            </div>

            <div className="flex overflow-x-auto max-w-full items-center border border-[#C9A64A]/25 p-1 self-start">
              {(
                [
                  ['all', 'Toutes'],
                  ['entrees', 'Entrées & Salades'],
                  ['plats', 'Plats'],
                  ['desserts', 'Desserts'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setRecipeFilter(key)}
                  className={`px-4 py-2 text-xs tracking-[0.06em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    recipeFilter === key
                      ? 'bg-[#C9A64A] text-[#161509] font-semibold'
                      : 'text-[#E9E1CD]/75 hover:text-[#E9E1CD]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex overflow-x-auto snap-x snap-mandatory gap-7 -mx-5 px-5 pb-2 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-x-10 md:gap-y-12">
            {visibleRecipes.map((recipe) => (
              <article
                key={recipe.id}
                className="group shrink-0 w-[82vw] max-w-[320px] md:w-auto md:max-w-none snap-center border-t border-[#C9A64A]/28 pt-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.12em] text-[#C9A64A]">
                    <span>{recipe.categoryLabel}</span>
                    <span className="inline-flex items-center gap-1 text-[#E9E1CD]/55">
                      <Clock className="w-3 h-3" />
                      {recipe.time}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl text-[#F3EBDD] leading-snug group-hover:text-[#DDBB67] transition-colors">
                    {recipe.title}
                  </h3>
                  <p className="text-xs leading-[1.8] text-[#E9E1CD]/70">{recipe.excerpt}</p>
                </div>

                <div className="pt-4 border-t border-[#E9E1CD]/10 flex items-center justify-between gap-3">
                  <span className="text-[11px] text-[#E9E1CD]/50">
                    {recipe.season} · {recipe.diet}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveRecipe(recipe)}
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.12em] text-[#DDBB67] hover:text-[#F3EBDD] transition-colors shrink-0 cursor-pointer"
                  >
                    Découvrir
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* ================================================================= */}
      {/* #5 JOURNAL / BIENFAITS & GUIDE DE DÉGUSTATION                     */}
      {/* ================================================================= */}
      {showFlavors && (
      <section
        id="journal-section"
        dir="ltr"
        className="bg-[#F3EBDD] text-[#211F08] py-16 sm:py-20 lg:py-24 px-5 sm:px-6"
      >
        <div className="max-w-[1360px] mx-auto space-y-10 sm:space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs uppercase tracking-[0.22em] text-[#52583A] inline-flex items-center gap-2">
              <BookOpen className="w-3.5 h-3.5" />
              Le Journal & Guide de Dégustation
            </p>
            <h2 className="font-serif text-[clamp(1.85rem,3.6vw,3rem)] leading-tight text-[#211F08]">
              Culture oléicole, bienfaits et secrets de dégustation.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-[#34351B]/20">
            {JOURNAL_ARTICLES.map((article, idx) => (
              <article
                key={article.id}
                className={`py-7 sm:py-8 border-b border-[#34351B]/20 flex flex-col justify-between gap-5 ${
                  idx % 2 === 0 ? 'md:pe-10' : 'md:ps-10 md:border-s'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-[#9a7d33]">
                    <span>{article.tag}</span>
                    <span className="text-[#52583A]">{article.readTime} de lecture</span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-[26px] text-[#211F08] leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-sm text-[#34351B]/80 leading-relaxed">{article.excerpt}</p>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#211F08] border-b border-[#C9A64A] pb-0.5 hover:text-[#9a7d33] transition-colors cursor-pointer"
                  >
                    Lire l’article
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* ================================================================= */}
      {/* #8 PROFESSIONAL CONTACT BOX (Design-ready, destination pending)   */}
      {/* ================================================================= */}
      {showContact && (
      <section
        id="contact-section"
        dir="ltr"
        className="bg-[#12110a] text-[#E9E1CD] py-16 sm:py-20 lg:py-24 px-5 sm:px-6 border-t border-[#C9A64A]/22"
      >
        <div className="max-w-[1180px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs uppercase tracking-[0.22em] text-[#C9A64A] inline-flex items-center gap-2">
              <Mail className="w-3.5 h-3.5" />
              Contact Direct & Export
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.1] text-[#F3EBDD]">
              Écrivez à la Maison OLIZIA.
            </h2>
            <p className="text-sm sm:text-[15px] leading-[1.82] text-[#E9E1CD]/74">
              Une question sur nos éditions, un souhait de distribution internationale ou une recherche de point de vente dans votre pays ? Envoyez-nous un message directement via ce formulaire.
            </p>

            <div className="space-y-4 pt-4 border-t border-[#C9A64A]/18 text-sm text-[#E9E1CD]/75">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C9A64A] mt-0.5 shrink-0" />
                <div>
                  <p className="text-[#F3EBDD] font-medium">Origine</p>
                  <p className="text-xs text-[#E9E1CD]/60">Gabès, Tunisie · Héritage depuis 1720</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#C9A64A] mt-0.5 shrink-0" />
                <div>
                  <p className="text-[#F3EBDD] font-medium">Relations Internationales</p>
                  <p className="text-xs text-[#E9E1CD]/60">
                    Destination de réception prête à être configurée
                  </p>
                </div>
              </div>
              <div className="pt-2">
                <a
                  href={HUILERIE_JEMAI_FB}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-4 py-2.5 border border-[#C9A64A]/40 text-[#DDBB67] text-xs uppercase tracking-[0.12em] hover:bg-[#C9A64A] hover:text-[#161509] transition-colors"
                >
                  <FacebookIcon className="w-4 h-4" />
                  Facebook · Huilerie Jemai
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 border-t lg:border-t-0 lg:border-s border-[#C9A64A]/25 pt-8 lg:pt-0 lg:ps-12">
            {contactSent ? (
              <div className="py-10 space-y-4">
                <CheckCircle2 className="w-9 h-9 text-[#DDBB67]" />
                <h3 className="font-serif text-3xl text-[#F3EBDD]">Message bien saisi</h3>
                <p className="text-sm text-[#E9E1CD]/74 max-w-md leading-relaxed">
                  Merci <span className="text-[#DDBB67]">{contactForm.name}</span>. Ce formulaire est actuellement en aperçu design : dès que vous indiquerez la destination d’envoi (email, WhatsApp ou serveur), vos messages y seront transmis directement.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setContactSent(false);
                      setContactForm({ name: '', email: '', country: '', message: '' });
                    }}
                    className="px-6 py-2.5 border border-[#C9A64A]/50 text-[#DDBB67] text-xs uppercase tracking-[0.14em] hover:bg-[#C9A64A] hover:text-[#161509] transition-colors cursor-pointer"
                  >
                    Nouveau message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="olizia-contact-name"
                      className="block text-[11px] uppercase tracking-[0.16em] text-[#C9A64A]"
                    >
                      Nom complet
                    </label>
                    <input
                      id="olizia-contact-name"
                      type="text"
                      required
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      placeholder="Votre nom"
                      className="w-full bg-transparent border-0 border-b border-[#E9E1CD]/26 px-0 py-3 text-base sm:text-sm text-[#F3EBDD] placeholder:text-[#E9E1CD]/35 focus:outline-none focus:border-[#C9A64A] transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="olizia-contact-email"
                      className="block text-[11px] uppercase tracking-[0.16em] text-[#C9A64A]"
                    >
                      Email
                    </label>
                    <input
                      id="olizia-contact-email"
                      type="email"
                      required
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      placeholder="nom@exemple.com"
                      className="w-full bg-transparent border-0 border-b border-[#E9E1CD]/26 px-0 py-3 text-base sm:text-sm text-[#F3EBDD] placeholder:text-[#E9E1CD]/35 focus:outline-none focus:border-[#C9A64A] transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="olizia-contact-country"
                    className="block text-[11px] uppercase tracking-[0.16em] text-[#C9A64A]"
                  >
                    Pays
                  </label>
                  <input
                    id="olizia-contact-country"
                    type="text"
                    required
                    value={contactForm.country}
                    onChange={(e) => setContactForm({ ...contactForm, country: e.target.value })}
                    placeholder="France, Tunisie, Royaume-Uni, Canada, Émirats..."
                    className="w-full bg-transparent border-0 border-b border-[#E9E1CD]/26 px-0 py-3 text-base sm:text-sm text-[#F3EBDD] placeholder:text-[#E9E1CD]/35 focus:outline-none focus:border-[#C9A64A] transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="olizia-contact-message"
                    className="block text-[11px] uppercase tracking-[0.16em] text-[#C9A64A]"
                  >
                    Message
                  </label>
                  <textarea
                    id="olizia-contact-message"
                    required
                    rows={4}
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    placeholder="Écrivez votre message (commande, point de vente, partenariat ou question)..."
                    className="w-full bg-transparent border-0 border-b border-[#E9E1CD]/26 px-0 py-3 text-base sm:text-sm text-[#F3EBDD] placeholder:text-[#E9E1CD]/35 focus:outline-none focus:border-[#C9A64A] transition-colors resize-none"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <p className="text-[11px] text-[#E9E1CD]/45 leading-snug">
                    Aperçu design · Connexion d’envoi à finaliser selon votre choix.
                  </p>
                  <button
                    type="submit"
                    className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#C9A64A] text-[#161509] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#DDBB67] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Envoyer le message
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
      )}

      {/* ================================================================= */}
      {/* RECIPE DETAIL MODAL                                               */}
      {/* ================================================================= */}
      {activeRecipe && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setActiveRecipe(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeRecipe.title}
        >
          <div
            className="bg-[#16150b] text-[#E9E1CD] border-t sm:border border-[#C9A64A]/35 max-w-2xl w-full max-h-[88dvh] overflow-y-auto olizia-scroll p-6 sm:p-9 pb-[calc(env(safe-area-inset-bottom)+24px)] sm:pb-9 space-y-6"
            onClick={(e) => e.stopPropagation()}
            dir="ltr"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#C9A64A]/20 pb-4">
              <div className="space-y-1.5">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#C9A64A]">
                  {activeRecipe.categoryLabel} · {activeRecipe.time} · {activeRecipe.servings}
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#F3EBDD] leading-snug">
                  {activeRecipe.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveRecipe(null)}
                aria-label="Fermer"
                className="w-10 h-10 flex items-center justify-center text-[#E9E1CD]/75 hover:text-[#DDBB67] cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="border-s-2 border-[#C9A64A] ps-4 py-1 text-sm italic text-[#DDBB67]">
              Conseil OLIZIA : {activeRecipe.oilTip}
            </div>

            <div className="space-y-2.5">
              <h4 className="text-xs uppercase tracking-[0.16em] text-[#C9A64A]">Ingrédients</h4>
              <ul className="space-y-1.5 text-sm text-[#E9E1CD]/82 list-disc list-inside">
                {activeRecipe.ingredients.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-2.5">
              <h4 className="text-xs uppercase tracking-[0.16em] text-[#C9A64A]">Préparation</h4>
              <ol className="space-y-2.5 text-sm text-[#E9E1CD]/82 list-decimal list-inside leading-relaxed">
                {activeRecipe.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* JOURNAL ARTICLE READER MODAL                                      */}
      {/* ================================================================= */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setActiveArticle(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeArticle.title}
        >
          <div
            className="bg-[#F3EBDD] text-[#211F08] border-t sm:border border-[#C9A64A]/45 max-w-2xl w-full max-h-[88dvh] overflow-y-auto olizia-scroll p-6 sm:p-10 pb-[calc(env(safe-area-inset-bottom)+24px)] sm:pb-10 space-y-6"
            onClick={(e) => e.stopPropagation()}
            dir="ltr"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#34351B]/20 pb-4">
              <div className="space-y-1.5">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#9a7d33]">
                  {activeArticle.tag} · {activeArticle.readTime} de lecture
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#211F08] leading-snug">
                  {activeArticle.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Fermer"
                className="w-10 h-10 flex items-center justify-center text-[#34351B]/75 hover:text-[#211F08] cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-[15px] leading-[1.85] text-[#34351B]/90">
              {activeArticle.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <blockquote className="border-s-2 border-[#C9A64A] ps-5 py-1 font-serif italic text-xl text-[#211F08]">
              « {activeArticle.highlightQuote} »
            </blockquote>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* HERITAGE PHOTO LIGHTBOX                                           */}
      {/* ================================================================= */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/88 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxPhoto(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPhoto.alt}
        >
          <div
            className="relative max-w-4xl w-full space-y-3"
            onClick={(e) => e.stopPropagation()}
            dir="ltr"
          >
            <div className="flex items-center justify-between text-[#E9E1CD]">
              <div>
                <p className="font-serif italic text-2xl text-[#F3EBDD]">{lightboxPhoto.caption}</p>
                <p className="text-xs text-[#E9E1CD]/68">{lightboxPhoto.sub}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                aria-label="Fermer"
                className="p-2 border border-[#C9A64A]/35 text-[#E9E1CD] hover:text-[#DDBB67] hover:border-[#DDBB67] cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="border border-[#C9A64A]/30 bg-[#12110a] overflow-hidden max-h-[78vh] flex items-center justify-center">
              <img
                src={lightboxPhoto.src}
                alt={lightboxPhoto.alt}
                className="max-h-[78vh] w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
