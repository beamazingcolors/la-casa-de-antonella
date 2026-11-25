import type { UpcomingExperience, UpcomingType } from '../types/experience';
import { assetUrl } from '../utils/assets';

export const UPCOMING_FILTERS: { id: 'todas' | UpcomingType; label: string }[] = [
  { id: 'todas', label: 'Todas las experiencias' },
  { id: 'proximos-talleres', label: 'Próximos talleres' },
  { id: 'ediciones-temporada', label: 'Ediciones de temporada' },
  { id: 'eventos-especiales', label: 'Eventos especiales' },
  { id: 'fechas-disponibles', label: 'Agenda mensual' },
];

export const UPCOMING_EXPERIENCES: UpcomingExperience[] = [
  {
    id: 'florist-corona-flores',
    type: 'proximos-talleres',
    typeLabel: 'Próximo taller',
    categoryLabel: 'Diseño floral',
    title: 'Florist Workshop: Corona de Flores',
    summary:
      'Una sesión dedicada a diseñar y tejer tu propia corona floral con flores frescas y follajes orgánicos en una mesa íntima.',
    status: 'lista-espera',
    statusLabel: 'Próxima fecha por anunciar',
    image: assetUrl('images/workshop-floral.jpg'),
    imageAlt: 'Taller de diseño floral y coronas de flores naturales',
  },
  {
    id: 'taller-vitralito',
    type: 'fechas-disponibles',
    typeLabel: 'Agenda mensual',
    categoryLabel: 'Pintura y arte',
    title: 'Taller Vitralito & Pintura Botánica',
    summary:
      'Explora transparencias, color y motivos botánicos para crear una pieza luminosa paso a paso, ideal incluso si nunca has pintado.',
    status: 'por-anunciar',
    statusLabel: 'Consulta próxima edición',
    image: assetUrl('images/workshop-painting.jpg'),
    imageAlt: 'Pinceles y obra botánica en mesa de pintura creativa',
  },
  {
    id: 'taller-resina-creativa',
    type: 'eventos-especiales',
    typeLabel: 'Evento especial',
    categoryLabel: 'Manualidades de autor',
    title: 'Taller de Resina Creativa',
    summary:
      'Diseña piezas únicas encapsulando texturas, pigmentos suaves y detalles botánicos en una experiencia relajada y guiada.',
    status: 'lista-espera',
    statusLabel: 'Lista de interés abierta',
    image: assetUrl('images/workshop-special.jpg'),
    imageAlt: 'Creación de piezas artesanales con detalles botánicos',
  },
  {
    id: 'edicion-temporada-floral',
    type: 'ediciones-temporada',
    typeLabel: 'Edición de temporada',
    categoryLabel: 'Arreglos & decoración',
    title: 'Edición de Temporada — Arreglo Creativo',
    summary:
      'Cada cambio de estación inspira una nueva propuesta floral y decorativa de cupo reducido, anunciada cada mes en nuestra agenda.',
    status: 'bajo-solicitud',
    statusLabel: 'Edición limitada, por anunciar',
    image: assetUrl('images/gallery-arrangement.jpg'),
    imageAlt: 'Arreglo floral de temporada en tonos cálidos y naturales',
  },
];
