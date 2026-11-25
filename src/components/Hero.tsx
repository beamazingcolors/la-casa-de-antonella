import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BotanicalMark } from './BrandEmblem';
import { assetUrl } from '../utils/assets';

interface HeroProps {
  onReserveClick: (experience?: string) => void;
}

export function Hero({ onReserveClick }: HeroProps) {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[96vh] flex-col justify-between overflow-hidden bg-[#2E2620]"
    >
      {/* Fotografía protagonista de fondo con animación lenta editorial */}
      <div className="absolute inset-0">
        <img
          src={assetUrl('images/hero-workshop.jpg')}
          alt="Mesa creativa de taller con flores frescas, pinceles y materiales artísticos en luz natural"
          fetchPriority="high"
          decoding="async"
          className="hero-bg-animate h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2E2620]/58 via-[#2E2620]/34 to-[#2E2620]/74" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2E2620]/54 via-transparent to-[#2E2620]/20" />
      </div>

      {/* Contenido principal limpio (sin globo ni dots innecesarios) */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 pt-32 pb-20 xs:px-5 sm:px-8 lg:px-10">
        <div className="max-w-3xl">
          <h1 className="hero-animate font-editorial text-5xl leading-[1.03] font-light tracking-[-0.01em] text-[#FAF7F2] sm:text-6xl md:text-7xl lg:text-[5.25rem]">
            Donde crear se vuelve{' '}
            <span className="italic font-normal text-[#F2DFD5]">experiencia</span>
          </h1>

          <p className="hero-animate-delay-1 mt-7 max-w-xl text-base leading-relaxed font-light text-[#FAF7F2]/92 sm:text-lg sm:leading-relaxed">
            Un espacio para descubrir tu creatividad, experimentar con nuevas ideas y regalarte
            momentos extraordinarios en Cancún.
          </p>

          <div className="hero-animate-delay-2 mt-10 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4">
            <Link
              to="/talleres"
              className="btn-editorial inline-flex items-center justify-center gap-2.5 rounded-full bg-[#FAF7F2] px-8 py-4 text-xs font-medium uppercase tracking-[0.16em] text-[#2E2620] hover:bg-[#F2EBE0]"
            >
              Descubre nuestros talleres
              <ArrowDown className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => onReserveClick()}
              className="btn-editorial inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full border border-[#FAF7F2]/70 bg-[#5D4D41]/45 px-8 py-4 text-xs font-medium uppercase tracking-[0.16em] text-[#FAF7F2] backdrop-blur-sm hover:border-[#FAF7F2] hover:bg-[#5D4D41]"
            >
              Reserva tu experiencia
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Transición visual limpia hacia la siguiente sección (sin dots) */}
      <div className="relative z-10 border-t border-[#FAF7F2]/18 bg-[#FAF7F2]/96 backdrop-blur-md transition-colors duration-300 dark:border-[#362D27] dark:bg-[#1A1512]/96">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-5 sm:flex-row sm:px-8 lg:px-10">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-[11px] font-medium uppercase tracking-[0.22em] text-[#6C5E53] dark:text-[#BFB1A4]">
            <span>Crear</span>
            <span className="h-3 w-px bg-[#D4C3AE] dark:bg-[#4A3E36]" aria-hidden="true" />
            <span>Disfrutar</span>
            <span className="h-3 w-px bg-[#D4C3AE] dark:bg-[#4A3E36]" aria-hidden="true" />
            <span>Conectar</span>
          </div>

          <div className="hidden items-center gap-2.5 md:flex">
            <BotanicalMark className="h-3.5 w-6" color="#7E8C74" />
            <span className="font-editorial text-base italic text-[#5D4D41] dark:text-[#E8D2C8]">
              Arte, comunidad y momentos con intención
            </span>
          </div>

          <a
            href="#esencia"
            className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#5D4D41] transition-colors hover:text-[#B66D50] dark:text-[#E8D2C8] dark:hover:text-[#FAF7F2]"
          >
            Explorar nuestra historia
            <ArrowDown className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
