import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { getCookieConsent, saveCookieConsent } from '../utils/cookies';
import { initAnalyticsIfConsented } from '../services/analytics';
import { BRAND_CONFIG } from '../config/brand';

export function PrivacyPage() {
  usePageMeta({
    title: 'Privacidad, cookies y seguridad',
    description:
      'Política de privacidad, gestión de cookies y protocolos de seguridad de La Casa de Antonella en Cancún.',
    path: '/privacidad',
  });

  const [analyticsEnabled, setAnalyticsEnabled] = useState<boolean>(
    () => getCookieConsent()?.analytics ?? false
  );
  const [saved, setSaved] = useState(false);

  const handleSave = (nextAnalytics: boolean) => {
    saveCookieConsent(nextAnalytics);
    setAnalyticsEnabled(nextAnalytics);
    if (nextAnalytics) {
      initAnalyticsIfConsented();
    }
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2500);
  };

  return (
    <section className="page-transition bg-[#FAF7F2] pt-32 pb-24 transition-colors duration-300 dark:bg-[#1A1512] sm:pt-40 sm:pb-32">
      <div className="mx-auto max-w-3xl px-4 xs:px-5 sm:px-8">
        <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.24em] text-[#7E8C74] dark:text-[#A4B598]">
          <ShieldCheck className="h-4 w-4" />
          Privacidad y seguridad
        </span>
        <h1 className="mt-3 font-editorial text-4xl font-light text-[#2E2620] dark:text-[#F4EDE4] sm:text-5xl">
          Política de privacidad y cookies
        </h1>

        <div className="mt-8 space-y-8 text-sm leading-[1.9] font-light text-[#5D4D41] dark:text-[#CFC2B6]">
          <section className="space-y-3">
            <h2 className="font-editorial text-2xl font-normal text-[#2E2620] dark:text-[#F4EDE4]">
              1. Uso de tus datos de contacto
            </h2>
            <p>
              Los datos que ingresas en el formulario de reservación (nombre, medio de contacto y
              experiencia de interés) se validan en tu navegador y se utilizan exclusivamente para
              redactar tu mensaje directo hacia nuestro canal oficial de WhatsApp (
              {BRAND_CONFIG.phone.display}) o nuestros perfiles de Instagram (
              {BRAND_CONFIG.instagram.workshops.handle} y {BRAND_CONFIG.instagram.events.handle}
              ). No vendemos ni compartimos tu información con terceros.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-editorial text-2xl font-normal text-[#2E2620] dark:text-[#F4EDE4]">
              2. Protección y cookies utilizadas
            </h2>
            <p>
              Nuestras cookies se emiten con los atributos de seguridad{' '}
              <code className="rounded bg-[#F2EBE0] px-1.5 py-0.5 text-xs dark:bg-[#2B231E]">
                SameSite=Lax
              </code>{' '}
              y{' '}
              <code className="rounded bg-[#F2EBE0] px-1.5 py-0.5 text-xs dark:bg-[#2B231E]">
                Secure
              </code>{' '}
              sobre HTTPS. Únicamente almacenamos preferencias esenciales de privacidad y tu
              elección sobre analítica anónima.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-editorial text-2xl font-normal text-[#2E2620] dark:text-[#F4EDE4]">
              3. Preferencias de analítica
            </h2>
            <div className="rounded-sm border border-[#E4D8C7] bg-[#F2EBE0]/65 p-5 dark:border-[#362D27] dark:bg-[#211B17]">
              <p className="text-xs leading-relaxed text-[#5D4D41] dark:text-[#C8BAAC]">
                Estado actual de cookies analíticas:{' '}
                <strong className="font-medium text-[#2E2620] dark:text-[#FAF7F2]">
                  {analyticsEnabled ? 'Activadas con tu consentimiento' : 'Desactivadas (solo esenciales)'}
                </strong>
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => handleSave(true)}
                  className="btn-editorial cursor-pointer rounded-full bg-[#5D4D41] px-5 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#FAF7F2] dark:bg-[#E8D2C8] dark:text-[#1A1512]"
                >
                  Permitir analítica
                </button>
                <button
                  type="button"
                  onClick={() => handleSave(false)}
                  className="btn-editorial cursor-pointer rounded-full border border-[#D4C3AE] px-5 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#5D4D41] dark:border-[#453A32] dark:text-[#D9CCC0]"
                >
                  Mantener solo esenciales
                </button>
              </div>
              {saved && (
                <p className="mt-3 text-xs text-[#55634C] dark:text-[#A4B598]">
                  Preferencia guardada correctamente.
                </p>
              )}
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}
