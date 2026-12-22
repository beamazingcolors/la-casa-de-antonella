import { Link } from 'react-router-dom';
import { MessageCircle, Phone } from 'lucide-react';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../config/brand';
import { BrandEmblem, InstagramIcon } from './BrandEmblem';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E4D8C7] bg-[#F2EBE0] text-[#5D4D41]">
      <div className="mx-auto max-w-7xl px-4 py-16 xs:px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <BrandEmblem />
            <p className="max-w-sm text-sm leading-relaxed font-light text-[#6C5E53]">
              {BRAND_CONFIG.slogan}. Talleres creativos con{' '}
              <strong className="font-medium text-[#2E2620]">La Casa de Antonella</strong> y
              montaje, mobiliario y catering con{' '}
              <strong className="font-medium text-[#2E2620]">Eventos Antonella</strong> en{' '}
              {BRAND_CONFIG.city}.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#2E2620]">
              Explorar
            </p>
            <ul className="mt-4 space-y-2.5 text-sm font-light">
              <li>
                <Link to="/esencia" className="transition-colors hover:text-[#B66D50]">
                  Nuestra esencia
                </Link>
              </li>
              <li>
                <Link to="/talleres" className="transition-colors hover:text-[#B66D50]">
                  Talleres — La Casa de Antonella
                </Link>
              </li>
              <li>
                <Link to="/eventos" className="transition-colors hover:text-[#B66D50]">
                  Eventos y Catering — Eventos Antonella
                </Link>
              </li>
              <li>
                <Link to="/proximas-experiencias" className="transition-colors hover:text-[#B66D50]">
                  Próximas experiencias
                </Link>
              </li>
              <li>
                <Link to="/galeria" className="transition-colors hover:text-[#B66D50]">
                  Galería real
                </Link>
              </li>
              <li>
                <Link to="/preguntas-frecuentes" className="transition-colors hover:text-[#B66D50]">
                  Preguntas frecuentes
                </Link>
              </li>
              <li>
                <Link to="/privacidad" className="transition-colors hover:text-[#B66D50]">
                  Privacidad y cookies
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#2E2620]">
              Contacto y redes
            </p>
            <div className="mt-4 space-y-3 text-sm font-light">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 transition-colors hover:text-[#B66D50]"
              >
                <MessageCircle className="h-4 w-4 text-[#7E8C74]" />
                <span>WhatsApp {BRAND_CONFIG.phone.display}</span>
              </a>
              <a
                href={BRAND_CONFIG.phone.telHref}
                className="flex items-center gap-2.5 transition-colors hover:text-[#B66D50]"
              >
                <Phone className="h-4 w-4 text-[#B66D50]" />
                <span>Teléfono {BRAND_CONFIG.phone.display}</span>
              </a>
              <a
                href={BRAND_CONFIG.instagram.workshops.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 transition-colors hover:text-[#B66D50]"
              >
                <InstagramIcon className="h-4 w-4 text-[#B66D50]" />
                <span>Talleres: {BRAND_CONFIG.instagram.workshops.handle}</span>
              </a>
              <a
                href={BRAND_CONFIG.instagram.events.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 transition-colors hover:text-[#B66D50]"
              >
                <InstagramIcon className="h-4 w-4 text-[#7E8C74]" />
                <span>Eventos: {BRAND_CONFIG.instagram.events.handle}</span>
              </a>
              <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 text-xs text-[#6C5E53]">
                <a
                  href={BRAND_CONFIG.facebook.workshopsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[#D4C3AE] underline-offset-4 transition-colors hover:text-[#2E2620]"
                >
                  Facebook Talleres
                </a>
                <a
                  href={BRAND_CONFIG.facebook.eventsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[#D4C3AE] underline-offset-4 transition-colors hover:text-[#2E2620]"
                >
                  Facebook Eventos
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#E4D8C7] pt-8 text-xs font-light text-[#6C5E53] sm:flex-row">
          <p>
            © {year} {BRAND_CONFIG.name}. Todos los derechos reservados.
          </p>
          <p>{BRAND_CONFIG.city} — Talleres, eventos y catering</p>
        </div>
      </div>
    </footer>
  );
}
