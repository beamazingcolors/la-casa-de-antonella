import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BotanicalMark } from './BrandEmblem';
import { assetUrl } from '../utils/assets';
import { useImageLightbox } from '../context/ImageLightboxContext';

export function Hero() {
  const { openLightbox } = useImageLightbox();
  const heroSrc = assetUrl('images/hero-principal.jpg');
  const heroAlt =
    'Montaje real de mesa con cristalería, flores frescas y detalles de Eventos Antonella y La Casa de Antonella en Cancún';

  return (
    <section
      id="inicio"
      className="relative flex min-h-[94vh] flex-col justify-between overflow-hidden bg-[#2E2620]"
    >
      {/* Fotografía real protagonista (clic en área de fondo abre el visor de imagen) */}
      <div
        className="absolute inset-0 cursor-zoom-in"
        onClick={() =>
          openLightbox({
            src: heroSrc,
            alt: heroAlt,
            label: 'Eventos Antonella y La Casa de Antonella',
            caption: 'Montaje editorial de mesa con cristalería cobalto y flores frescas en Cancún',
          })
        }
      >
        <img
          src={heroSrc}
          alt={heroAlt}
          fetchPriority="high"
          decoding="async"
          className="hero-bg-animate h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2E2620]/66 via-[#2E2620]/44 to-[#2E2620]/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2E2620]/68 via-[#2E2620]/28 to-transparent" />
      </div>

      {/* Contenido principal unificado */}
      <div className="pointer-events-none relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 pt-32 pb-20 xs:px-5 sm:px-8 lg:px-10">
        <div className="pointer-events-auto max-w-3xl">
          <h1 className="hero-animate font-editorial text-5xl leading-[1.03] font-light tracking-[-0.01em] text-[#FAF7F2] sm:text-6xl md:text-7xl lg:text-[5.1rem]">
            Donde crear y celebrar se vuelve{' '}
            <span className="italic font-normal text-[#F2DFD5]">experiencia</span>
          </h1>

          <p className="hero-animate-delay-1 mt-7 max-w-2xl text-base leading-relaxed font-light text-[#FAF7F2]/94 sm:text-lg sm:leading-relaxed">
            Somos un mismo espacio en Cancún: vive talleres creativos con{' '}
            <strong className="font-medium text-white">La Casa de Antonella</strong> o diseña tu
            celebración, montaje y catering con{' '}
            <strong className="font-medium text-white">Eventos Antonella</strong>.
          </p>

          <div className="hero-animate-delay-2 mt-10 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Link
              to="/talleres"
              className="btn-editorial inline-flex items-center justify-center gap-2.5 bg-[#FAF7F2] px-7 py-4 text-xs font-medium uppercase tracking-[0.15em] text-[#2E2620] hover:bg-[#F2EBE0]"
            >
              Talleres — La Casa de Antonella
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              to="/eventos"
              className="btn-editorial inline-flex items-center justify-center gap-2.5 border border-[#FAF7F2]/75 bg-[#5D4D41]/60 px-7 py-4 text-xs font-medium uppercase tracking-[0.15em] text-[#FAF7F2] backdrop-blur-sm hover:border-[#FAF7F2] hover:bg-[#5D4D41]"
            >
              Eventos y Catering — Eventos Antonella
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Transición limpia hacia Nuestra esencia (sin píldoras ni puntos) */}
      <div className="relative z-10 border-t border-[#FAF7F2]/18 bg-[#FAF7F2]/96 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-5 sm:flex-row sm:px-8 lg:px-10">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-[11px] font-medium uppercase tracking-[0.22em] text-[#6C5E53]">
            <span>Crear</span>
            <span className="h-3 w-px bg-[#D4C3AE]" aria-hidden="true" />
            <span>Celebrar</span>
            <span className="h-3 w-px bg-[#D4C3AE]" aria-hidden="true" />
            <span>Conectar</span>
          </div>

          <div className="hidden items-center gap-2.5 md:flex">
            <BotanicalMark className="h-3.5 w-6" color="#7E8C74" />
            <span className="font-editorial text-base italic text-[#5D4D41]">
              La Casa de Antonella y Eventos Antonella en Cancún
            </span>
          </div>

          <a
            href="#esencia"
            className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#5D4D41] transition-colors hover:text-[#B66D50]"
          >
            Explorar nuestra esencia
            <ArrowDown className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
