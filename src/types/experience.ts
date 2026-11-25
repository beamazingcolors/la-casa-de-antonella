/**
 * Tipos de dominio preparados para el crecimiento futuro de La Casa de Antonella:
 * - Calendario de talleres con fechas reales
 * - Sistema de reservaciones y cupos
 * - Pagos en línea (Stripe / Mercado Pago)
 * - Panel de administración (CMS) y CRM de clientes
 * - Automatización de mensajes comerciales (WhatsApp Business API)
 */

export type WorkshopCategoryId =
  | 'pintura'
  | 'diseno-floral'
  | 'decoracion'
  | 'experiencias-especiales';

export interface WorkshopCategory {
  id: WorkshopCategoryId;
  label: string;
  shortLabel: string;
}

export interface Workshop {
  id: string;
  slug: string;
  category: WorkshopCategoryId;
  categoryLabel: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  fullDescription: string;
  experienceHighlights: string[];
  idealFor: string;
  image: string;
  imageAlt: string;
  /** Campos opcionales preparados para cuando el negocio publique tarifas o duraciones oficiales */
  durationLabel?: string;
  priceLabel?: string;
  featured?: boolean;
}

export type UpcomingType =
  | 'proximos-talleres'
  | 'fechas-disponibles'
  | 'eventos-especiales'
  | 'ediciones-temporada';

export type AvailabilityStatus =
  | 'por-anunciar'
  | 'lista-espera'
  | 'cupos-abiertos'
  | 'bajo-solicitud';

export interface UpcomingExperience {
  id: string;
  type: UpcomingType;
  typeLabel: string;
  title: string;
  categoryLabel: string;
  summary: string;
  status: AvailabilityStatus;
  statusLabel: string;
  image: string;
  imageAlt: string;
  /**
   * Campos opcionales listos para conectarse a un calendario/CMS real.
   * Mientras el negocio no confirme fechas, horarios, duraciones ni precios,
   * se dejan indefinidos y la interfaz muestra únicamente información veraz.
   */
  dateLabel?: string;
  timeLabel?: string;
  durationLabel?: string;
  priceLabel?: string;
  spotsAvailable?: number;
}

export interface PrivateEventOption {
  id: string;
  title: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  alt: string;
  caption: string;
  category: string;
  aspect: 'portrait' | 'landscape' | 'square';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  /** Indicador interno para facilitar la revisión editorial con el equipo de La Casa de Antonella */
  editableByBusiness: boolean;
}

export type VisitMode = 'individual' | 'amigas-grupo' | 'evento-privado';

export interface ReservationInquiry {
  name: string;
  contactMethod: string;
  experienceInterest: string;
  visitMode: VisitMode;
  notes: string;
}

/**
 * Contrato de servicio reservado para integración futura con backend / CRM / Pasarela de pago.
 * Actualmente no se simula persistencia; las solicitudes salen de forma directa y real por WhatsApp o Instagram.
 */
export interface FutureBookingProvider {
  providerName: 'whatsapp-direct' | 'cms-api' | 'stripe-checkout';
  isConnected: boolean;
}
