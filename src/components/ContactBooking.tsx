import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../config/brand';
import { WORKSHOPS } from '../data/workshops';
import type { VisitMode } from '../types/experience';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { InstagramIcon } from './BrandEmblem';
import {
  escapeHtml,
  sanitizeUserInput,
  validateReservationInquiry,
  type ReservationValidationErrors,
} from '../utils/security';
import {
  getReservationRateLimitStatus,
  recordReservationAttempt,
  type RateLimitStatus,
} from '../utils/rateLimit';
import { trackEvent } from '../services/analytics';

interface ContactBookingProps {
  preselectedExperience: string;
  preselectedVisitMode: VisitMode;
  standalone?: boolean;
}

const VISIT_MODE_LABELS: Record<VisitMode, string> = {
  individual: 'Asistir individualmente',
  'amigas-grupo': 'Venir con amigas o grupo',
  'evento-privado': 'Organizar un evento privado o empresarial',
};

export function ContactBooking({
  preselectedExperience,
  preselectedVisitMode,
  standalone = false,
}: ContactBookingProps) {
  const [name, setName] = useState('');
  const [contactMethod, setContactMethod] = useState('');
  const [experienceInterest, setExperienceInterest] = useState(
    preselectedExperience || 'Próximos talleres disponibles'
  );
  const [visitMode, setVisitMode] = useState<VisitMode>(preselectedVisitMode);
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);
  const [errors, setErrors] = useState<ReservationValidationErrors>({});
  const [formBannerError, setFormBannerError] = useState<string | null>(null);
  const [submittedNotice, setSubmittedNotice] = useState(false);
  const [rateLimit, setRateLimit] = useState<RateLimitStatus>(() =>
    getReservationRateLimitStatus()
  );

  const reveal = useScrollReveal();
  const HeadingTag = standalone ? 'h1' : 'h2';

  useEffect(() => {
    if (preselectedExperience) {
      setExperienceInterest(preselectedExperience);
    }
  }, [preselectedExperience]);

  useEffect(() => {
    setVisitMode(preselectedVisitMode);
  }, [preselectedVisitMode]);

  // Actualizar estado del tope de solicitudes si hay cuenta regresiva activa
  useEffect(() => {
    if (rateLimit.allowed) return;
    const timer = window.setInterval(() => {
      setRateLimit(getReservationRateLimitStatus());
    }, 1000);
    return () => window.clearInterval(timer);
  }, [rateLimit.allowed]);

  // Aviso de salida segura si el usuario escribió datos sin enviar
  useEffect(() => {
    const isDirty = (name.trim().length > 0 || notes.trim().length > 0) && !submittedNotice;
    if (!isDirty) return;
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [name, notes, submittedNotice]);

  const composeSanitizedMessage = () => {
    const cleanName = sanitizeUserInput(name, 80);
    const cleanContact = sanitizeUserInput(contactMethod, 80);
    const cleanExp = sanitizeUserInput(experienceInterest, 120);
    const cleanNotes = sanitizeUserInput(notes, 500);

    // Escapar posibles fragmentos HTML maliciosos antes de compartir el texto
    const safeName = escapeHtml(cleanName);
    const safeContact = escapeHtml(cleanContact);
    const safeExp = escapeHtml(cleanExp);
    const safeNotes = escapeHtml(cleanNotes);

    const lines = [
      'Hola La Casa de Antonella,',
      safeName ? `Soy ${safeName}.` : '',
      `Me interesa: ${safeExp}.`,
      `Modalidad: ${VISIT_MODE_LABELS[visitMode]}.`,
      safeContact ? `Mi contacto: ${safeContact}.` : '',
      safeNotes ? `Detalles adicionales: ${safeNotes}` : '',
      '¿Podrían compartirme disponibilidad e información para reservar?',
    ].filter(Boolean);

    return lines.join('\n');
  };

  const validateCurrentForm = (): boolean => {
    const validation = validateReservationInquiry({
      name,
      contactMethod,
      experienceInterest,
      visitMode,
      notes,
    });
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      setFormBannerError('Revisa los campos marcados antes de enviar tu solicitud.');
      return false;
    }
    setFormBannerError(null);
    return true;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();

    if (!validateCurrentForm()) return;

    const currentLimit = getReservationRateLimitStatus();
    setRateLimit(currentLimit);
    if (!currentLimit.allowed) {
      setFormBannerError(
        currentLimit.reason === 'window-limit'
          ? `Alcanzaste el tope de ${currentLimit.maxRequests} solicitudes en 15 minutos. Por favor espera ${Math.ceil(currentLimit.retryAfterSeconds / 60)} min o llámanos directamente al ${BRAND_CONFIG.phone.display}.`
          : `Por seguridad, espera ${currentLimit.retryAfterSeconds} segundos antes de enviar otra solicitud.`
      );
      return;
    }

    const updatedLimit = recordReservationAttempt();
    setRateLimit(updatedLimit);
    setSubmittedNotice(true);

    trackEvent('reservation_request_whatsapp', {
      experience: sanitizeUserInput(experienceInterest, 80),
      visit_mode: visitMode,
    });

    const url = buildWhatsAppUrl(composeSanitizedMessage());
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopyForInstagram = async () => {
    if (!validateCurrentForm()) return;
    try {
      await navigator.clipboard.writeText(composeSanitizedMessage());
      setCopied(true);
      trackEvent('reservation_copy_dm', {
        experience: sanitizeUserInput(experienceInterest, 80),
      });
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setFormBannerError('No se pudo copiar automáticamente. Usa el botón de WhatsApp directo.');
    }
  };

  return (
    <section
      id="contacto"
      className={`bg-[#FAF7F2] transition-colors duration-300 dark:bg-[#1A1512] ${
        standalone ? 'pt-32 pb-24 sm:pt-40 sm:pb-32' : 'py-24 sm:py-32'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 xs:px-5 sm:px-8 lg:px-10">
        <div
          ref={reveal.ref}
          className={`reveal grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16 ${
            reveal.isVisible ? 'is-visible' : ''
          }`}
        >
          {/* Información y canales reales de contacto */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B66D50] dark:text-[#D99579]">
                Contacto y reservaciones
              </span>
              <HeadingTag className="mt-3 font-editorial text-4xl leading-[1.08] font-light text-[#2E2620] dark:text-[#F4EDE4] sm:text-5xl">
                Reserva tu lugar o diseña tu próxima experiencia
              </HeadingTag>
              <p className="mt-5 text-sm leading-[1.85] font-light text-[#6C5E53] dark:text-[#BFB1A4] sm:text-[15px]">
                Atendemos cada solicitud de forma cercana y personal. Compártenos qué experiencia
                te ilusiona vivir y te enviaremos disponibilidad, detalles e indicaciones para
                asegurar tu lugar.
              </p>

              <div className="mt-10 space-y-4 border-t border-[#E4D8C7] pt-8 dark:border-[#362D27]">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 rounded-sm border border-[#E4D8C7] bg-[#F2EBE0]/60 p-4 transition-all hover:border-[#7E8C74] hover:bg-[#F2EBE0] dark:border-[#362D27] dark:bg-[#221C18] dark:hover:border-[#A4B598]"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#7E8C74] text-[#FAF7F2]">
                    <MessageCircle className="h-4 w-4" />
                  </span>
                  <div className="flex-1">
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#5D4D41] dark:text-[#E8D2C8]">
                      WhatsApp oficial
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#2E2620] dark:text-[#FAF7F2]">
                      {BRAND_CONFIG.phone.display}
                    </p>
                    <p className="mt-0.5 text-xs font-light text-[#6C5E53] dark:text-[#BFB1A4]">
                      Respuesta directa para fechas disponibles y reservaciones
                    </p>
                  </div>
                  <ArrowUpRight className="mt-1 h-4 w-4 text-[#5D4D41] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-[#E8D2C8]" />
                </a>

                <a
                  href={BRAND_CONFIG.phone.telHref}
                  className="group flex items-start gap-4 rounded-sm border border-[#E4D8C7] bg-[#FAF7F2] p-4 transition-all hover:border-[#C49589] dark:border-[#362D27] dark:bg-[#1E1916]"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F2EBE0] text-[#5D4D41] dark:bg-[#2D2520] dark:text-[#E8D2C8]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div className="flex-1">
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#5D4D41] dark:text-[#E8D2C8]">
                      Teléfono de contacto
                    </p>
                    <p className="mt-0.5 text-sm font-light text-[#2E2620] dark:text-[#F4EDE4]">
                      {BRAND_CONFIG.phone.display}
                    </p>
                  </div>
                  <ArrowUpRight className="mt-1 h-4 w-4 text-[#5D4D41] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-[#E8D2C8]" />
                </a>

                <a
                  href={BRAND_CONFIG.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 rounded-sm border border-[#E4D8C7] bg-[#FAF7F2] p-4 transition-all hover:border-[#C49589] dark:border-[#362D27] dark:bg-[#1E1916]"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E8D2C8] text-[#5D4D41] dark:bg-[#3A2E28] dark:text-[#E8D2C8]">
                    <InstagramIcon className="h-4 w-4" />
                  </span>
                  <div className="flex-1">
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#5D4D41] dark:text-[#E8D2C8]">
                      Instagram oficial
                    </p>
                    <p className="mt-0.5 text-sm font-light text-[#6C5E53] dark:text-[#BFB1A4]">
                      {BRAND_CONFIG.instagram.handle} — Calendario mensual y talleres reales
                    </p>
                  </div>
                  <ArrowUpRight className="mt-1 h-4 w-4 text-[#5D4D41] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-[#E8D2C8]" />
                </a>

                <div className="flex items-start gap-4 p-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F2EBE0] text-[#5D4D41] dark:bg-[#2D2520] dark:text-[#E8D2C8]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#5D4D41] dark:text-[#E8D2C8]">
                      Ubicación de atención
                    </p>
                    <p className="mt-0.5 text-sm font-light text-[#2E2620] dark:text-[#F4EDE4]">
                      {BRAND_CONFIG.city}
                    </p>
                    <p className="mt-1 text-xs font-light text-[#7C6C60] dark:text-[#A99B8E]">
                      Al confirmar tu lugar compartimos el punto exacto de reunión e indicaciones de
                      llegada.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Formulario con validación estricta, estado de error y tope de solicitudes */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-[#E4D8C7] bg-[#F2EBE0]/65 p-6 transition-colors dark:border-[#362D27] dark:bg-[#211B17] sm:p-10"
            >
              <div className="flex flex-col justify-between gap-3 border-b border-[#E4D8C7] pb-6 dark:border-[#362D27] sm:flex-row sm:items-end">
                <div>
                  <h3 className="font-editorial text-3xl font-light text-[#2E2620] dark:text-[#F4EDE4]">
                    Solicitud de reservación o información
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed font-light text-[#6C5E53] dark:text-[#BFB1A4]">
                    Solo te pedimos los datos necesarios para darte seguimiento personalizado por
                    WhatsApp al {BRAND_CONFIG.phone.display}.
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#E9EDE6] px-3 py-1 text-[11px] font-medium text-[#55634C] dark:bg-[#2C3328] dark:text-[#B4C4A8]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {rateLimit.remaining}/{rateLimit.maxRequests} solicitudes disp.
                </span>
              </div>

              {/* Alerta global de error de validación o tope de solicitudes */}
              {formBannerError && (
                <div
                  role="alert"
                  className="mt-6 flex items-start gap-3 rounded-sm border border-[#B66D50]/50 bg-[#B66D50]/10 p-4 text-xs leading-relaxed text-[#7D3B23] dark:border-[#D99579]/50 dark:bg-[#B66D50]/15 dark:text-[#F3C6B4]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{formBannerError}</span>
                </div>
              )}

              <div className="mt-7 space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#5D4D41] dark:text-[#D9CCC0]"
                    >
                      Tu nombre *
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      required
                      maxLength={80}
                      autoComplete="name"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'booking-name-error' : undefined}
                      placeholder="Ej. Sofía Martínez"
                      className={`mt-2 w-full border-b bg-transparent px-1 py-2.5 text-sm text-[#2E2620] placeholder-[#9A8B7E] transition-colors focus:outline-none dark:text-[#F4EDE4] dark:placeholder-[#7F7268] ${
                        errors.name
                          ? 'border-[#B66D50] focus:border-[#B66D50]'
                          : 'border-[#D4C3AE] focus:border-[#5D4D41] dark:border-[#453A32] dark:focus:border-[#E8D2C8]'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="booking-name-error"
                        className="mt-1.5 text-xs text-[#A34B2D] dark:text-[#F0AD94]"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-contact"
                      className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#5D4D41] dark:text-[#D9CCC0]"
                    >
                      WhatsApp, teléfono o @Instagram
                    </label>
                    <input
                      id="booking-contact"
                      type="text"
                      maxLength={80}
                      value={contactMethod}
                      onChange={(e) => {
                        setContactMethod(e.target.value);
                        if (errors.contactMethod) {
                          setErrors((prev) => ({ ...prev, contactMethod: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.contactMethod)}
                      aria-describedby={errors.contactMethod ? 'booking-contact-error' : undefined}
                      placeholder="Ej. +52 998... o @tuusuario"
                      className={`mt-2 w-full border-b bg-transparent px-1 py-2.5 text-sm text-[#2E2620] placeholder-[#9A8B7E] transition-colors focus:outline-none dark:text-[#F4EDE4] dark:placeholder-[#7F7268] ${
                        errors.contactMethod
                          ? 'border-[#B66D50] focus:border-[#B66D50]'
                          : 'border-[#D4C3AE] focus:border-[#5D4D41] dark:border-[#453A32] dark:focus:border-[#E8D2C8]'
                      }`}
                    />
                    {errors.contactMethod && (
                      <p
                        id="booking-contact-error"
                        className="mt-1.5 text-xs text-[#A34B2D] dark:text-[#F0AD94]"
                      >
                        {errors.contactMethod}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-experience"
                    className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#5D4D41] dark:text-[#D9CCC0]"
                  >
                    Experiencia de interés *
                  </label>
                  <select
                    id="booking-experience"
                    value={experienceInterest}
                    onChange={(e) => setExperienceInterest(e.target.value)}
                    className="mt-2 w-full border-b border-[#D4C3AE] bg-transparent px-1 py-2.5 text-sm text-[#2E2620] transition-colors focus:border-[#5D4D41] focus:outline-none dark:border-[#453A32] dark:bg-[#211B17] dark:text-[#F4EDE4] dark:focus:border-[#E8D2C8]"
                  >
                    <option value="Próximos talleres disponibles">
                      Próximos talleres disponibles
                    </option>
                    {WORKSHOPS.map((w) => (
                      <option key={w.id} value={w.title}>
                        {w.title}
                      </option>
                    ))}
                    <option value="Florist Workshop: Corona de Flores">
                      Florist Workshop: Corona de Flores
                    </option>
                    <option value="Taller Vitralito & Pintura Botánica">
                      Taller Vitralito & Pintura Botánica
                    </option>
                    <option value="Taller de Resina Creativa">Taller de Resina Creativa</option>
                    <option value="Edición de Temporada — Arreglo Creativo">
                      Edición de Temporada — Arreglo Creativo
                    </option>
                    <option value="Experiencia privada / Evento petit personalizado">
                      Experiencia privada / Evento petit personalizado
                    </option>
                  </select>
                </div>

                <div>
                  <span className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#5D4D41] dark:text-[#D9CCC0]">
                    ¿Cómo te gustaría vivirlo?
                  </span>
                  <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    {(Object.keys(VISIT_MODE_LABELS) as VisitMode[]).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setVisitMode(mode)}
                        className={`btn-editorial cursor-pointer rounded-sm border px-3.5 py-2.5 text-left text-xs ${
                          visitMode === mode
                            ? 'border-[#5D4D41] bg-[#5D4D41] text-[#FAF7F2] dark:border-[#E8D2C8] dark:bg-[#E8D2C8] dark:text-[#1A1512]'
                            : 'border-[#D4C3AE] bg-[#FAF7F2]/80 text-[#5D4D41] hover:border-[#5D4D41] dark:border-[#453A32] dark:bg-[#1A1512]/80 dark:text-[#D9CCC0]'
                        }`}
                      >
                        {mode === 'individual'
                          ? 'Individual'
                          : mode === 'amigas-grupo'
                            ? 'Con amigas / grupo'
                            : 'Evento privado'}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="booking-notes"
                      className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#5D4D41] dark:text-[#D9CCC0]"
                    >
                      Cuéntanos un poco más (opcional)
                    </label>
                    <span className="text-[10px] text-[#7C6C60] dark:text-[#9A8B7E]">
                      {notes.length}/500
                    </span>
                  </div>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    maxLength={500}
                    value={notes}
                    onChange={(e) => {
                      setNotes(e.target.value);
                      if (errors.notes) setErrors((prev) => ({ ...prev, notes: undefined }));
                    }}
                    aria-invalid={Boolean(errors.notes)}
                    aria-describedby={errors.notes ? 'booking-notes-error' : undefined}
                    placeholder="Número aproximado de personas, ocasión especial o mes en que te gustaría asistir..."
                    className="mt-2 w-full resize-none border-b border-[#D4C3AE] bg-transparent px-1 py-2 text-sm text-[#2E2620] placeholder-[#9A8B7E] transition-colors focus:border-[#5D4D41] focus:outline-none dark:border-[#453A32] dark:text-[#F4EDE4] dark:placeholder-[#7F7268] dark:focus:border-[#E8D2C8]"
                  />
                  {errors.notes && (
                    <p
                      id="booking-notes-error"
                      className="mt-1.5 text-xs text-[#A34B2D] dark:text-[#F0AD94]"
                    >
                      {errors.notes}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  disabled={!rateLimit.allowed}
                  className="btn-editorial inline-flex flex-1 cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#5D4D41] px-7 py-4 text-xs font-medium uppercase tracking-[0.16em] text-[#FAF7F2] hover:bg-[#43372E] disabled:cursor-not-allowed disabled:opacity-55 dark:bg-[#E8D2C8] dark:text-[#1A1512] dark:hover:bg-[#FAF7F2]"
                >
                  <MessageCircle className="h-4 w-4" />
                  {rateLimit.allowed
                    ? 'Enviar solicitud por WhatsApp'
                    : `Espera ${rateLimit.retryAfterSeconds}s`}
                </button>

                <button
                  type="button"
                  onClick={handleCopyForInstagram}
                  className="btn-editorial inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-[#D4C3AE] bg-[#FAF7F2] px-5 py-4 text-xs font-medium uppercase tracking-[0.14em] text-[#5D4D41] hover:border-[#5D4D41] dark:border-[#453A32] dark:bg-[#1A1512] dark:text-[#D9CCC0] dark:hover:border-[#E8D2C8]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#7E8C74]" />
                      Mensaje copiado
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copiar para DM
                    </>
                  )}
                </button>
              </div>

              <p className="mt-4 text-[11px] leading-relaxed font-light text-[#6C5E53] dark:text-[#BFB1A4]">
                Tus entradas se validan y sanitizan localmente antes de abrir WhatsApp directo al{' '}
                {BRAND_CONFIG.phone.display}. Para proteger la atención del estudio existe un tope
                de {rateLimit.maxRequests} solicitudes cada 15 minutos.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
