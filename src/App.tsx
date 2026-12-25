import { CollectionPage } from './components/CollectionPage';
import { DistributionPage } from './components/DistributionPage';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { MobileBottomNav } from './components/MobileBottomNav';
import { ProductDetailPage } from './components/ProductDetailPage';
import { TrackOrderPage } from './components/TrackOrderPage';
import { StoreProvider, useStore } from './context/StoreContext';

function OliziaAppShell() {
  const { view } = useStore();

  return (
    <div className="min-h-screen flex flex-col bg-[#161509] text-[#E9E1CD] pb-[64px] lg:pb-0">
      <Header />
      <main className={view === 'home' ? 'flex-1' : 'flex-1 pt-[64px] lg:pt-[76px]'}>
        {(view === 'home' || view === 'admin') && <HomePage />}
        {view === 'collection' && <CollectionPage />}
        {view === 'product' && <ProductDetailPage />}
        {view === 'distribution' && <DistributionPage />}
        {view === 'track' && <TrackOrderPage />}
      </main>
      <Footer />
      <MobileBottomNav />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <OliziaAppShell />
    </StoreProvider>
  );
}
