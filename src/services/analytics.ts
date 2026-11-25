/**
 * Servicio de analítica respetuoso con la privacidad y condicionado al consentimiento
 * del banner de cookies.
 *
 * - Solo carga Google Analytics 4 si el visitante acepta cookies analíticas
 *   Y existe una variable VITE_GA_MEASUREMENT_ID válida.
 * - Nunca almacena datos personales identificables (PII).
 */

import { BRAND_CONFIG } from '../config/brand';
import { getCookieConsent } from '../utils/cookies';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let initialized = false;

function hasAnalyticsConsent(): boolean {
  const consent = getCookieConsent();
  return Boolean(consent?.analytics);
}

export function initAnalyticsIfConsented(): void {
  const measurementId = BRAND_CONFIG.analytics.gaMeasurementId.trim();
  if (!measurementId || !hasAnalyticsConsent() || initialized || typeof document === 'undefined') {
    return;
  }

  // Validar formato oficial de GA4 (G-XXXXXXXXXX) antes de inyectar el script
  if (!/^G-[A-Z0-9]{6,16}$/i.test(measurementId)) {
    return;
  }

  initialized = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);

  window.gtag('js', new Date());
  window.gtag('config', measurementId, {
    anonymize_ip: true,
    cookie_flags: 'SameSite=Lax;Secure',
    send_page_view: false,
  });
}

export function trackPageView(pathname: string, title: string): void {
  if (!hasAnalyticsConsent()) return;
  initAnalyticsIfConsented();
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', 'page_view', {
      page_path: pathname,
      page_title: title,
    });
  }
}

export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
): void {
  if (!hasAnalyticsConsent()) return;
  initAnalyticsIfConsented();
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', eventName, params ?? {});
  }
}
