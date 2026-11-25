/**
 * Fuerza HTTPS en entornos de producción como respaldo adicional a HSTS y redirecciones
 * de servidor (netlify.toml / vercel.json). Respeta entornos locales de desarrollo.
 */
export function enforceProductionHttps(): void {
  if (typeof window === 'undefined') return;
  const { protocol, hostname, href } = window.location;
  const isLocal =
    hostname === 'localhost' ||
    hostname === '127.0.0.1' ||
    hostname === '[::1]' ||
    hostname.endsWith('.local');

  if (!isLocal && protocol === 'http:') {
    window.location.replace(href.replace(/^http:/i, 'https:'));
  }
}
