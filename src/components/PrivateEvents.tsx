import { ArrowUpRight } from 'lucide-react';
import { PRIVATE_EVENT_OPTIONS } from '../data/privateEvents';
import { BRAND_CONFIG } from '../config/brand';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { BotanicalMark, InstagramIcon } from './BrandEmblem';
import { ClickableImage } from './ClickableImage';
import { assetUrl } from '../utils/assets';

interface PrivateEventsProps {
  onDesignExperienceClick: () => void;
  standalone?: boolean;
}

const EVENT_SHOWCASE = [
  {
    image: assetUrl('images/evento-mesa-salvia.jpg'),
    alt: 'Mesa vestida con gasa verde salvia, bajoplatos rústicos y copas verdes grabadas',
    label: 'Ambientación de mesas',
  },
  {
    image: assetUrl('images/evento-arco-organico.jpg'),
    alt: 'Arco orgánico de globos en tonos verde salvia, terracota y mostaza con estación de dulces',
    label: 'Arcos orgánicos y dulces',
  },
  {
    image: assetUrl('images/ig-boda-mesa.jpg'),
    alt: 'Mesa nupcial con florero de alabastro, cristalería y montaje romántico en Instagram de Eventos Antonella',
    label: 'Bodas y celebraciones',
  },
  {
    image: assetUrl('images/evento-caballete.jpg'),
    alt: 'Caballete de bienvenida personalizado para eventos y recepciones de Eventos Antonella',
    label: 'Señalética y bienvenida',
  },
];

export function PrivateEvents({
  onDesignExperienceClick,
  standalone = false,
}: PrivateEventsProps) {
  const reveal = useScrollReveal();
  const showcaseReveal = useScrollReveal(0.08);
  const gridReveal = useScrollReveal(0.1);
  const HeadingTag = standalone ? 'h1' : 'h2';

  return (
    <section
      id="eventos-antonella"
      className={`relative overflow-hidden bg-[#5D4D41] text-[#FAF7F2] ${
        standalone ? 'pt-32 pb-24 sm:pt-40 sm:pb-32' : 'py-24 sm:py-32'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 xs:px-5 sm:px-8 lg:px-10">
        <div
          ref={reveal.ref}
          className={`reveal grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14 ${
            reveal.isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3">
              <BotanicalMark className="h-3.5 w-6" color="#E8D2C8" />
              <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#E8D2C8]">
                Eventos Antonella — Eventos y Catering
              </span>
            </div>

            <HeadingTag className="mt-4 font-editorial text-4xl leading-[1.08] font-light text-[#FAF7F2] sm:text-5xl lg:text-[3.4rem]">
              Montaje, catering y celebraciones a tu medida en Cancún
            </HeadingTag>

            <p className="mt-6 text-[15px] leading-[1.85] font-light text-[#FAF7F2]/85 sm:text-base">
              Si buscas organizar un evento social o empresarial,{' '}
              <strong className="font-medium text-white">Eventos Antonella</strong> se encarga de
              vestir tu mesa y atender a tus invitados con banquetes completos, mesas de postres y
              dulces, canapés, charcutería, coffee break, mobiliario, cristalería y ambientación.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onDesignExperienceClick}
                className="btn-editorial inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#FAF7F2] px-8 py-4 text-xs font-medium uppercase tracking-[0.16em] text-[#2E2620] hover:bg-[#E8D2C8]"
              >
                Cotiza tu evento o catering
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>

              <a
                href={BRAND_CONFIG.instagram.events.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#E8D2C8] transition-colors hover:text-white"
              >
                <InstagramIcon className="h-4 w-4" />
                <span>{BRAND_CONFIG.instagram.events.handle}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <ClickableImage
              src={assetUrl('images/ig-jardin-banquete.jpg')}
              alt="Banquete al aire libre en jardín con velas, flores y montaje de Eventos Antonella"
              caption="Montaje y banquete al aire libre de Eventos Antonella en Cancún"
              label="Eventos Antonella"
              actionLabel="Cotizar evento"
              actionTo="/contacto"
              containerClassName="aspect-[4/3] rounded-2xl bg-[#43372E]"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Muestras reales de montajes y mesas de postres */}
        <div
          ref={showcaseReveal.ref}
          className={`reveal mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 ${
            showcaseReveal.isVisible ? 'is-visible' : ''
          }`}
        >
          {EVENT_SHOWCASE.map((shot) => (
            <div key={shot.label} className="overflow-hidden rounded-2xl bg-[#4A3D33]">
              <ClickableImage
                src={shot.image}
                alt={shot.alt}
                caption={shot.alt}
                label={shot.label}
                actionLabel="Cotizar servicio"
                actionTo="/contacto"
                containerClassName="aspect-[4/3]"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <p className="px-4 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#E8D2C8]">
                {shot.label}
              </p>
            </div>
          ))}
        </div>

        {/* Catálogo de servicios reales de Eventos Antonella */}
        <div
          ref={gridReveal.ref}
          className={`reveal mt-16 grid grid-cols-1 gap-x-10 gap-y-10 border-t border-[#FAF7F2]/18 pt-14 sm:grid-cols-2 lg:grid-cols-3 ${
            gridReveal.isVisible ? 'is-visible' : ''
          }`}
        >
          {PRIVATE_EVENT_OPTIONS.map((option, index) => (
            <div key={option.id} className="space-y-2.5">
              <div className="flex items-center gap-3">
                <span className="font-editorial text-base italic text-[#E8D2C8]">
                  0{index + 1}
                </span>
                <span className="h-3 w-px bg-[#FAF7F2]/25" aria-hidden="true" />
                <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#E8D2C8]/90">
                  {option.tag}
                </span>
              </div>
              <h3 className="font-editorial text-2xl font-normal text-[#FAF7F2]">
                {option.title}
              </h3>
              <p className="text-sm leading-relaxed font-light text-[#FAF7F2]/80">
                {option.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
