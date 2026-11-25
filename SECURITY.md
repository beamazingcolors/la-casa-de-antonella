# Protocolos de Seguridad — La Casa de Antonella

Este documento detalla los controles de seguridad implementados activamente en el sitio web y los planos listos para despliegue en servidor y base de datos.

## 1. Controles activos en Frontend y Hosting

| Protocolo | Implementación | Archivo |
|---|---|---|
| **Cabeceras HTTP de seguridad** | `Strict-Transport-Security`, `Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `COOP`, `CORP` | `public/_headers`, `netlify.toml`, `vercel.json` |
| **Fuerza HTTPS** | Redirección 301 en hosting + guardia de protocolo en cliente para producción | `netlify.toml`, `src/utils/httpsGuard.ts` |
| **Oculta claves API** | Separación estricta `VITE_*` (solo público) vs. secretos de servidor; cero claves privadas en el bundle | `.env.example`, `src/config/brand.ts` |
| **Elimina secretos de Git** | `.gitignore` bloquea `.env`, `.env.*`, `*.pem`, `*.key`, `credentials.json`, `secrets/` | `.gitignore` |
| **Valida entradas y escapa contenido** | Validación estricta de longitud/formato, sanitización de control/HTML y escape XSS | `src/utils/security.ts`, `src/components/ContactBooking.tsx` |
| **Tope de solicitudes de reserva** | Máximo 3 solicitudes por ventana de 15 minutos + espera de 30 s entre envíos | `src/utils/rateLimit.ts`, `src/components/ContactBooking.tsx` |
| **Protege cookies** | Lista blanca estricta, `SameSite=Lax`, `Secure` en HTTPS, sin PII ni tokens en JS | `src/utils/cookies.ts`, `src/components/CookieBanner.tsx` |
| **Restricción de archivos** | Validador listo con lista blanca de MIME (`JPG/PNG/WebP`), sanitización de nombre y tope de 5 MB | `src/utils/security.ts` |
| **Analítica con consentimiento** | GA4 bloqueado por defecto; solo se carga tras consentimiento explícito de cookies analíticas | `src/services/analytics.ts` |

## 2. Controles preparados para Backend y Base de Datos (sin simular conexiones falsas)

Cuando el negocio conecte PostgreSQL/Supabase y endpoints serverless:

- **Clave pública DB + Row-Level Security (RLS):** `security/database-rls-schema.sql` habilita `ENABLE ROW LEVEL SECURITY` en todas las tablas; la clave pública anónima (`VITE_PUBLIC_DB_ANON_KEY`) únicamente permite leer talleres publicados.
- **Fuerza la autenticación y restringe acceso a registros:** Políticas RLS `TO authenticated` filtrando estrictamente por `auth.uid() = user_id`.
- **Bloquea la modificación de campos:** Trigger `trg_block_protected_reservation_fields` impide modificar `id`, `user_id`, `status`, `payment_status` o `created_at` fuera de `service_role`.
- **Cifrado de datos:** `pgcrypto` (`pgp_sym_encrypt`) cifra información de contacto con `DB_ENCRYPTION_KEY` almacenada únicamente en servidor.
- **Parametrización de consultas y límite de API:** `security/api-booking-handler.ts` usa parámetros `$1..$7` (cero concatenación SQL), rate limiting por IP (HTTP 429) y cookies de sesión con `HttpOnly; Secure; SameSite=Strict`.
- **Restricción de archivos en Storage:** Política de bucket comentada y lista para limitar MIME y tamaño máximo (5 MB) solo a usuarios autenticados.
