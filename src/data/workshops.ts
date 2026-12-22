import type { Workshop, WorkshopCategory } from '../types/experience';
import { assetUrl } from '../utils/assets';

export const WORKSHOP_CATEGORIES: WorkshopCategory[] = [
  { id: 'diseno-floral', label: 'Diseño floral y florería', shortLabel: 'Diseño floral' },
  { id: 'pintura', label: 'Pintura y técnicas creativas', shortLabel: 'Pintura' },
  { id: 'decoracion', label: 'Decoración y mesa', shortLabel: 'Decoración' },
  {
    id: 'experiencias-especiales',
    label: 'Ediciones especiales y grupales',
    shortLabel: 'Especiales',
  },
];

/**
 * Catálogo modular de La Casa de Antonella (Talleres creativos).
 * Ilustrado con fotografías reales de nuestros talleres en Cancún.
 */
export const WORKSHOPS: Workshop[] = [
  {
    id: 'diseno-floral',
    slug: 'diseno-floral-y-floreria',
    category: 'diseno-floral',
    categoryLabel: 'Diseño floral y florería',
    title: 'Diseño floral y florería',
    subtitle: 'Flores frescas, armonía natural y composición orgánica',
    shortDescription:
      'Aprende a combinar tallos, follajes, texturas y tonos para dar vida a ramos, coronas de flores y arreglos con estilo propio.',
    fullDescription:
      'Una experiencia sensorial rodeada de aromas, pétalos y creatividad en La Casa de Antonella. Desde talleres de ramos y coronas de flores hasta arreglos botánicos de temporada, descubrirás las bases del diseño floral para crear composiciones llenas de frescura y naturalidad.',
    experienceHighlights: [
      'Exploración de color, movimiento y composición floral con flor natural',
      'Técnicas accesibles para armar ramos, coronas o centros de mesa',
      'Una experiencia guiada paso a paso para disfrutar con calma',
    ],
    idealFor: 'Amantes de las flores, la estética natural y los detalles hechos a mano.',
    image: assetUrl('images/taller-flores-otono.jpg'),
    imageAlt: 'Flores frescas de temporada y arreglos del taller floral de La Casa de Antonella',
    featured: true,
  },
  {
    id: 'calabaza-floral-temporada',
    slug: 'ediciones-de-temporada',
    category: 'experiencias-especiales',
    categoryLabel: 'Ediciones especiales',
    title: 'Ediciones de temporada y autor',
    subtitle: 'Calabaza floral, resina creativa y encuentros temáticos',
    shortDescription:
      'Propuestas cambiantes según la estación —como nuestro Taller Calabaza Floral o sesiones de resina— diseñadas para sorprender.',
    fullDescription:
      'A lo largo del año creamos sesiones especiales que celebran cada temporada y colaboraciones con espacios locales. Desde nuestro Taller Calabaza Floral hasta talleres de resina creativa o celebraciones temáticas, cada encuentro se prepara con guía impresa, materiales listos y atención cercana.',
    experienceHighlights: [
      'Ediciones limitadas inspiradas en cada época del año',
      'Guía paso a paso y montaje cuidado en cada lugar de la mesa',
      'Ambiente cálido ideal para venir sola, con amigas o en equipo',
    ],
    idealFor: 'Personas curiosas que buscan vivir una experiencia creativa diferente en Cancún.',
    image: assetUrl('images/taller-calabaza-hoja.jpg'),
    imageAlt: 'Mesa real del Taller Calabaza Floral con guía impresa de La Casa de Antonella',
    featured: true,
  },
  {
    id: 'pintura-creativa',
    slug: 'pintura-creativa',
    category: 'pintura',
    categoryLabel: 'Pintura y técnicas creativas',
    title: 'Pintura creativa y Vitralito',
    subtitle: 'Pinceladas sin prisa, color y expresión libre',
    shortDescription:
      'Encuentros guiados en bastidor, caballetes de mesa o técnicas como Taller Vitralito para explorar el color sin experiencia previa.',
    fullDescription:
      'Pensado para desconectarte del ritmo diario y disfrutar cada trazo sin exigencias. En nuestras mesas montadas con caballetes individuales y paleta de colores explorarás acrílico, pintura botánica o propuestas como Taller Vitralito en un ambiente relajado.',
    experienceHighlights: [
      'Acompañamiento cercano y paso a paso para todos los niveles',
      'Mesa vestida y estación completa lista al llegar',
      'Una obra creada por ti para llevar a casa y recordar la tarde',
    ],
    idealFor: 'Quienes desean regalarse una pausa artística, solas o acompañadas.',
    image: assetUrl('images/taller-anfitrionas.jpg'),
    imageAlt: 'Anfitrionas de La Casa de Antonella junto al caballete de bienvenida del taller',
    featured: true,
  },
  {
    id: 'decoracion-mesa',
    slug: 'decoracion-artesanal',
    category: 'decoracion',
    categoryLabel: 'Decoración y mesa',
    title: 'Decoración y talleres grupales',
    subtitle: 'Centros de mesa, estilismo y convivencia creativa',
    shortDescription:
      'Sesiones enfocadas en crear piezas decorativas cálidas y compartir la experiencia en grupo, empresas o celebraciones petit.',
    fullDescription:
      'Unimos la sensibilidad estética de La Casa de Antonella con la hospitalidad de Eventos Antonella para llevar nuestros talleres también a grupos privados, activaciones de marca e integraciones empresariales en Cancún.',
    experienceHighlights: [
      'Enfoque estético y funcional para vestir mesas y espacios cotidianos',
      'Organización integral para grupos pequeños o eventos corporativos',
      'Atención personalizada de nuestro equipo durante toda la sesión',
    ],
    idealFor: 'Grupos de amigas, equipos de trabajo y anfitrionas amantes de los detalles.',
    image: assetUrl('images/taller-comunidad.jpg'),
    imageAlt: 'Participantes compartiendo y creando arreglos florales en taller grupal de La Casa de Antonella',
    featured: true,
  },
];
