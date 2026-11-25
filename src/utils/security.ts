/**
 * Utilidades de seguridad en cliente:
 * - Validación estricta de entradas de formularios
 * - Escape y sanitización de contenido generado por usuarios (anti-XSS)
 * - Validación de archivos permitidos para futuras cargas (MIME, extensión, tamaño)
 * - Verificación de URLs externas seguras
 */

import type { ReservationInquiry } from '../types/experience';

const HTML_ESCAPE_MAP: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
  '/': '&#x2F;',
  '`': '&#x60;',
  '=': '&#x3D;',
};

/** Escapa caracteres HTML peligrosos cuando se renderiza o serializa texto de usuario */
export function escapeHtml(input: string): string {
  return input.replace(/[&<>"'`=/]/g, (char) => HTML_ESCAPE_MAP[char] ?? char);
}

/** Elimina caracteres de control invisibles, etiquetas HTML y normaliza espacios */
export function sanitizeUserInput(input: string, maxLength = 400): string {
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/<[^>]*>/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim()
    .slice(0, maxLength);
}

export interface ReservationValidationErrors {
  name?: string;
  contactMethod?: string;
  experienceInterest?: string;
  notes?: string;
}

const SAFE_NAME_REGEX = /^[\p{L}\p{M}\s'.-]{2,80}$/u;
const SAFE_CONTACT_REGEX =
  /^(\+?[0-9\s()-]{7,20}|@[a-zA-Z0-9._]{2,30}|[^\s@]+@[^\s@]+\.[^\s@]{2,})$/;

export function validateReservationInquiry(
  inquiry: ReservationInquiry
): ReservationValidationErrors {
  const errors: ReservationValidationErrors = {};
  const cleanName = sanitizeUserInput(inquiry.name, 80);
  const cleanContact = sanitizeUserInput(inquiry.contactMethod, 80);
  const cleanExperience = sanitizeUserInput(inquiry.experienceInterest, 120);
  const cleanNotes = sanitizeUserInput(inquiry.notes, 500);

  if (!cleanName) {
    errors.name = 'Por favor escribe tu nombre para poder dirigirnos a ti.';
  } else if (cleanName.length < 2) {
    errors.name = 'Escribe al menos 2 caracteres en tu nombre.';
  } else if (!SAFE_NAME_REGEX.test(cleanName)) {
    errors.name = 'Usa únicamente letras y caracteres válidos en tu nombre.';
  }

  if (cleanContact && !SAFE_CONTACT_REGEX.test(cleanContact)) {
    errors.contactMethod =
      'Ingresa un número de teléfono válido (ej. +52 477 792 7152), un @usuario de Instagram o un correo electrónico.';
  }

  if (!cleanExperience) {
    errors.experienceInterest = 'Selecciona la experiencia que te interesa.';
  }

  if (cleanNotes.length > 500) {
    errors.notes = 'El mensaje no puede superar los 500 caracteres.';
  }

  return errors;
}

/** Validación estricta de archivos permitidos para futuras integraciones de carga */
export const ALLOWED_UPLOAD_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
] as const;

export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB

export function validateUploadedFile(file: File): { valid: boolean; reason?: string } {
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '');
  if (!safeName || safeName.includes('..')) {
    return { valid: false, reason: 'El nombre del archivo no es válido.' };
  }

  const isAllowedType = (ALLOWED_UPLOAD_MIME_TYPES as readonly string[]).includes(file.type);
  if (!isAllowedType) {
    return {
      valid: false,
      reason: 'Formato no permitido. Solo se aceptan imágenes JPG, PNG o WebP.',
    };
  }

  if (file.size <= 0 || file.size > MAX_UPLOAD_BYTES) {
    return {
      valid: false,
      reason: 'El archivo excede el límite máximo permitido de 5 MB.',
    };
  }

  return { valid: true };
}

export function isSafeExternalUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'tel:';
  } catch {
    return false;
  }
}
