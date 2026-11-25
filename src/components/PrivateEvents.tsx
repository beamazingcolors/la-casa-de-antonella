import { ArrowUpRight } from 'lucide-react';
import { PRIVATE_EVENT_OPTIONS } from '../data/privateEvents';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { BotanicalMark } from './BrandEmblem';
import { assetUrl } from '../utils/assets';

interface PrivateEventsProps {
  onDesignExperienceClick: () => void;
  standalone?: boolean;
}

export function PrivateEvents({
  onDesignExperienceClick,
  standalone = false,
}: PrivateEventsProps) {
  const reveal = useScrollReveal();
  const gridReveal = useScrollReveal(0.1);
  const HeadingTag = standalone ? 'h1' : 'h2';

  return (
    <section
      id="eventos-privados"
      className={`relative overflow-hidden bg-[#5D4D41] text-[#FAF7F2] transition-colors duration-300 dark:bg-[#261F1A] ${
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
                Experiencias privadas y eventos petit
              </span>
            </div>

            <HeadingTag className="mt-4 font-editorial text-4xl leading-[1.08] font-light text-[#FAF7F2] sm:text-5xl lg:text-[3.5rem]">
              Celebraciones íntimas diseñadas con cada detalle en mente
            </HeadingTag>

            <p className="mt-6 text-[15px] leading-[1.85] font-light text-[#FAF7F2]/85 sm:text-base">
              Si buscas una forma distinta, cálida y memorable de reunir a tus personas favoritas o
              a tu equipo de trabajo en Cancún, creamos experiencias privadas completamente
              personalizadas: desde la actividad creativa hasta los detalles de bienvenida en cada
              lugar de la mesa.
            </p>

            <div className="mt-9">
              <button
                type="button"
                onClick={onDesignExperienceClick}
                className="btn-editorial inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#FAF7F2] px-8 py-4 text-xs font-medium uppercase tracking-[0.16em] text-[#2E2620] hover:bg-[#E8D2C8]"
              >
                Diseña tu propia experiencia
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[2px] bg-[#43372E]">
              <img
                src={assetUrl('images/private-events.jpg')}
                alt="Mesa editorial preparada para un evento privado creativo con flores naturales y materiales de taller"
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </div>

        <div
          ref={gridReveal.ref}
          className={`reveal mt-16 grid grid-cols-1 gap-x-10 gap-y-10 border-t border-[#FAF7F2]/18 pt-14 sm:grid-cols-2 lg:grid-cols-3 ${
            gridReveal.isVisible ? 'is-visible' : ''
          }`}
        >
          {PRIVATE_EVENT_OPTIONS.map((option, index) => (
            <div key={option.id} className="space-y-3">
              <span className="font-editorial text-base italic text-[#E8D2C8]">0{index + 1}</span>
              <h3 className="font-editorial text-2xl font-normal text-[#FAF7F2]">
                {option.title}
              </h3>
              <p className="text-sm leading-relaxed font-light text-[#FAF7F2]/78">
                {option.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
