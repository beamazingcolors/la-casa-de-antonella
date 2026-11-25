/**
 * Resuelve rutas de archivos estáticos en /public respetando BASE_URL
 * tanto en desarrollo local (/) como en GitHub Pages (/la-casa-de-antonella/).
 */
export function assetUrl(path: string): string {
  const clean = path.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${clean}`;
}
