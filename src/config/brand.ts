/**
 * Configuración centralizada y unificada de:
 * - La Casa de Antonella (@lacasadeantonellamx) — Talleres creativos
 * - Eventos Antonella (@eventos_antonella25) — Eventos, mobiliario y catering
 *
 * Ambos forman parte del mismo equipo en Cancún y comparten el mismo canal
 * oficial de WhatsApp y teléfono: +52 477 792 7152.
 */

const ENV_WHATSAPP =
  typeof import.meta !== 'undefined' && import.meta.env?.VITE_WHATSAPP_NUMBER
    ? String(import.meta.env.VITE_WHATSAPP_NUMBER).replace(/\D/g, '')
    : '524777927152';

const ENV_SITE_URL =
  typeof import.meta !== 'undefined' && import.meta.env?.VITE_SITE_URL
    ? String(import.meta.env.VITE_SITE_URL).replace(/\/+$/, '')
    : 'https://beamazingcolors.github.io/la-casa-de-antonella';

export const BRAND_CONFIG = {
  name: 'La Casa de Antonella & Eventos Antonella',
  workshopsBrand: 'La Casa de Antonella',
  eventsBrand: 'Eventos Antonella',
  emblemSubtitle: 'Talleres, Eventos y Catering',
  slogan: 'Donde crear y celebrar se vuelve experiencia',
  bioTagline: 'Talleres creativos, eventos petit y catering',
  bioPhilosophy: 'Arte, hospitalidad y momentos con intención.',
  siteUrl: ENV_SITE_URL,
  city: 'Cancún, Quintana Roo, México',
  shortLocation: 'Cancún, Quintana Roo',
  phone: {
    display: '+52 477 792 7152',
    raw: '524777927152',
    telHref: 'tel:+524777927152',
  },
  instagram: {
    workshops: {
      brand: 'La Casa de Antonella',
      handle: '@lacasadeantonellamx',
      url: 'https://www.instagram.com/lacasadeantonellamx/',
      highlights: [
        { label: 'Arreglos', tone: '#E8D2C8' },
        { label: 'Experiencias', tone: '#E4D8C7' },
        { label: 'Talleres', tone: '#E6D4CC' },
        { label: 'Colaboraciones', tone: '#E2E6DE' },
      ],
    },
    events: {
      brand: 'Eventos Antonella',
      handle: '@eventos_antonella25',
      url: 'https://www.instagram.com/eventos_antonella25/',
      highlights: [
        { label: 'Montaje de mesas', tone: '#E8D2C8' },
        { label: 'Mesas de postres', tone: '#E4D8C7' },
        { label: 'Catering y coffee break', tone: '#E2E6DE' },
        { label: 'Celebraciones', tone: '#E8DFD1' },
      ],
    },
  },
  facebook: {
    workshopsUrl: 'https://www.facebook.com/lacasadeanto',
    eventsUrl: 'https://www.facebook.com/profile.php?id=61558472816874',
  },
  whatsapp: {
    number: ENV_WHATSAPP || '524777927152',
    defaultMessage:
      'Hola La Casa de Antonella / Eventos Antonella, me gustaría recibir información sobre sus talleres, eventos o servicio de catering en Cancún.',
  },
  publicDb: {
    url: import.meta.env.VITE_PUBLIC_DB_URL ?? '',
    anonKeyConfigured: Boolean(import.meta.env.VITE_PUBLIC_DB_ANON_KEY),
  },
  analytics: {
    gaMeasurementId: import.meta.env.VITE_GA_MEASUREMENT_ID ?? '',
  },
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(customMessage ?? BRAND_CONFIG.whatsapp.defaultMessage);
  return `https://wa.me/${BRAND_CONFIG.whatsapp.number}?text=${text}`;
}
