import { BookOpen, Factory, Home, Mail, UtensilsCrossed } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function MobileBottomNav() {
  const { view, navigate } = useStore();

  const items: {
    id: string;
    label: string;
    icon: typeof Home;
    active: boolean;
    onClick: () => void;
  }[] = [
    {
      id: 'home',
      label: 'Accueil',
      icon: Home,
      active: view === 'home',
      onClick: () => {
        navigate('home');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
    },
    {
      id: 'history',
      label: 'Histoire',
      icon: BookOpen,
      active: false,
      onClick: () => navigate('home', undefined, 'heritage-section'),
    },
    {
      id: 'huilerie',
      label: 'Huilerie',
      icon: Factory,
      active: false,
      onClick: () => navigate('home', undefined, 'huilerie-section'),
    },
    {
      id: 'recipes',
      label: 'Saveurs',
      icon: UtensilsCrossed,
      active: false,
      onClick: () => navigate('home', undefined, 'recipes-section'),
    },
    {
      id: 'contact',
      label: 'Contact',
      icon: Mail,
      active: false,
      onClick: () => navigate('home', undefined, 'contact-section'),
    },
  ];

  return (
    <nav
      aria-label="Navigation mobile"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#100f08]/92 backdrop-blur-lg border-t border-[#C9A64A]/25 pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-5 h-[64px]">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={item.onClick}
              className={`relative flex flex-col items-center justify-center gap-1 transition-colors active:scale-95 cursor-pointer ${
                item.active ? 'text-[#DDBB67]' : 'text-[#E9E1CD]/68 hover:text-[#F3EBDD]'
              }`}
            >
              <Icon className="w-[19px] h-[19px]" strokeWidth={item.active ? 2 : 1.6} />
              <span className="text-[10px] tracking-[0.04em] leading-none font-medium">
                {item.label}
              </span>
              {item.active && (
                <span className="absolute top-0 w-7 h-[2px] bg-[#C9A64A]" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
