# La Casa de Antonella — Sitio Web Oficial

> **Donde crear se vuelve experiencia**  
> Cancún, Quintana Roo, México | Teléfono y WhatsApp: **+52 477 792 7152**  
> Instagram: [@lacasadeantonellamx](https://www.instagram.com/lacasadeantonellamx/)

## Funcionalidades implementadas

- **URLs independientes con meta título y canónica por página (`react-router-dom`):**
  - `/` (Inicio completo)
  - `/esencia`
  - `/talleres` y `/talleres/:slug` (página dedicada para cada taller)
  - `/proximas-experiencias`
  - `/experiencias-privadas`
  - `/galeria`
  - `/preguntas-frecuentes`
  - `/contacto`
  - `/privacidad`
  - `*` (Página **404 personalizada**)
- **Experiencia visual y responsive:**
  - Modo claro cálido y **modo oscuro editorial** con botón en escritorio y móvil
  - Animación sutil en Hero, apariciones progresivas al hacer scroll, transiciones suaves de ruta y microinteracciones
  - Botón **Volver arriba** + botón flotante de WhatsApp
  - Sellos de confianza y seguridad (`TrustBadges.tsx`)
  - Banner de cookies y analítica condicionada al consentimiento (`CookieBanner.tsx`, `src/services/analytics.ts`)
- **Seguridad y SEO:**
  - Ver detalle completo en [SECURITY.md](./SECURITY.md)
  - `public/sitemap.xml`, `public/robots.txt`, `public/favicon.svg`, `public/_headers`, `netlify.toml`, `vercel.json`
  - Tope de solicitudes de reserva en formulario (`src/utils/rateLimit.ts`), validación estricta de entradas, escape anti-XSS y estados de error claros (`src/utils/security.ts`)
  - Esquema SQL con Row-Level Security (RLS), cifrado `pgcrypto`, autenticación forzada y bloqueo de campos inmutables en `security/database-rls-schema.sql`, más handler serverless parametrizado en `security/api-booking-handler.ts`

## Comandos

```bash
npm install
npm run dev      # Desarrollo local
npm run build    # Verificación TypeScript + build de producción en dist/
npm run preview  # Vista previa local del build de producción
```
