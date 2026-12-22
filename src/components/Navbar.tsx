import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Phone, X } from 'lucide-react';
import { BrandEmblem } from './BrandEmblem';
import { BRAND_CONFIG } from '../config/brand';

interface NavbarProps {
  onReserveClick: (experience?: string) => void;
}

const NAV_LINKS = [
  { to: '/esencia', label: 'Esencia' },
  { to: '/talleres', label: 'Talleres' },
  { to: '/eventos', label: 'Eventos y Catering' },
  { to: '/proximas-experiencias', label: 'Próximas' },
  { to: '/galeria', label: 'Galería' },
  { to: '/preguntas-frecuentes', label: 'Preguntas' },
  { to: '/contacto', label: 'Contacto' },
];

export function Navbar({ onReserveClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const isHomeHero = location.pathname === '/';
  const transparentOverHero = isHomeHero && !scrolled && !mobileOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[100] transition-all duration-500 ${
          mobileOpen
            ? 'border-b border-[#E4D8C7] bg-[#FAF7F2] py-3'
            : !transparentOverHero
              ? 'border-b border-[#E4D8C7]/80 bg-[#FAF7F2]/95 py-3 shadow-[0_6px_28px_rgba(46,38,32,0.06)] backdrop-blur-md'
              : 'bg-gradient-to-b from-[#2E2620]/62 via-[#2E2620]/26 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 xs:px-5 sm:px-8 lg:px-10">
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C49589]"
            aria-label="Ir al inicio de La Casa de Antonella y Eventos Antonella"
          >
            <BrandEmblem light={transparentOverHero} />
          </Link>

          {/* Navegación escritorio */}
          <nav
            className="hidden items-center gap-5 lg:flex xl:gap-7"
            aria-label="Navegación principal"
          >
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `relative whitespace-nowrap py-1 text-[13px] font-normal tracking-[0.05em] transition-colors duration-300 ${
                    transparentOverHero
                      ? isActive
                        ? 'text-white after:absolute after:inset-x-0 after:bottom-0 after:h-[1px] after:bg-[#E8D2C8]'
                        : 'text-[#FAF7F2]/92 hover:text-white'
                      : isActive
                        ? 'text-[#B66D50] after:absolute after:inset-x-0 after:bottom-0 after:h-[1px] after:bg-[#B66D50]'
                        : 'text-[#5D4D41] hover:text-[#B66D50]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* CTA Reservar escritorio */}
          <div className="hidden items-center lg:flex">
            <button
              type="button"
              onClick={() => onReserveClick()}
              className={`btn-editorial cursor-pointer rounded-full px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] ${
                transparentOverHero
                  ? 'border border-[#FAF7F2]/65 bg-[#FAF7F2]/15 text-[#FAF7F2] backdrop-blur-sm hover:bg-[#FAF7F2] hover:text-[#2E2620]'
                  : 'bg-[#5D4D41] text-[#FAF7F2] hover:bg-[#43372E]'
              }`}
            >
              Reservar
            </button>
          </div>

          {/* Botón menú móvil */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full transition-colors lg:hidden ${
              transparentOverHero
                ? 'text-[#FAF7F2] hover:bg-white/10'
                : 'text-[#2E2620] hover:bg-[#F2EBE0]'
            }`}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Menú desplegable móvil (capa opaca independiente sobre cualquier contenido) */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menú de navegación móvil"
          style={{ backgroundColor: '#FAF7F2' }}
          className="fixed inset-0 z-[90] flex flex-col justify-between overflow-y-auto px-6 pt-28 pb-10 lg:hidden"
        >
          <nav className="flex flex-col gap-3.5" aria-label="Navegación móvil">
            <NavLink
              to="/"
              end
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `border-b border-[#E4D8C7]/75 pb-3 font-editorial text-3xl font-light transition-colors ${
                  isActive ? 'text-[#B66D50]' : 'text-[#2E2620] hover:text-[#B66D50]'
                }`
              }
            >
              Inicio
            </NavLink>
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `border-b border-[#E4D8C7]/75 pb-3 font-editorial text-3xl font-light transition-colors ${
                    isActive ? 'text-[#B66D50]' : 'text-[#2E2620] hover:text-[#B66D50]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="space-y-4 pt-8">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onReserveClick();
              }}
              className="btn-editorial w-full cursor-pointer rounded-full bg-[#5D4D41] px-6 py-4 text-xs font-medium uppercase tracking-[0.18em] text-[#FAF7F2] hover:bg-[#43372E]"
            >
              Reservar o cotizar
            </button>
            <a
              href={BRAND_CONFIG.phone.telHref}
              className="flex items-center justify-center gap-2 text-xs tracking-[0.1em] text-[#6C5E53]"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>{BRAND_CONFIG.phone.display}</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
