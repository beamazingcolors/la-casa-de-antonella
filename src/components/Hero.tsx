import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BotanicalMark } from './BrandEmblem';
import { ClickableImage } from './ClickableImage';
import { assetUrl } from '../utils/assets';
import { useImageLightbox } from '../context/ImageLightboxContext';

export function Hero() {
  const { openLightbox } = useImageLightbox();
  const heroSrc = assetUrl('images/hero-principal.jpg');
  const heroAlt =
    'Montaje real de mesa con cristalería azul, flores frescas y detalles de Eventos Antonella en Cancún';
  const showcaseSrc = assetUrl('images/taller-flores-otono.jpg');
  const showcaseAlt =
    'Mesa real del Taller Calabaza Floral con flores frescas de temporada en La Casa de Antonella';

  return (
    <section
      id="inicio"
      className="relative flex min-h-[94vh] flex-col justify-between overflow-hidden bg-[#3B3028]"
    >
      {/* Fotografía real protagonista de fondo (clic en el fondo abre el visor ampliado) */}
      <div
        className="absolute inset-0 cursor-zoom-in"
        onClick={() =>
          openLightbox({
            src: heroSrc,
            alt: heroAlt,
            label: 'Eventos Antonella',
            caption: 'Montaje real de mesa con cristalería cobalto y flores frescas en Cancún',
            actionLabel: 'Ir a Eventos y Catering',
            actionTo: '/eventos',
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
        <div className="absolute inset-0 bg-gradient-to-b from-[#2E2620]/55 via-[#2E2620]/38 to-[#2E2620]/72" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2E2620]/66 via-[#2E2620]/30 to-[#2E2620]/15" />
      </div>

      {/* Contenido principal con fotografía editorial enmarcada a la derecha */}
      <div className="pointer-events-none relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-4 pt-28 pb-16 xs:px-5 sm:px-8 sm:pt-32 lg:px-10">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="pointer-events-auto lg:col-span-7">
            <h1 className="hero-animate font-editorial text-5xl leading-[1.03] font-light tracking-[-0.01em] text-[#FAF7F2] sm:text-6xl md:text-7xl lg:text-[4.8rem]">
              Donde crear y celebrar se vuelve{' '}
              <span className="font-normal italic text-[#F2DFD5]">experiencia</span>
            </h1>

            <p className="hero-animate-delay-1 mt-6 max-w-xl text-base leading-relaxed font-light text-[#FAF7F2]/94 sm:text-lg sm:leading-relaxed">
              Somos un mismo espacio en Cancún: vive talleres creativos con{' '}
              <strong className="font-medium text-white">La Casa de Antonella</strong> o diseña tu
              celebración, montaje y catering con{' '}
              <strong className="font-medium text-white">Eventos Antonella</strong>.
            </p>

            <div className="hero-animate-delay-2 mt-9 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Link
                to="/talleres"
                className="btn-editorial inline-flex items-center justify-center gap-2.5 rounded-full bg-[#FAF7F2] px-7 py-4 text-xs font-medium uppercase tracking-[0.15em] text-[#2E2620] shadow-[0_12px_30px_rgba(46,38,32,0.22)] hover:bg-[#F2EBE0]"
              >
                Talleres — La Casa de Antonella
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/eventos"
                className="btn-editorial inline-flex items-center justify-center gap-2.5 rounded-full border border-[#FAF7F2]/80 bg-[#5D4D41]/55 px-7 py-4 text-xs font-medium uppercase tracking-[0.15em] text-[#FAF7F2] backdrop-blur-sm hover:border-[#FAF7F2] hover:bg-[#5D4D41]"
              >
                Eventos y Catering — Eventos Antonella
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Fotografía destacada de talleres para equilibrar el encabezado */}
          <div className="hero-animate-delay-2 pointer-events-auto lg:col-span-5">
            <div className="mx-auto max-w-[380px] overflow-hidden rounded-2xl border border-[#FAF7F2]/25 bg-[#FAF7F2]/95 p-3 shadow-[0_24px_60px_rgba(24,18,14,0.34)] backdrop-blur-md lg:ml-auto lg:mr-0">
              <ClickableImage
                src={showcaseSrc}
                alt={showcaseAlt}
                caption="Taller Calabaza Floral con flores naturales y materiales incluidos en Cancún"
                label="La Casa de Antonella — Talleres"
                actionLabel="Explorar talleres"
                actionTo="/talleres"
                loading="eager"
                containerClassName="aspect-[4/3.6] rounded-xl"
                className="h-full w-full object-cover"
              />
              <Link
                to="/talleres"
                className="group mt-3 flex items-center justify-between gap-3 px-1.5 py-1 text-left transition-colors hover:text-[#B66D50]"
              >
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#7E8C74]">
                    La Casa de Antonella
                  </p>
                  <p className="font-editorial text-lg leading-snug text-[#2E2620] group-hover:text-[#B66D50]">
                    Talleres creativos de temporada en Cancún
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#5D4D41] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#B66D50]" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Transición amigable hacia Nuestra esencia */}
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
