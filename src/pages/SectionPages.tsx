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
    title: 'Nuestra esencia | La Casa de Antonella & Eventos Antonella',
    description:
      'Conoce cómo La Casa de Antonella (talleres creativos) y Eventos Antonella (eventos, mobiliario y catering) forman un mismo equipo en Cancún.',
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
    title: 'Talleres creativos en Cancún | La Casa de Antonella',
    description:
      'Explora los talleres de diseño floral, pintura, decoración y ediciones de temporada como Calabaza Floral en La Casa de Antonella Cancún.',
    path: '/talleres',
  });
  return (
    <div className="page-transition">
      <Workshops standalone onReserveClick={(exp) => onReserveClick(exp, 'taller-individual')} />
    </div>
  );
}

export function UpcomingPage({
  onReserveClick,
}: {
  onReserveClick: (experience?: string, visitMode?: VisitMode) => void;
}) {
  usePageMeta({
    title: 'Próximas experiencias | La Casa de Antonella',
    description:
      'Consulta los próximos talleres creativos, ediciones de temporada y fechas abiertas en La Casa de Antonella Cancún.',
    path: '/proximas-experiencias',
  });
  return (
    <div className="page-transition">
      <UpcomingExperiences
        standalone
        onReserveClick={(exp) => onReserveClick(exp, 'taller-individual')}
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
    title: 'Eventos y Catering en Cancún | Eventos Antonella',
    description:
      'Banquetes completos, mesas de postres y dulces, canapés, charcutería, coffee break, mobiliario, cristalería y ambientación con Eventos Antonella en Cancún.',
    path: '/eventos',
  });
  return (
    <div className="page-transition">
      <PrivateEvents
        standalone
        onDesignExperienceClick={() =>
          onReserveClick('Evento completo, mobiliario y catering', 'evento-catering')
        }
      />
    </div>
  );
}

export function GalleryPage() {
  usePageMeta({
    title: 'Galería real | La Casa de Antonella & Eventos Antonella',
    description:
      'Fotografías reales de los talleres de La Casa de Antonella y de los montajes, mesas de postres y eventos de Eventos Antonella en Cancún.',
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
    title: 'Preguntas frecuentes | La Casa de Antonella & Eventos Antonella',
    description:
      'Resuelve dudas sobre talleres en La Casa de Antonella y servicios de montaje, mobiliario y catering de Eventos Antonella en Cancún.',
    path: '/preguntas-frecuentes',
  });
  return (
    <div className="page-transition">
      <Faq
        standalone
        onAskClick={() => onReserveClick('Próximos talleres disponibles', 'taller-individual')}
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
    title: 'Contacto y cotizaciones | La Casa de Antonella & Eventos Antonella',
    description:
      'Reserva tu taller con La Casa de Antonella o cotiza tu evento y catering con Eventos Antonella en Cancún vía WhatsApp (+52 477 792 7152).',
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
