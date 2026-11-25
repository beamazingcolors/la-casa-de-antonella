/**
 * Tope de solicitudes de reserva en cliente (Rate Limiting de protección anti-abuso).
 * Complementa el límite de API en servidor (ver security/api-booking-handler.ts).
 *
 * Política actual:
 * - Máximo 3 solicitudes de reserva en una ventana móvil de 15 minutos
 * - Tiempo mínimo de espera de 30 segundos entre envíos consecutivos
 */

const STORAGE_KEY = 'lca_reservation_attempts_v1';
export const MAX_RESERVATION_REQUESTS = 3;
export const WINDOW_MS = 15 * 60 * 1000; // 15 minutos
export const COOLDOWN_MS = 30 * 1000; // 30 segundos

export interface RateLimitStatus {
  allowed: boolean;
  remaining: number;
  maxRequests: number;
  retryAfterSeconds: number;
  reason?: 'cooldown' | 'window-limit';
}

function readTimestamps(now: number): number[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((n): n is number => typeof n === 'number' && Number.isFinite(n))
      .filter((ts) => now - ts < WINDOW_MS);
  } catch {
    return [];
  }
}

function saveTimestamps(timestamps: number[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(timestamps));
  } catch {
    // Si el navegador bloquea storage, degradar sin romper el flujo
  }
}

export function getReservationRateLimitStatus(now = Date.now()): RateLimitStatus {
  const recent = readTimestamps(now);
  const remaining = Math.max(0, MAX_RESERVATION_REQUESTS - recent.length);

  if (recent.length >= MAX_RESERVATION_REQUESTS) {
    const oldest = recent[0];
    const retryAfterSeconds = Math.max(1, Math.ceil((WINDOW_MS - (now - oldest)) / 1000));
    return {
      allowed: false,
      remaining: 0,
      maxRequests: MAX_RESERVATION_REQUESTS,
      retryAfterSeconds,
      reason: 'window-limit',
    };
  }

  const latest = recent[recent.length - 1];
  if (latest && now - latest < COOLDOWN_MS) {
    const retryAfterSeconds = Math.max(1, Math.ceil((COOLDOWN_MS - (now - latest)) / 1000));
    return {
      allowed: false,
      remaining,
      maxRequests: MAX_RESERVATION_REQUESTS,
      retryAfterSeconds,
      reason: 'cooldown',
    };
  }

  return {
    allowed: true,
    remaining,
    maxRequests: MAX_RESERVATION_REQUESTS,
    retryAfterSeconds: 0,
  };
}

export function recordReservationAttempt(now = Date.now()): RateLimitStatus {
  const recent = readTimestamps(now);
  recent.push(now);
  saveTimestamps(recent);
  return getReservationRateLimitStatus(now);
}
