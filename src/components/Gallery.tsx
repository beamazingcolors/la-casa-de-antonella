import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/gallery';
import { BRAND_CONFIG } from '../config/brand';
import type { BrandLine } from '../types/experience';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { InstagramIcon } from './BrandEmblem';
import { ClickableImage } from './ClickableImage';

interface GalleryProps {
  standalone?: boolean;
}

export function Gallery({ standalone = false }: GalleryProps) {
  const [filter, setFilter] = useState<'todo' | BrandLine>('todo');
  const headerReveal = useScrollReveal();
  const gridReveal = useScrollReveal(0.08);
  const HeadingTag = standalone ? 'h1' : 'h2';

  const items =
    filter === 'todo' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.brand === filter);

  return (
    <section
      id="galeria"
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
            <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#7E8C74]">
              Galería real
            </span>
            <HeadingTag className="mt-3 font-editorial text-4xl leading-[1.08] font-light text-[#2E2620] sm:text-5xl lg:text-[3.4rem]">
              Momentos reales de nuestros talleres, montajes y celebraciones
            </HeadingTag>
          </div>

          <p className="max-w-md text-sm leading-relaxed font-light text-[#6C5E53]">
            Fotografías auténticas de nuestras sesiones en{' '}
            <strong className="font-medium text-[#2E2620]">La Casa de Antonella</strong> y de los
            eventos y mesas montadas por{' '}
            <strong className="font-medium text-[#2E2620]">Eventos Antonella</strong> en Cancún.
          </p>
        </div>

        {/* Filtro por marca: Todo / Talleres / Eventos y Catering */}
        <div className="mt-10 flex flex-wrap gap-6 border-b border-[#E4D8C7] pb-4">
          <button
            type="button"
            onClick={() => setFilter('todo')}
            className={`cursor-pointer border-b-2 pb-1.5 px-1 text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
              filter === 'todo'
                ? 'border-[#5D4D41] text-[#2E2620]'
                : 'border-transparent text-[#7C6C60] hover:text-[#2E2620]'
            }`}
          >
            Todo
          </button>
          <button
            type="button"
            onClick={() => setFilter('talleres')}
            className={`cursor-pointer border-b-2 pb-1.5 px-1 text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
              filter === 'talleres'
                ? 'border-[#5D4D41] text-[#2E2620]'
                : 'border-transparent text-[#7C6C60] hover:text-[#2E2620]'
            }`}
          >
            Talleres — La Casa de Antonella
          </button>
          <button
            type="button"
            onClick={() => setFilter('eventos')}
            className={`cursor-pointer border-b-2 pb-1.5 px-1 text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
              filter === 'eventos'
                ? 'border-[#5D4D41] text-[#2E2620]'
                : 'border-transparent text-[#7C6C60] hover:text-[#2E2620]'
            }`}
          >
            Eventos y Catering — Eventos Antonella
          </button>
        </div>

        {/* Mosaico editorial equilibrado */}
        <div
          ref={gridReveal.ref}
          className={`reveal mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 ${
            gridReveal.isVisible ? 'is-visible' : ''
          }`}
        >
          {items.map((item) => (
            <figure
              key={item.id}
              className="group relative overflow-hidden rounded-2xl bg-[#F2EBE0] shadow-[0_10px_28px_rgba(46,38,32,0.05)]"
            >
              <ClickableImage
                src={item.image}
                alt={item.alt}
                caption={item.caption}
                label={`${item.brandLabel} — ${item.category}`}
                actionLabel={
                  item.brand === 'talleres' ? 'Explorar talleres' : 'Ver Eventos y Catering'
                }
                actionTo={item.brand === 'talleres' ? '/talleres' : '/eventos'}
                containerClassName="aspect-[4/3] w-full bg-[#E4D8C7]"
                className="editorial-image-zoom h-full w-full object-cover"
              />
              <figcaption className="p-5">
                <div className="flex items-center gap-2.5 text-[10px] font-medium uppercase tracking-[0.18em] text-[#7E8C74]">
                  <span>{item.brandLabel}</span>
                  <span className="h-2.5 w-px bg-[#D4C3AE]" aria-hidden="true" />
                  <span className="text-[#B66D50]">{item.category}</span>
                </div>
                <p className="mt-2 font-editorial text-xl leading-snug text-[#2E2620]">
                  {item.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Puente doble hacia ambos perfiles de Instagram */}
        <div className="mt-14 grid grid-cols-1 gap-6 border-y border-[#E4D8C7] py-10 md:grid-cols-2">
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E4D8C7] bg-[#F2EBE0]/45 p-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#B66D50]">
                <InstagramIcon className="h-4 w-4" />
                <span>Talleres creativos</span>
              </div>
              <h3 className="mt-2 font-editorial text-2xl font-light text-[#2E2620]">
                {BRAND_CONFIG.instagram.workshops.brand} ({BRAND_CONFIG.instagram.workshops.handle})
              </h3>
              <p className="mt-2 text-xs leading-relaxed font-light text-[#6C5E53]">
                Calendario de talleres, flores, pintura, cursos y momentos con intención en Cancún.
              </p>
            </div>
            <div>
              <a
                href={BRAND_CONFIG.instagram.workshops.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-editorial inline-flex items-center gap-2 rounded-full bg-[#5D4D41] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.15em] text-[#FAF7F2] hover:bg-[#43372E]"
              >
                Seguir Talleres
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E4D8C7] bg-[#F2EBE0]/45 p-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#7E8C74]">
                <InstagramIcon className="h-4 w-4" />
                <span>Eventos y Catering</span>
              </div>
              <h3 className="mt-2 font-editorial text-2xl font-light text-[#2E2620]">
                {BRAND_CONFIG.instagram.events.brand} ({BRAND_CONFIG.instagram.events.handle})
              </h3>
              <p className="mt-2 text-xs leading-relaxed font-light text-[#6C5E53]">
                Montajes de mesas, arcos de globos, mesas de postres, mobiliario y catering en
                Cancún.
              </p>
            </div>
            <div>
              <a
                href={BRAND_CONFIG.instagram.events.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-editorial inline-flex items-center gap-2 rounded-full bg-[#5D4D41] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.15em] text-[#FAF7F2] hover:bg-[#43372E]"
              >
                Seguir Eventos
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
