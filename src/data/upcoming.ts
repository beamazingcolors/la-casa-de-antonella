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
    id: 'taller-calabaza-floral',
    type: 'ediciones-temporada',
    typeLabel: 'Edición de temporada',
    categoryLabel: 'La Casa de Antonella',
    title: 'Taller Calabaza Floral',
    summary:
      'Nuestro clásico encuentro estacional para diseñar un arreglo floral natural sobre calabaza fresca con guía paso a paso y convivencia.',
    status: 'lista-espera',
    statusLabel: 'Próxima edición por anunciar',
    image: assetUrl('images/taller-flores-otono.jpg'),
    imageAlt: 'Flores frescas de temporada y calabazas del Taller Calabaza Floral',
  },
  {
    id: 'florist-corona-flores',
    type: 'proximos-talleres',
    typeLabel: 'Próximo taller',
    categoryLabel: 'Diseño floral',
    title: 'Florist Workshop: Corona y Arreglos Florales',
    summary:
      'Una sesión dedicada a diseñar y tejer arreglos con flores frescas de temporada y follajes orgánicos en una mesa íntima.',
    status: 'lista-espera',
    statusLabel: 'Próxima fecha por anunciar',
    image: assetUrl('images/editorial-floreria.jpg'),
    imageAlt: 'Flores frescas y follaje preparados para taller de florería',
  },
  {
    id: 'taller-vitralito',
    type: 'fechas-disponibles',
    typeLabel: 'Agenda mensual',
    categoryLabel: 'Pintura y arte',
    title: 'Taller Vitralito y Pintura en Mesa',
    summary:
      'Explora transparencias, color y motivos botánicos para crear una pieza luminosa paso a paso, ideal incluso si nunca has pintado.',
    status: 'por-anunciar',
    statusLabel: 'Consulta próxima edición',
    image: assetUrl('images/editorial-materiales.jpg'),
    imageAlt: 'Materiales creativos y detalles botánicos para mesa de taller',
  },
  {
    id: 'taller-grupal-corporativo',
    type: 'eventos-especiales',
    typeLabel: 'Edición grupal y eventos',
    categoryLabel: 'La Casa de Antonella y Eventos Antonella',
    title: 'Talleres Privados, Activaciones y Coffee Break',
    summary:
      'Llevamos la mesa creativa a tu empresa, reunión entre amigas o celebración petit con opción de coffee break y montaje completo.',
    status: 'bajo-solicitud',
    statusLabel: 'Disponible bajo solicitud',
    image: assetUrl('images/taller-mesa-otono.jpg'),
    imageAlt: 'Mesas montadas para taller grupal con flores y detalles naturales',
  },
];
