import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { BotanicalMark } from './BrandEmblem';
import { ClickableImage } from './ClickableImage';
import { assetUrl } from '../utils/assets';

interface EssenceProps {
  standalone?: boolean;
}

const PILLARS = [
  {
    numeral: 'I',
    title: 'La Casa de Antonella',
    text: 'Nuestro lado dedicado a talleres creativos de diseño floral, pintura y ediciones de temporada para desconectarte y crear con tus manos.',
  },
  {
    numeral: 'II',
    title: 'Eventos Antonella',
    text: 'Nuestro lado dedicado a celebraciones, banquetes completos, mesas de postres, coffee break, mobiliario, cristalería y ambientación.',
  },
  {
    numeral: 'III',
    title: 'Un mismo equipo en Cancún',
    text: 'Misma calidez, estética y cuidado en cada detalle, ya sea que vengas a un taller o pongas tu evento y catering en nuestras manos.',
  },
];

const ATMOSPHERE_VIGNETTES = [
  {
    image: assetUrl('images/editorial-manos-flores.jpg'),
    alt: 'Manos trabajando con flores frescas y follaje en La Casa de Antonella',
    title: 'Talleres con La Casa de Antonella',
    caption: 'Materiales preparados, guía paso a paso y mesas cálidas para disfrutar sin prisa.',
    actionLabel: 'Explorar talleres',
    actionTo: '/talleres',
  },
  {
    image: assetUrl('images/ig-mauve-detalle.jpg'),
    alt: 'Detalle real de papelería, cristalería y decoración floral de Eventos Antonella',
    title: 'Montaje con Eventos Antonella',
    caption: 'Mobiliario, cristalería, mantelería y diseño floral curado para cada ocasión.',
    actionLabel: 'Ver Eventos y Catering',
    actionTo: '/eventos',
  },
  {
    image: assetUrl('images/editorial-banquete.jpg'),
    alt: 'Mesa larga vestida con servicio de banquete y flores para celebración privada',
    title: 'Catering y mesas de postres',
    caption: 'Desde coffee break y charcutería hasta estaciones de postres y banquetes completos.',
    actionLabel: 'Cotizar evento o catering',
    actionTo: '/contacto',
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
                Un mismo corazón creativo
              </span>
            </div>

            <HeadingTag className="mt-4 font-editorial text-4xl leading-[1.06] font-light text-[#2E2620] sm:text-5xl lg:text-[3.35rem]">
              La Casa de Antonella y Eventos Antonella son uno mismo
            </HeadingTag>

            <div className="mt-6 space-y-4 text-[15px] leading-[1.85] font-light text-[#5D4D41] sm:text-base">
              <p>
                Nacimos en Cancún con el propósito de convertir los encuentros cotidianos en
                recuerdos memorables. Cuando buscas aprender, relajarte y crear con tus manos en un
                taller, te recibe{' '}
                <strong className="font-medium text-[#2E2620]">La Casa de Antonella</strong>.
              </p>
              <p>
                Cuando deseas celebrar una fecha especial, vestir una mesa o confiar el banquete,
                coffee break o mesa de postres de tu evento, te acompaña{' '}
                <strong className="font-medium text-[#2E2620]">Eventos Antonella</strong>. Dos
                nombres para abrazar cada forma de crear y festejar contigo.
              </p>
            </div>

            <blockquote className="mt-7 border-l-2 border-[#C49589] bg-[#F2EBE0]/70 px-5 py-4 font-editorial text-xl leading-snug italic text-[#2E2620] sm:text-2xl">
              “Los talleres no son para los que saben. Son para quienes tienen curiosidad de
              aprender y celebrar con intención.”
            </blockquote>
          </div>

          <div className="lg:col-span-5">
            <div className="mx-auto max-w-[420px] space-y-3 lg:ml-auto lg:mr-0">
              <div className="overflow-hidden rounded-2xl border border-[#E4D8C7] bg-[#F2EBE0] p-2.5 shadow-[0_14px_34px_rgba(46,38,32,0.06)]">
                <ClickableImage
                  src={assetUrl('images/ig-joyero-bienvenida.jpg')}
                  alt="Mesa real de pintura en joyeros con folleto de bienvenida de La Casa de Antonella"
                  caption="Experiencia creativa de bienvenida en La Casa de Antonella"
                  label="La Casa de Antonella"
                  actionLabel="Ver talleres"
                  actionTo="/talleres"
                  containerClassName="aspect-[4/3] w-full rounded-xl"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="text-right text-[11px] font-light tracking-[0.06em] text-[#6C5E53]">
                El equipo detrás de La Casa de Antonella y Eventos Antonella
              </p>
            </div>
          </div>
        </div>

        {/* Pilares unificados */}
        <div
          ref={pillarsReveal.ref}
          className={`reveal mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3 ${
            pillarsReveal.isVisible ? 'is-visible' : ''
          }`}
        >
          {PILLARS.map((pillar) => (
            <div
              key={pillar.numeral}
              className="rounded-2xl border border-[#E4D8C7] bg-[#F2EBE0]/55 p-6 transition-colors hover:border-[#C49589] sm:p-7"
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
                  Nuestra propuesta integral
                </span>
                <h2 className="mt-2 font-editorial text-3xl font-light text-[#2E2620] sm:text-4xl">
                  Talleres creativos, montaje y catering en un solo lugar
                </h2>
              </div>
              <Link
                to="/galeria"
                className="group inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#5D4D41] transition-colors hover:text-[#B66D50]"
              >
                Ver galería real
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {ATMOSPHERE_VIGNETTES.map((item) => (
                <article key={item.title} className="group">
                  <ClickableImage
                    src={item.image}
                    alt={item.alt}
                    caption={item.caption}
                    label={item.title}
                    actionLabel={item.actionLabel}
                    actionTo={item.actionTo}
                    containerClassName="aspect-[16/10] w-full rounded-2xl bg-[#E4D8C7]"
                    className="editorial-image-zoom h-full w-full object-cover"
                  />
                  <Link to={item.actionTo} className="block">
                    <h3 className="mt-3.5 font-editorial text-2xl font-normal text-[#2E2620] transition-colors group-hover:text-[#B66D50]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed font-light text-[#6C5E53]">
                      {item.caption}
                    </p>
                  </Link>
                </article>
              ))}
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-4">
              <Link
                to="/talleres"
                className="btn-editorial inline-flex items-center gap-2.5 rounded-full bg-[#5D4D41] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#FAF7F2] hover:bg-[#43372E]"
              >
                Explorar Talleres
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/eventos"
                className="btn-editorial inline-flex items-center gap-2 rounded-full border border-[#D4C3AE] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#5D4D41] hover:border-[#5D4D41]"
              >
                Explorar Eventos y Catering
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
