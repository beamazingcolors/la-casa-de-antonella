import type { GalleryItem } from '../types/experience';
import { assetUrl } from '../utils/assets';

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    image: assetUrl('images/gallery-community.jpg'),
    alt: 'Detalles florales artesanales con rosas blancas y listón terracota',
    caption: 'Conversaciones sin prisa alrededor de la mesa creativa',
    category: 'Comunidad',
    aspect: 'portrait',
  },
  {
    id: 'gal-2',
    image: assetUrl('images/gallery-materials.jpg'),
    alt: 'Mesa de trabajo con materiales artísticos, pinceles, papel y follaje natural',
    caption: 'Materiales elegidos con intención para cada encuentro',
    category: 'Detalles',
    aspect: 'landscape',
  },
  {
    id: 'gal-3',
    image: assetUrl('images/gallery-arrangement.jpg'),
    alt: 'Arreglo floral orgánico en tonos crema, rosa empolvado y verde salvia',
    caption: 'Composición botánica en tonos cálidos y naturales',
    category: 'Florería',
    aspect: 'portrait',
  },
  {
    id: 'gal-4',
    image: assetUrl('images/workshop-floral.jpg'),
    alt: 'Mesa de taller floral con tulipanes frescos, follaje y tijeras botánicas',
    caption: 'El ritmo pausado de crear con las manos',
    category: 'Proceso',
    aspect: 'portrait',
  },
  {
    id: 'gal-5',
    image: assetUrl('images/workshop-decor.jpg'),
    alt: 'Piezas decorativas en cerámica mate, velas y texturas orgánicas',
    caption: 'Estética cálida para llevar a tus espacios cotidianos',
    category: 'Decoración',
    aspect: 'square',
  },
  {
    id: 'gal-6',
    image: assetUrl('images/private-events.jpg'),
    alt: 'Mesa larga preparada para una celebración íntima con flores y detalles creativos',
    caption: 'Eventos petit pensados para celebrar con calma',
    category: 'Eventos íntimos',
    aspect: 'landscape',
  },
];
