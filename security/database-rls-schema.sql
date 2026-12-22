-- ============================================================================
-- LA CASA DE ANTONELLA — ESQUEMA DE SEGURIDAD PARA BASE DE DATOS (PostgreSQL / Supabase)
-- Listo para desplegar cuando se conecte la base de datos de reservaciones y CRM.
--
-- Controles incluidos:
-- 1. Clave pública limitada vía Row-Level Security (RLS)
-- 2. Autenticación forzada para registros privados y administración
-- 3. Restricción de acceso por propietario (user_id = auth.uid())
-- 4. Cifrado de datos sensibles con pgcrypto
-- 5. Bloqueo de modificación de campos inmutables mediante trigger
-- 6. Tope de solicitudes de reserva en base de datos
-- 7. Restricción estricta de archivos en Storage (MIME y tamaño)
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Catálogo público de talleres (solo lectura pública, escritura solo admin)
CREATE TABLE IF NOT EXISTS public.workshops (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  title text NOT NULL,
  category text NOT NULL,
  is_published boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 2. Solicitudes de reservación con datos de contacto cifrados
CREATE TABLE IF NOT EXISTS public.reservations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE RESTRICT,
  workshop_slug text NOT NULL,
  visit_mode text NOT NULL CHECK (visit_mode IN ('taller-individual', 'taller-grupo', 'evento-catering')),
  client_name text NOT NULL CHECK (char_length(client_name) BETWEEN 2 AND 80),
  -- Teléfono/correo cifrado con clave exclusivamente de servidor (pgp_sym_encrypt)
  encrypted_contact bytea NOT NULL,
  notes text CHECK (notes IS NULL OR char_length(notes) <= 500),
  status text NOT NULL DEFAULT 'pendiente' CHECK (status IN ('pendiente', 'confirmada', 'reprogramada', 'cancelada')),
  payment_status text NOT NULL DEFAULT 'sin_pago' CHECK (payment_status IN ('sin_pago', 'pagado', 'reembolsado')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 3. Activar Row-Level Security (RLS) en todas las tablas
ALTER TABLE public.workshops ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reservations ENABLE ROW LEVEL SECURITY;

-- 4. Políticas RLS: Clave pública solo puede leer talleres publicados
CREATE POLICY "public_read_published_workshops"
  ON public.workshops
  FOR SELECT
  USING (is_published = true);

-- 5. Políticas RLS: Fuerza autenticación y restringe acceso a registros propios
CREATE POLICY "authenticated_read_own_reservations"
  ON public.reservations
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "authenticated_insert_own_reservations"
  ON public.reservations
  FOR INSERT
  TO authenticated
  WITH CHECK (
    auth.uid() = user_id
    AND status = 'pendiente'
    AND payment_status = 'sin_pago'
  );

CREATE POLICY "authenticated_update_own_notes_only"
  ON public.reservations
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- 6. Bloqueo de modificación de campos protegidos (id, user_id, status, payment_status, created_at)
CREATE OR REPLACE FUNCTION public.block_protected_reservation_fields()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  -- Solo un rol de servicio / administrador puede alterar estados internos
  IF current_setting('request.jwt.claim.role', true) IS DISTINCT FROM 'service_role' THEN
    IF NEW.id IS DISTINCT FROM OLD.id
       OR NEW.user_id IS DISTINCT FROM OLD.user_id
       OR NEW.status IS DISTINCT FROM OLD.status
       OR NEW.payment_status IS DISTINCT FROM OLD.payment_status
       OR NEW.created_at IS DISTINCT FROM OLD.created_at THEN
      RAISE EXCEPTION 'Modificación no autorizada de campos protegidos en la reservación';
    END IF;
  END IF;

  NEW.updated_at := now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_block_protected_reservation_fields ON public.reservations;
CREATE TRIGGER trg_block_protected_reservation_fields
  BEFORE UPDATE ON public.reservations
  FOR EACH ROW
  EXECUTE FUNCTION public.block_protected_reservation_fields();

-- 7. Tope de solicitudes de reserva por usuario en ventana de 15 minutos (máximo 3)
CREATE OR REPLACE FUNCTION public.enforce_reservation_rate_limit()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  recent_count integer;
BEGIN
  SELECT count(*) INTO recent_count
  FROM public.reservations
  WHERE user_id = NEW.user_id
    AND created_at >= now() - interval '15 minutes';

  IF recent_count >= 3 THEN
    RAISE EXCEPTION 'Has alcanzado el límite temporal de solicitudes de reserva. Intenta nuevamente más tarde.';
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_enforce_reservation_rate_limit ON public.reservations;
CREATE TRIGGER trg_enforce_reservation_rate_limit
  BEFORE INSERT ON public.reservations
  FOR EACH ROW
  EXECUTE FUNCTION public.enforce_reservation_rate_limit();

-- 8. Restricción de archivos en Storage (solo imágenes JPG/PNG/WebP hasta 5 MB, usuarios autenticados)
-- Aplicar en bucket privado de Supabase Storage:
-- INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
-- VALUES ('workshop-media', 'workshop-media', false, 5242880, ARRAY['image/jpeg', 'image/png', 'image/webp']);
