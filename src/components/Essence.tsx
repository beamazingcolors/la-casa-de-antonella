import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { BotanicalMark } from './BrandEmblem';
import { assetUrl } from '../utils/assets';

interface EssenceProps {
  standalone?: boolean;
}

const PILLARS = [
  {
    numeral: 'I',
    title: 'Pausa con intención',
    text: 'Un respiro de la rutina para bajar el ritmo, trabajar con tus manos y disfrutar el presente sin prisas.',
  },
  {
    numeral: 'II',
    title: 'Sin necesidad de ser artista',
    text: 'No necesitas experiencia previa ni técnica perfecta: solo curiosidad, ganas de explorar y permitirte crear.',
  },
  {
    numeral: 'III',
    title: 'Convivencia y recuerdos',
    text: 'Mesas íntimas donde el arte reúne personas, despierta conversaciones honestas y deja memorias que se quedan.',
  },
];

const ATMOSPHERE_VIGNETTES = [
  {
    image: assetUrl('images/workshop-painting.jpg'),
    alt: 'Mesa de taller con pinceles y paleta lista para pintar',
    title: 'Proceso guiado',
    caption: 'Acompañamiento paso a paso para que disfrutes cada trazo sin presión.',
  },
  {
    image: assetUrl('images/gallery-community.jpg'),
    alt: 'Detalles florales artesanales preparados para el taller',
    title: 'Detalles cuidados',
    caption: 'Flores frescas, texturas naturales y una mesa preparada con calidez.',
  },
  {
    image: assetUrl('images/gallery-materials.jpg'),
    alt: 'Ramas naturales, hilo y materiales creativos sobre madera',
    title: 'Recuerdos que se quedan',
    caption: 'Te llevas una pieza hecha por ti y la memoria de una tarde distinta.',
  },
];

export function Essence({ standalone = false }: EssenceProps) {
  const headerReveal = useScrollReveal();
  const pillarsReveal = useScrollReveal(0.1);
  const vignettesReveal = useScrollReveal(0.1);
  const HeadingTag = standalone ? 'h1' : 'h2';

  return (
    <section
      id="esencia"
      className={`relative overflow-hidden bg-[#FAF7F2] ${
        standalone ? 'pt-32 pb-24 sm:pt-36 sm:pb-28' : 'py-20 sm:py-24'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 xs:px-5 sm:px-8 lg:px-10">
        {/* Bloque superior equilibrado: narrativa primero + composición fotográfica contenida */}
        <div
          ref={headerReveal.ref}
          className={`reveal grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12 ${
            headerReveal.isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <BotanicalMark className="h-3.5 w-6" color="#B66D50" />
              <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#7E8C74]">
                Nuestra esencia
              </span>
            </div>

            <HeadingTag className="mt-4 font-editorial text-4xl leading-[1.06] font-light text-[#2E2620] sm:text-5xl lg:text-[3.4rem]">
              Mucho más que un taller
            </HeadingTag>

            <div className="mt-6 space-y-4 text-[15px] leading-[1.85] font-light text-[#5D4D41] sm:text-base">
              <p>
                En <strong className="font-medium text-[#2E2620]">La Casa de Antonella</strong>{' '}
                creemos que la creatividad no pertenece únicamente a quienes se llaman artistas.
                Pertenece a cualquier persona que se regala un momento para experimentar, observar
                los detalles y dejarse sorprender por lo que sus propias manos pueden lograr.
              </p>
              <p>
                Creamos un refugio cálido y cercano en Cancún donde pintar un lienzo, armar un ramo
                de flores o dar vida a una pieza decorativa se transforma en una experiencia
                memorable: un espacio para aprender sin presiones, compartir la mesa y llevarte a
                casa algo hecho con intención.
              </p>
            </div>

            <blockquote className="mt-7 border-l-2 border-[#C49589] bg-[#F2EBE0]/70 px-5 py-4 font-editorial text-xl leading-snug italic text-[#2E2620] sm:text-2xl">
              “Los talleres no son para los que saben. Son para quienes tienen curiosidad de
              aprender.”
            </blockquote>
          </div>

          {/* Fotografía horizontal contenida (evita imágenes verticalmente enormes al hacer scroll) */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-[420px] space-y-3 lg:ml-auto lg:mr-0">
              <div className="overflow-hidden rounded-[2px] border border-[#E4D8C7] bg-[#F2EBE0] p-2.5 shadow-[0_14px_34px_rgba(46,38,32,0.06)]">
                <img
                  src={assetUrl('images/workshop-floral.jpg')}
                  alt="Mesa de taller floral con tulipanes frescos, follaje y tijeras botánicas"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <p className="text-right text-[11px] font-light tracking-[0.06em] text-[#6C5E53]">
                Arte, comunidad y momentos con intención en Cancún
              </p>
            </div>
          </div>
        </div>

        {/* Pilares en tarjetas editoriales escaneables */}
        <div
          ref={pillarsReveal.ref}
          className={`reveal mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3 ${
            pillarsReveal.isVisible ? 'is-visible' : ''
          }`}
        >
          {PILLARS.map((pillar) => (
            <div
              key={pillar.numeral}
              className="border border-[#E4D8C7] bg-[#F2EBE0]/55 p-6 transition-colors hover:border-[#C49589] sm:p-7"
            >
              <span className="font-editorial text-lg italic text-[#B66D50]">
                {pillar.numeral}
              </span>
              <h2 className="mt-2 font-editorial text-2xl font-normal text-[#2E2620]">
                {pillar.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed font-light text-[#6C5E53]">
                {pillar.text}
              </p>
            </div>
          ))}
        </div>

        {/* Tira visual compacta "Así se vive una sesión" para mantener el interés al hacer scroll */}
        {standalone && (
          <div
            ref={vignettesReveal.ref}
            className={`reveal mt-16 border-t border-[#E4D8C7] pt-14 ${
              vignettesReveal.isVisible ? 'is-visible' : ''
            }`}
          >
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#7E8C74]">
                  La experiencia
                </span>
                <h2 className="mt-2 font-editorial text-3xl font-light text-[#2E2620] sm:text-4xl">
                  Así se vive una sesión en nuestra mesa
                </h2>
              </div>
              <Link
                to="/talleres"
                className="group inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#5D4D41] transition-colors hover:text-[#B66D50]"
              >
                Ver talleres disponibles
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {ATMOSPHERE_VIGNETTES.map((item) => (
                <article key={item.title} className="group">
                  <div className="overflow-hidden bg-[#E4D8C7]">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                      className="editorial-image-zoom aspect-[16/10] w-full object-cover"
                    />
                  </div>
                  <h3 className="mt-3.5 font-editorial text-2xl font-normal text-[#2E2620]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed font-light text-[#6C5E53]">
                    {item.caption}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-4">
              <Link
                to="/talleres"
                className="btn-editorial inline-flex items-center gap-2.5 rounded-full bg-[#5D4D41] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#FAF7F2] hover:bg-[#43372E]"
              >
                Descubrir talleres
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/contacto"
                className="btn-editorial inline-flex items-center gap-2 rounded-full border border-[#D4C3AE] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#5D4D41] hover:border-[#5D4D41]"
              >
                Reservar mi experiencia
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
