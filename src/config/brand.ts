/**
 * Configuración centralizada de identidad, contacto real y canales públicos
 * de La Casa de Antonella (@lacasadeantonellamx).
 *
 * Seguridad: aquí solo se leen variables públicas seguras (VITE_*).
 * Ninguna clave API privada ni credencial de servidor se incluye en el bundle.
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
  name: 'La Casa de Antonella',
  shortName: 'Casa Antonella',
  emblemSubtitle: 'Talleres y Eventos Petit',
  slogan: 'Donde crear se vuelve experiencia',
  bioTagline: 'Talleres, cursos y eventos íntimos',
  bioPhilosophy: 'Arte, comunidad y momentos con intención.',
  siteUrl: ENV_SITE_URL,
  city: 'Cancún, Quintana Roo, México',
  shortLocation: 'Cancún, Quintana Roo',
  phone: {
    display: '+52 477 792 7152',
    raw: '524777927152',
    telHref: 'tel:+524777927152',
  },
  instagram: {
    handle: '@lacasadeantonellamx',
    url: 'https://www.instagram.com/lacasadeantonellamx/',
    highlights: [
      { label: 'Arreglos', tone: '#E8D2C8' },
      { label: 'Experiencias', tone: '#E4D8C7' },
      { label: 'Eventos', tone: '#E8DFD1' },
      { label: 'Talleres', tone: '#E6D4CC' },
      { label: 'Colaboraciones', tone: '#E2E6DE' },
    ],
  },
  facebook: {
    handle: 'lacasadeanto',
    url: 'https://www.facebook.com/lacasadeanto',
  },
  whatsapp: {
    number: ENV_WHATSAPP || '524777927152',
    defaultMessage:
      'Hola La Casa de Antonella, me gustaría recibir información sobre sus próximos talleres y experiencias en Cancún.',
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
