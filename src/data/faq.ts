import type { FaqItem } from '../types/experience';

/**
 * Preguntas frecuentes editables y preparadas para confirmación final por La Casa de Antonella.
 * Redactadas con honestidad comercial: no inventan tarifas, direcciones no confirmadas
 * ni políticas rígidas antes de su validación por el negocio.
 */
export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'experiencia-previa',
    question: '¿Necesito experiencia previa?',
    answer:
      'No necesitas experiencia previa ni haber tomado clases de arte antes. Nuestros talleres están pensados para personas curiosas que desean desconectarse, disfrutar el proceso y dejarse guiar paso a paso en un ambiente relajado.',
    editableByBusiness: true,
  },
  {
    id: 'que-incluye',
    question: '¿Qué incluye cada taller?',
    answer:
      'El contenido y los materiales específicos se adaptan a cada experiencia —pintura, diseño floral, decoración o ediciones especiales—. Al consultar el taller de tu interés te compartimos exactamente qué incluye para que solo llegues lista para disfrutar.',
    editableByBusiness: true,
  },
  {
    id: 'como-reservar',
    question: '¿Cómo puedo reservar?',
    answer:
      'Puedes solicitar tu lugar directamente desde el formulario de esta página, por WhatsApp o enviándonos un mensaje en Instagram (@lacasadeantonellamx). Te confirmamos disponibilidad y te compartimos los pasos para asegurar tu reservación.',
    editableByBusiness: true,
  },
  {
    id: 'asistir-con-amigas',
    question: '¿Puedo asistir con amigas?',
    answer:
      '¡Por supuesto! Muchas personas vienen con sus amigas, hermanas, mamá o pareja, y otras llegan solas para regalarse un momento propio y conocer gente con intereses afines. Si vienen en grupo, indícanos cuántas personas son al solicitar tu lugar.',
    editableByBusiness: true,
  },
  {
    id: 'eventos-privados',
    question: '¿Organizan eventos privados?',
    answer:
      'Sí. Diseñamos eventos petit y experiencias privadas a la medida para cumpleaños, reuniones entre amigas, celebraciones especiales e integraciones empresariales en Cancún. Escríbenos con tu idea y la diseñamos juntas.',
    editableByBusiness: true,
  },
  {
    id: 'ubicacion',
    question: '¿Dónde se encuentran?',
    answer:
      'Nos encontramos en Cancún, Quintana Roo, México. Al confirmar tu reservación te enviamos la ubicación exacta y las indicaciones de llegada para que tu visita sea sencilla y cómoda.',
    editableByBusiness: true,
  },
  {
    id: 'cambio-reservacion',
    question: '¿Qué sucede si necesito cambiar mi reservación?',
    answer:
      'Sabemos que los imprevistos ocurren. Las condiciones vigentes para cambios o reprogramaciones se comparten al momento de confirmar tu lugar; si necesitas hacer un ajuste, escríbenos cuanto antes por WhatsApp para revisar opciones contigo.',
    editableByBusiness: true,
  },
];
