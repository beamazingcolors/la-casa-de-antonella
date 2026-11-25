import type { Workshop, WorkshopCategory } from '../types/experience';
import { assetUrl } from '../utils/assets';

export const WORKSHOP_CATEGORIES: WorkshopCategory[] = [
  { id: 'pintura', label: 'Pintura', shortLabel: 'Pintura' },
  {
    id: 'diseno-floral',
    label: 'Diseño floral y florería',
    shortLabel: 'Diseño floral',
  },
  { id: 'decoracion', label: 'Decoración', shortLabel: 'Decoración' },
  {
    id: 'experiencias-especiales',
    label: 'Experiencias creativas especiales',
    shortLabel: 'Especiales',
  },
];

/**
 * Catálogo modular de talleres.
 * Para agregar un nuevo taller, basta con añadir un nuevo objeto a este arreglo.
 * No se inventan precios, fechas, horarios ni duraciones; cuando el negocio
 * los confirme, pueden añadirse en los campos opcionales `priceLabel` y `durationLabel`.
 */
export const WORKSHOPS: Workshop[] = [
  {
    id: 'pintura-creativa',
    slug: 'pintura-creativa',
    category: 'pintura',
    categoryLabel: 'Pintura',
    title: 'Pintura creativa y botánica',
    subtitle: 'Pinceladas sin prisa, color y expresión libre',
    shortDescription:
      'Un encuentro guiado para explorar el color, la textura y la pintura en bastidor o técnicas como vitralito, sin necesidad de experiencia previa.',
    fullDescription:
      'Pensado para desconectarte del ritmo diario y reencontrarte con el placer de crear con tus manos. En un ambiente íntimo y acompañado paso a paso, explorarás composiciones botánicas, acrílico, acuarela o propuestas como nuestro Taller Vitralito, disfrutando cada trazo sin juicios ni exigencias.',
    experienceHighlights: [
      'Acompañamiento cercano y paso a paso para todos los niveles',
      'Ambiente relajado, cálido y cuidado en cada detalle',
      'Una pieza creada por ti para llevar a casa y recordar la experiencia',
    ],
    idealFor: 'Quienes desean regalarse una pausa artística, solas o acompañadas.',
    image: assetUrl('images/workshop-painting.jpg'),
    imageAlt: 'Mesa de taller de pintura con pinceles, paleta de colores naturales y lienzo botánico',
    featured: true,
  },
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
      'Una experiencia sensorial rodeada de aromas, pétalos y creatividad. Desde nuestros talleres de ramos y coronas de flores hasta arreglos botánicos de temporada, descubrirás las bases del diseño floral para crear composiciones llenas de frescura y naturalidad.',
    experienceHighlights: [
      'Exploración de color, movimiento y composición floral',
      'Técnicas accesibles para armar ramos, coronas o arreglos de temporada',
      'Una experiencia sensorial para disfrutar con calma y buena compañía',
    ],
    idealFor: 'Amantes de las flores, la estética natural y los detalles hechos a mano.',
    image: assetUrl('images/workshop-floral.jpg'),
    imageAlt: 'Manos trabajando con flores frescas y follaje natural en un taller de diseño floral',
    featured: true,
  },
  {
    id: 'decoracion-artesanal',
    slug: 'decoracion-artesanal',
    category: 'decoracion',
    categoryLabel: 'Decoración',
    title: 'Decoración y piezas con intención',
    subtitle: 'Objetos hechos a mano para vestir tus espacios',
    shortDescription:
      'Talleres diseñados para crear piezas decorativas cálidas y atemporales que transforman rincones cotidianos en espacios con alma.',
    fullDescription:
      'Combinamos técnicas manuales, texturas orgánicas y sensibilidad estética para que diseñes objetos decorativos únicos. Cada sesión está pensada para estimular tu ojo creativo y darte herramientas que puedas seguir aplicando en tu hogar o en tus celebraciones.',
    experienceHighlights: [
      'Enfoque estético, cálido y funcional para el hogar',
      'Trabajo con materiales táctiles, colores naturales y acabados delicados',
      'Espacio íntimo para compartir ideas e inspiración creativa',
    ],
    idealFor: 'Personas apasionadas por el interiorismo, los detalles y los espacios acogedores.',
    image: assetUrl('images/workshop-decor.jpg'),
    imageAlt: 'Detalles de decoración artesanal con cerámica mate, velas y elementos naturales',
    featured: true,
  },
  {
    id: 'experiencias-especiales',
    slug: 'experiencias-creativas-especiales',
    category: 'experiencias-especiales',
    categoryLabel: 'Experiencias creativas especiales',
    title: 'Talleres de autor y ediciones especiales',
    subtitle: 'Resina, manualidades curadas y colaboraciones de temporada',
    shortDescription:
      'Propuestas cambiantes a lo largo del año —como talleres de resina, ediciones de temporada y colaboraciones— pensadas para sorprender.',
    fullDescription:
      'A lo largo del calendario creamos sesiones irrepetibles que nacen de cada estación y de colaboraciones con talento creativo local. Desde talleres de resina y piezas personalizadas hasta ediciones otoñales o temáticas, cada encuentro celebra la curiosidad de intentar algo distinto.',
    experienceHighlights: [
      'Ediciones limitadas inspiradas en cada temporada del año',
      'Técnicas variadas como resina creativa, vitralito y proyectos temáticos',
      'Grupos pequeños que fomentan la conversación y el disfrute genuino',
    ],
    idealFor: 'Mentes curiosas que buscan vivir algo diferente en Cancún cada mes.',
    image: assetUrl('images/workshop-special.jpg'),
    imageAlt: 'Mesa creativa con piezas artesanales, pétalos secos y materiales de taller especial',
    featured: true,
  },
];
