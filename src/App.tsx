import { useCallback, useEffect, useState } from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { BackToTop } from './components/BackToTop';
import { CookieBanner } from './components/CookieBanner';
import { HomePage } from './pages/HomePage';
import {
  ContactPage,
  EssencePage,
  FaqPage,
  GalleryPage,
  PrivateEventsPage,
  UpcomingPage,
  WorkshopsPage,
} from './pages/SectionPages';
import { WorkshopDetailPage } from './pages/WorkshopDetailPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { NotFoundPage } from './pages/NotFoundPage';
import type { VisitMode } from './types/experience';

function ScrollToTopOnRouteChange() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

export function App() {
  const [selectedExperience, setSelectedExperience] = useState('Próximos talleres disponibles');
  const [selectedVisitMode, setSelectedVisitMode] = useState<VisitMode>('taller-individual');
  const location = useLocation();
  const navigate = useNavigate();

  const handleReserveClick = useCallback(
    (experienceTitle?: string, visitMode: VisitMode = 'taller-individual') => {
      if (experienceTitle) {
        setSelectedExperience(experienceTitle);
      }
      setSelectedVisitMode(visitMode);

      if (location.pathname === '/contacto') {
        const section = document.getElementById('contacto');
        section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        navigate('/contacto');
      }
    },
    [location.pathname, navigate]
  );

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2E2620]">
      <ScrollToTopOnRouteChange />
      <Navbar onReserveClick={(exp) => handleReserveClick(exp, 'taller-individual')} />

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/esencia" element={<EssencePage />} />
          <Route
            path="/talleres"
            element={<WorkshopsPage onReserveClick={handleReserveClick} />}
          />
          <Route
            path="/talleres/:slug"
            element={<WorkshopDetailPage onReserveClick={handleReserveClick} />}
          />
          <Route
            path="/proximas-experiencias"
            element={<UpcomingPage onReserveClick={handleReserveClick} />}
          />
          <Route
            path="/eventos"
            element={<PrivateEventsPage onReserveClick={handleReserveClick} />}
          />
          <Route
            path="/experiencias-privadas"
            element={<PrivateEventsPage onReserveClick={handleReserveClick} />}
          />
          <Route path="/galeria" element={<GalleryPage />} />
          <Route
            path="/preguntas-frecuentes"
            element={<FaqPage onReserveClick={handleReserveClick} />}
          />
          <Route
            path="/contacto"
            element={
              <ContactPage
                selectedExperience={selectedExperience}
                selectedVisitMode={selectedVisitMode}
              />
            }
          />
          <Route path="/privacidad" element={<PrivacyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
      <BackToTop />
      <FloatingWhatsApp />
      <CookieBanner />
    </div>
  );
}

export default App;
