import { Essence } from '../components/Essence';
import { Workshops } from '../components/Workshops';
import { UpcomingExperiences } from '../components/UpcomingExperiences';
import { PrivateEvents } from '../components/PrivateEvents';
import { Gallery } from '../components/Gallery';
import { Faq } from '../components/Faq';
import { ContactBooking } from '../components/ContactBooking';
import { usePageMeta } from '../hooks/usePageMeta';
import type { VisitMode } from '../types/experience';

export function EssencePage() {
  usePageMeta({
    title: 'Nuestra esencia',
    description:
      'Conoce la historia y filosofía de La Casa de Antonella en Cancún: mucho más que un taller, un refugio creativo para aprender sin presiones.',
    path: '/esencia',
  });
  return (
    <div className="page-transition">
      <Essence standalone />
    </div>
  );
}

export function WorkshopsPage({
  onReserveClick,
}: {
  onReserveClick: (experience?: string, visitMode?: VisitMode) => void;
}) {
  usePageMeta({
    title: 'Nuestros talleres en Cancún',
    description:
      'Explora nuestros talleres de pintura, diseño floral, florería, decoración artesanal y ediciones especiales en Cancún.',
    path: '/talleres',
  });
  return (
    <div className="page-transition">
      <Workshops standalone onReserveClick={(exp) => onReserveClick(exp, 'individual')} />
    </div>
  );
}

export function UpcomingPage({
  onReserveClick,
}: {
  onReserveClick: (experience?: string, visitMode?: VisitMode) => void;
}) {
  usePageMeta({
    title: 'Próximas experiencias y agenda',
    description:
      'Consulta los próximos talleres creativos, eventos especiales y ediciones de temporada en La Casa de Antonella Cancún.',
    path: '/proximas-experiencias',
  });
  return (
    <div className="page-transition">
      <UpcomingExperiences
        standalone
        onReserveClick={(exp) => onReserveClick(exp, 'individual')}
      />
    </div>
  );
}

export function PrivateEventsPage({
  onReserveClick,
}: {
  onReserveClick: (experience?: string, visitMode?: VisitMode) => void;
}) {
  usePageMeta({
    title: 'Experiencias privadas y eventos petit',
    description:
      'Organiza cumpleaños, reuniones entre amigas, celebraciones especiales o integraciones empresariales creativas en Cancún.',
    path: '/experiencias-privadas',
  });
  return (
    <div className="page-transition">
      <PrivateEvents
        standalone
        onDesignExperienceClick={() =>
          onReserveClick('Experiencia privada / Evento petit personalizado', 'evento-privado')
        }
      />
    </div>
  );
}

export function GalleryPage() {
  usePageMeta({
    title: 'Galería editorial',
    description:
      'Recorre nuestra galería visual de flores, mesas creativas, pintura, decoración y momentos compartidos en La Casa de Antonella.',
    path: '/galeria',
  });
  return (
    <div className="page-transition">
      <Gallery standalone />
    </div>
  );
}

export function FaqPage({
  onReserveClick,
}: {
  onReserveClick: (experience?: string, visitMode?: VisitMode) => void;
}) {
  usePageMeta({
    title: 'Preguntas frecuentes',
    description:
      'Resuelve tus dudas sobre experiencia previa, reservaciones, asistencia con amigas y eventos privados en La Casa de Antonella Cancún.',
    path: '/preguntas-frecuentes',
  });
  return (
    <div className="page-transition">
      <Faq
        standalone
        onAskClick={() => onReserveClick('Próximos talleres disponibles', 'individual')}
      />
    </div>
  );
}

export function ContactPage({
  selectedExperience,
  selectedVisitMode,
}: {
  selectedExperience: string;
  selectedVisitMode: VisitMode;
}) {
  usePageMeta({
    title: 'Contacto y reservaciones',
    description:
      'Reserva tu taller o experiencia privada en La Casa de Antonella Cancún vía WhatsApp (+52 477 792 7152) o Instagram.',
    path: '/contacto',
  });
  return (
    <div className="page-transition">
      <ContactBooking
        standalone
        preselectedExperience={selectedExperience}
        preselectedVisitMode={selectedVisitMode}
      />
    </div>
  );
}
