import { useState } from 'react';
import { ArrowUpRight, Calendar } from 'lucide-react';
import { UPCOMING_EXPERIENCES, UPCOMING_FILTERS } from '../data/upcoming';
import { BRAND_CONFIG } from '../config/brand';
import type { UpcomingType } from '../types/experience';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { InstagramIcon } from './BrandEmblem';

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
      className={`bg-[#FAF7F2] transition-colors duration-300 dark:bg-[#1A1512] ${
        standalone ? 'pt-32 pb-24 sm:pt-40 sm:pb-32' : 'py-24 sm:py-32'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 xs:px-5 sm:px-8 lg:px-10">
        <div
          ref={headerReveal.ref}
          className={`reveal flex flex-col justify-between gap-8 lg:flex-row lg:items-end ${
            headerReveal.isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="max-w-2xl">
            <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B66D50] dark:text-[#D99579]">
              Próximas experiencias
            </span>
            <HeadingTag className="mt-3 font-editorial text-4xl leading-[1.08] font-light text-[#2E2620] dark:text-[#F4EDE4] sm:text-5xl lg:text-[3.4rem]">
              Calendario vivo de talleres y ediciones de temporada
            </HeadingTag>
          </div>

          <div className="max-w-md space-y-3">
            <p className="text-sm leading-relaxed font-light text-[#6C5E53] dark:text-[#BFB1A4]">
              Publicamos nuestras fechas mes con mes en cupos reducidos para cuidar cada detalle.
              Aparta tu interés o consulta el calendario vigente directamente con nosotras.
            </p>
            <a
              href={BRAND_CONFIG.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#5D4D41] transition-colors hover:text-[#B66D50] dark:text-[#E8D2C8] dark:hover:text-[#FAF7F2]"
            >
              <InstagramIcon className="h-3.5 w-3.5" />
              Ver lanzamientos en {BRAND_CONFIG.instagram.handle}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Filtros dinámicos */}
        <div className="mt-10 flex flex-wrap gap-2">
          {UPCOMING_FILTERS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`btn-editorial cursor-pointer rounded-full px-4 py-2 text-xs font-medium tracking-[0.1em] ${
                filter === tab.id
                  ? 'bg-[#5D4D41] text-[#FAF7F2] dark:bg-[#E8D2C8] dark:text-[#1A1512]'
                  : 'bg-[#F2EBE0] text-[#5D4D41] hover:bg-[#E4D8C7] dark:bg-[#26201C] dark:text-[#D9CCC0] dark:hover:bg-[#332B25]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Fichas editoriales sin dots innecesarios */}
        <div
          ref={gridReveal.ref}
          className={`reveal mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2 ${
            gridReveal.isVisible ? 'is-visible' : ''
          }`}
        >
          {items.map((item) => (
            <article
              key={item.id}
              className="group grid grid-cols-1 overflow-hidden border border-[#E4D8C7] bg-[#FAF7F2] transition-all duration-400 hover:border-[#C49589] hover:shadow-[0_18px_40px_rgba(46,38,32,0.06)] dark:border-[#362D27] dark:bg-[#211B17] dark:hover:border-[#C49589]/70 sm:grid-cols-12"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#E4D8C7] dark:bg-[#2B231E] sm:col-span-5 sm:aspect-auto">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="editorial-image-zoom h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:col-span-7 sm:p-7">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#7E8C74] dark:text-[#A4B598]">
                    <span>{item.typeLabel}</span>
                    <span className="h-2.5 w-px bg-[#D4C3AE] dark:bg-[#4A3E36]" aria-hidden="true" />
                    <span>{item.categoryLabel}</span>
                  </div>

                  <h3 className="mt-2.5 font-editorial text-2xl leading-snug font-normal text-[#2E2620] dark:text-[#F4EDE4] sm:text-[1.75rem]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed font-light text-[#6C5E53] dark:text-[#BFB1A4]">
                    {item.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E9EDE6] px-3 py-1 text-[11px] font-medium text-[#55634C] dark:bg-[#2C3328] dark:text-[#B4C4A8]">
                      <Calendar className="h-3 w-3" />
                      {item.dateLabel ?? item.statusLabel.replace(/\s*·\s*/g, ' — ')}
                    </span>
                    {item.timeLabel && (
                      <span className="rounded-full bg-[#F2EBE0] px-3 py-1 text-[11px] text-[#5D4D41] dark:bg-[#2B231E] dark:text-[#D9CCC0]">
                        {item.timeLabel}
                      </span>
                    )}
                    {item.durationLabel && (
                      <span className="rounded-full bg-[#F2EBE0] px-3 py-1 text-[11px] text-[#5D4D41] dark:bg-[#2B231E] dark:text-[#D9CCC0]">
                        {item.durationLabel}
                      </span>
                    )}
                    {item.priceLabel && (
                      <span className="rounded-full bg-[#E8D2C8]/60 px-3 py-1 text-[11px] font-medium text-[#5D4D41] dark:bg-[#3A2E28] dark:text-[#E8D2C8]">
                        {item.priceLabel}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-6 border-t border-[#E4D8C7]/70 pt-4 dark:border-[#362D27]">
                  <button
                    type="button"
                    onClick={() => onReserveClick(item.title)}
                    className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#5D4D41] transition-colors hover:text-[#B66D50] dark:text-[#E8D2C8] dark:hover:text-[#FAF7F2]"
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
