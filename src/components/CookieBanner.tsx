import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Cookie } from 'lucide-react';
import { getCookieConsent, saveCookieConsent } from '../utils/cookies';
import { initAnalyticsIfConsented } from '../services/analytics';

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const existing = getCookieConsent();
    if (!existing) {
      setVisible(true);
    } else if (existing.analytics) {
      initAnalyticsIfConsented();
    }
  }, []);

  const handleChoice = (acceptAnalytics: boolean) => {
    saveCookieConsent(acceptAnalytics);
    if (acceptAnalytics) {
      initAnalyticsIfConsented();
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      role="dialog"
      aria-label="Preferencias de cookies"
      aria-live="polite"
      className="fixed right-4 bottom-4 left-4 z-50 mx-auto max-w-xl border border-[#D4C3AE] bg-[#FAF7F2]/98 p-5 shadow-[0_20px_50px_rgba(46,38,32,0.18)] backdrop-blur-md dark:border-[#453A32] dark:bg-[#221C18]/98 sm:right-auto sm:left-6 sm:bottom-6 sm:p-6"
    >
      <div className="flex items-start gap-3.5">
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F2EBE0] text-[#5D4D41] dark:bg-[#312822] dark:text-[#E8D2C8]">
          <Cookie className="h-4 w-4" aria-hidden="true" />
        </span>

        <div className="space-y-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#2E2620] dark:text-[#F4EDE4]">
              Uso responsable de cookies
            </p>
            <p className="mt-1.5 text-xs leading-relaxed font-light text-[#5D4D41]">
              Usamos cookies esenciales para proteger tus solicitudes y mejorar la experiencia de
              navegación. Con tu permiso, también usamos analítica anónima para optimizar el sitio.{' '}
              <Link
                to="/privacidad"
                className="underline decoration-[#C49589] underline-offset-4 hover:text-[#2E2620] dark:hover:text-white"
              >
                Ver política de privacidad
              </Link>
              .
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => handleChoice(true)}
              className="btn-editorial cursor-pointer rounded-full bg-[#5D4D41] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#FAF7F2] hover:bg-[#43372E] dark:bg-[#E8D2C8] dark:text-[#1A1512]"
            >
              Aceptar todas
            </button>
            <button
              type="button"
              onClick={() => handleChoice(false)}
              className="btn-editorial cursor-pointer rounded-full border border-[#D4C3AE] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#5D4D41] hover:border-[#5D4D41] dark:border-[#4A3E36] dark:text-[#D9CCC0] dark:hover:border-[#E8D2C8]"
            >
              Solo esenciales
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
