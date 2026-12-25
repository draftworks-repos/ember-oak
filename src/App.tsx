import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { OverlayProvider } from './context/OverlayContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { StoryPage } from './pages/StoryPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';
import { ReservePage } from './pages/ReservePage';
import { PrivacyPage } from './pages/PrivacyPage';
import { TermsPage } from './pages/TermsPage';
import { NotFoundPage } from './pages/NotFoundPage';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Ember & Oak — Wood-Fire Kitchen & Tandoor House',
  '/menu': 'Menu — Ember & Oak',
  '/story': 'Our Story — Ember & Oak',
  '/experience': 'Experience & Spaces — Ember & Oak',
  '/gallery': 'Gallery — Ember & Oak',
  '/contact': 'Contact — Ember & Oak',
  '/reserve': 'Reserve a Table — Ember & Oak',
  '/privacy': 'Privacy Policy — Ember & Oak',
  '/terms': 'Terms & Conditions — Ember & Oak',
};

function RouteEffects() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = ROUTE_TITLES[pathname] ?? 'Page Not Found — Ember & Oak';
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <OverlayProvider>
        <div className="min-h-screen flex flex-col bg-ivory text-ink relative">
          <div className="paper-grain" aria-hidden="true" />
          <RouteEffects />
          <Navbar />
          {/* Top padding matches fixed slim strip (36px) + main bar (72px–78px) */}
          <main className="flex-1 pt-[108px] lg:pt-[114px]">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/menu" element={<MenuPage />} />
              <Route path="/story" element={<StoryPage />} />
              <Route path="/experience" element={<ExperiencePage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/reserve" element={<ReservePage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
          <FloatingActions />
        </div>
      </OverlayProvider>
    </BrowserRouter>
  );
}
