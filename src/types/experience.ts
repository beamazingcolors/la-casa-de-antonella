/**
 * Tipos de dominio unificados para:
 * - La Casa de Antonella (Talleres creativos y experiencias)
 * - Eventos Antonella (Eventos sociales/empresariales, mobiliario y catering)
 */

export type BrandLine = 'talleres' | 'eventos';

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
  categoryLabel: string;
  title: string;
  summary: string;
  status: AvailabilityStatus;
  statusLabel: string;
  image: string;
  imageAlt: string;
  dateLabel?: string;
  timeLabel?: string;
  durationLabel?: string;
  priceLabel?: string;
  spotsAvailable?: number;
}

export interface PrivateEventOption {
  id: string;
  tag: string;
  title: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  brand: BrandLine;
  brandLabel: string;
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
  editableByBusiness: boolean;
}

export type VisitMode =
  | 'taller-individual'
  | 'taller-grupo'
  | 'evento-catering';

export interface ReservationInquiry {
  name: string;
  contactMethod: string;
  experienceInterest: string;
  visitMode: VisitMode;
  notes: string;
}
