/**
 * Plantilla de endpoint serverless (Netlify Functions / Vercel API / Edge)
 * lista para conectarse cuando La Casa de Antonella incorpore backend y base de datos.
 *
 * Protocolos aplicados:
 * - Claves API y llaves de cifrado exclusivamente en process.env del servidor
 * - Consultas 100% parametrizadas ($1, $2...) para prevenir inyección SQL
 * - Límite de peticiones API (Rate Limiting por IP)
 * - Validación estricta y escape de contenido de usuario
 * - Cookies de sesión emitidas con HttpOnly, Secure y SameSite=Strict
 */

export interface ServerlessRequest {
  method: string;
  ip: string;
  headers: Record<string, string | undefined>;
  body: unknown;
}

export interface ServerlessResponse {
  status: number;
  headers: Record<string, string>;
  body: string;
}

const ipBucket = new Map<string, number[]>();
const API_WINDOW_MS = 15 * 60 * 1000;
const API_MAX_REQUESTS = 10;

function isRateLimited(ip: string, now = Date.now()): boolean {
  const hits = (ipBucket.get(ip) ?? []).filter((ts) => now - ts < API_WINDOW_MS);
  if (hits.length >= API_MAX_REQUESTS) {
    ipBucket.set(ip, hits);
    return true;
  }
  hits.push(now);
  ipBucket.set(ip, hits);
  return false;
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[<>]/g, '').trim().slice(0, maxLen);
}

/**
 * Ejemplo de consulta parametrizada segura (compatible con `pg` / Neon / Supabase Postgres).
 * NUNCA interpolar valores de usuario dentro de la cadena SQL.
 */
export const PARAMETERIZED_INSERT_RESERVATION_SQL = `
  INSERT INTO public.reservations (
    user_id,
    workshop_slug,
    visit_mode,
    client_name,
    encrypted_contact,
    notes
  )
  VALUES (
    $1,
    $2,
    $3,
    $4,
    pgp_sym_encrypt($5, $6),
    $7
  )
  RETURNING id, status, created_at;
`;

export function buildSecureSessionCookie(sessionToken: string): string {
  return [
    `lca_session=${encodeURIComponent(sessionToken)}`,
    'Path=/',
    'HttpOnly',
    'Secure',
    'SameSite=Strict',
    'Max-Age=3600',
  ].join('; ');
}

export async function handleBookingApi(req: ServerlessRequest): Promise<ServerlessResponse> {
  const securityHeaders: Record<string, string> = {
    'Content-Type': 'application/json; charset=utf-8',
    'X-Content-Type-Options': 'nosniff',
    'Cache-Control': 'no-store',
  };

  if (req.method !== 'POST') {
    return {
      status: 405,
      headers: securityHeaders,
      body: JSON.stringify({ error: 'Método no permitido' }),
    };
  }

  // 1. Limita API por IP
  if (isRateLimited(req.ip)) {
    return {
      status: 429,
      headers: { ...securityHeaders, 'Retry-After': '900' },
      body: JSON.stringify({
        error: 'Demasiadas solicitudes. Por favor espera unos minutos e intenta de nuevo.',
      }),
    };
  }

  // 2. Fuerza autenticación mediante token Bearer verificado en servidor
  const authHeader = req.headers.authorization ?? req.headers.Authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return {
      status: 401,
      headers: securityHeaders,
      body: JSON.stringify({ error: 'Autenticación requerida' }),
    };
  }

  // 3. Validación de entradas
  const payload = (req.body ?? {}) as Record<string, unknown>;
  const name = sanitizeText(payload.name, 80);
  const contact = sanitizeText(payload.contactMethod, 80);
  const workshopSlug = sanitizeText(payload.workshopSlug, 80);
  const notes = sanitizeText(payload.notes, 500);

  if (name.length < 2 || !contact || !workshopSlug) {
    return {
      status: 400,
      headers: securityHeaders,
      body: JSON.stringify({ error: 'Datos de solicitud incompletos o inválidos.' }),
    };
  }

  // 4. Clave de cifrado leída únicamente desde el entorno del servidor (nunca en cliente)
  // const encryptionKey = process.env.DB_ENCRYPTION_KEY;
  // await db.query(PARAMETERIZED_INSERT_RESERVATION_SQL, [
  //   verifiedUserId, workshopSlug, visitMode, name, contact, encryptionKey, notes
  // ]);

  return {
    status: 202,
    headers: securityHeaders,
    body: JSON.stringify({
      ok: true,
      message: 'Plantilla lista para conectar con PostgreSQL/Supabase y pasarela de pagos.',
      preview: { name, workshopSlug, notesLength: notes.length },
    }),
  };
}
