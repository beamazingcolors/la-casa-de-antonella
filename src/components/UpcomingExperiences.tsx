import { useState } from 'react';
import { ArrowUpRight, Calendar } from 'lucide-react';
import { UPCOMING_EXPERIENCES, UPCOMING_FILTERS } from '../data/upcoming';
import { BRAND_CONFIG } from '../config/brand';
import type { UpcomingType } from '../types/experience';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { InstagramIcon } from './BrandEmblem';
import { ClickableImage } from './ClickableImage';

interface UpcomingExperiencesProps {
  onReserveClick: (experienceTitle: string) => void;
  standalone?: boolean;
}

export function UpcomingExperiences({
  onReserveClick,
  standalone = false,
}: UpcomingExperiencesProps) {
  const [filter, setFilter] = useState<'todas' | UpcomingType>('todas');
  const headerReveal = useScrollReveal();
  const gridReveal = useScrollReveal(0.08);
  const HeadingTag = standalone ? 'h1' : 'h2';

  const items =
    filter === 'todas'
      ? UPCOMING_EXPERIENCES
      : UPCOMING_EXPERIENCES.filter((item) => item.type === filter);

  return (
    <section
      id="proximas-experiencias"
      className={`bg-[#FAF7F2] ${standalone ? 'pt-32 pb-24 sm:pt-40 sm:pb-32' : 'py-24 sm:py-32'}`}
    >
      <div className="mx-auto max-w-7xl px-4 xs:px-5 sm:px-8 lg:px-10">
        <div
          ref={headerReveal.ref}
          className={`reveal flex flex-col justify-between gap-8 lg:flex-row lg:items-end ${
            headerReveal.isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="max-w-2xl">
            <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B66D50]">
              La Casa de Antonella — Próximas experiencias
            </span>
            <HeadingTag className="mt-3 font-editorial text-4xl leading-[1.08] font-light text-[#2E2620] sm:text-5xl lg:text-[3.4rem]">
              Calendario vivo de talleres y ediciones de temporada
            </HeadingTag>
          </div>

          <div className="max-w-md space-y-3">
            <p className="text-sm leading-relaxed font-light text-[#6C5E53]">
              Publicamos nuestras fechas mes con mes en cupos reducidos para cuidar cada detalle.
              Aparta tu interés o consulta el calendario vigente directamente con nosotras.
            </p>
            <a
              href={BRAND_CONFIG.instagram.workshops.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#5D4D41] transition-colors hover:text-[#B66D50]"
            >
              <InstagramIcon className="h-3.5 w-3.5" />
              Ver lanzamientos en {BRAND_CONFIG.instagram.workshops.handle}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-5 border-b border-[#E4D8C7] pb-4">
          {UPCOMING_FILTERS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`cursor-pointer border-b-2 pb-1.5 px-1 text-xs font-medium uppercase tracking-[0.12em] transition-colors ${
                filter === tab.id
                  ? 'border-[#5D4D41] text-[#2E2620]'
                  : 'border-transparent text-[#7C6C60] hover:text-[#2E2620]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div
          ref={gridReveal.ref}
          className={`reveal mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2 ${
            gridReveal.isVisible ? 'is-visible' : ''
          }`}
        >
          {items.map((item) => (
            <article
              key={item.id}
              className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-[#E4D8C7] bg-[#FAF7F2] shadow-[0_10px_28px_rgba(46,38,32,0.04)] transition-all duration-400 hover:border-[#C49589] hover:shadow-[0_18px_40px_rgba(46,38,32,0.08)] sm:grid-cols-12"
            >
              <ClickableImage
                src={item.image}
                alt={item.imageAlt}
                caption={item.title}
                label={`${item.typeLabel} — ${item.categoryLabel}`}
                actionLabel="Solicitar fecha"
                actionTo="/contacto"
                containerClassName="aspect-[4/3] bg-[#E4D8C7] sm:col-span-5 sm:aspect-auto"
                className="editorial-image-zoom h-full w-full object-cover"
              />

              <div className="flex flex-col justify-between p-6 sm:col-span-7 sm:p-7">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#7E8C74]">
                    <span>{item.typeLabel}</span>
                    <span className="h-2.5 w-px bg-[#D4C3AE]" aria-hidden="true" />
                    <span>{item.categoryLabel}</span>
                  </div>

                  <h3 className="mt-2.5 font-editorial text-2xl leading-snug font-normal text-[#2E2620] sm:text-[1.75rem]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed font-light text-[#6C5E53]">
                    {item.summary}
                  </p>

                  <p className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-[#55634C]">
                    <Calendar className="h-3.5 w-3.5 shrink-0" />
                    <span>{item.dateLabel ?? item.statusLabel}</span>
                  </p>
                </div>

                <div className="mt-6 border-t border-[#E4D8C7]/70 pt-4">
                  <button
                    type="button"
                    onClick={() => onReserveClick(item.title)}
                    className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#5D4D41] transition-colors hover:text-[#B66D50]"
                  >
                    Solicitar fecha y reservar
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
