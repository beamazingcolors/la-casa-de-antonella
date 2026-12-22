# La Casa de Antonella & Eventos Antonella — Sitio Web Oficial

> **Donde crear y celebrar se vuelve experiencia**  
> Cancún, Quintana Roo, México | Teléfono y WhatsApp: **+52 477 792 7152**  
> Talleres (**La Casa de Antonella**): [@lacasadeantonellamx](https://www.instagram.com/lacasadeantonellamx/)  
> Eventos y Catering (**Eventos Antonella**): [@eventos_antonella25](https://www.instagram.com/eventos_antonella25/)

## Arquitectura unificada

- **La Casa de Antonella** (`/talleres`, `/talleres/:slug`, `/proximas-experiencias`): Talleres creativos en Cancún (diseño floral, pintura, ediciones de temporada como Calabaza Floral y sesiones grupales).
- **Eventos Antonella** (`/eventos` y alias `/experiencias-privadas`): Banquetes completos, mesas de postres y dulces, canapés, charcutería, coffee break, mobiliario, cristalería, diseño floral y arcos orgánicos.
- **Secciones compartidas**: `/` (Inicio unificado), `/esencia`, `/galeria` (filtrable entre Talleres y Eventos/Catering con fotografías reales de Google Drive), `/preguntas-frecuentes`, `/contacto`, `/privacidad` y página `404` personalizada.

## Comandos

```bash
npm install
npm run dev                     # Desarrollo local
npm run build                   # TypeScript + build de producción en dist/
GITHUB_PAGES=true npm run build # Build con base /la-casa-de-antonella/
npm run preview                 # Vista previa local del build de producción
```
