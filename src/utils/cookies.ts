/**
 * Gestión protegida de cookies en cliente:
 * - Lista blanca estricta de nombres permitidos (nunca almacena datos sensibles ni tokens)
 * - Atributos obligatorios: Path=/, SameSite=Lax y Secure en conexiones HTTPS
 * - Las cookies de sesión autenticadas deben emitirse exclusivamente desde servidor con HttpOnly
 */

export type AllowedCookieName = 'lca_cookie_consent' | 'lca_theme';

export interface CookieConsentState {
  essential: true;
  analytics: boolean;
  updatedAt: string;
}

const CONSENT_COOKIE: AllowedCookieName = 'lca_cookie_consent';

export function setProtectedCookie(
  name: AllowedCookieName,
  value: string,
  days = 180
): void {
  if (typeof document === 'undefined') return;
  const maxAge = Math.floor(days * 24 * 60 * 60);
  const isHttps = typeof window !== 'undefined' && window.location.protocol === 'https:';
  const secureFlag = isHttps ? '; Secure' : '';
  document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}; Path=/; Max-Age=${maxAge}; SameSite=Lax${secureFlag}`;
}

export function getProtectedCookie(name: AllowedCookieName): string | null {
  if (typeof document === 'undefined') return null;
  const target = `${encodeURIComponent(name)}=`;
  const parts = document.cookie.split(';');
  for (const part of parts) {
    const trimmed = part.trim();
    if (trimmed.startsWith(target)) {
      try {
        return decodeURIComponent(trimmed.slice(target.length));
      } catch {
        return null;
      }
    }
  }
  return null;
}

export function getCookieConsent(): CookieConsentState | null {
  const raw = getProtectedCookie(CONSENT_COOKIE);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<CookieConsentState>;
    if (typeof parsed.analytics === 'boolean') {
      return {
        essential: true,
        analytics: parsed.analytics,
        updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : '',
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function saveCookieConsent(analytics: boolean): CookieConsentState {
  const state: CookieConsentState = {
    essential: true,
    analytics,
    updatedAt: new Date().toISOString(),
  };
  setProtectedCookie(CONSENT_COOKIE, JSON.stringify(state), 180);
  return state;
}
