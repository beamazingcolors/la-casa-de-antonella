import { useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/gallery';
import { BRAND_CONFIG } from '../config/brand';
import type { BrandLine, GalleryItem } from '../types/experience';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { InstagramIcon } from './BrandEmblem';

interface GalleryProps {
  standalone?: boolean;
}

export function Gallery({ standalone = false }: GalleryProps) {
  const [filter, setFilter] = useState<'todo' | BrandLine>('todo');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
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
        <div className="mt-10 flex flex-wrap gap-2.5 border-b border-[#E4D8C7] pb-6">
          <button
            type="button"
            onClick={() => setFilter('todo')}
            className={`btn-editorial cursor-pointer rounded-full px-5 py-2 text-xs font-medium uppercase tracking-[0.12em] ${
              filter === 'todo'
                ? 'bg-[#5D4D41] text-[#FAF7F2]'
                : 'border border-[#D4C3AE] text-[#5D4D41] hover:border-[#5D4D41]'
            }`}
          >
            Todo
          </button>
          <button
            type="button"
            onClick={() => setFilter('talleres')}
            className={`btn-editorial cursor-pointer rounded-full px-5 py-2 text-xs font-medium uppercase tracking-[0.12em] ${
              filter === 'talleres'
                ? 'bg-[#5D4D41] text-[#FAF7F2]'
                : 'border border-[#D4C3AE] text-[#5D4D41] hover:border-[#5D4D41]'
            }`}
          >
            Talleres — La Casa de Antonella
          </button>
          <button
            type="button"
            onClick={() => setFilter('eventos')}
            className={`btn-editorial cursor-pointer rounded-full px-5 py-2 text-xs font-medium uppercase tracking-[0.12em] ${
              filter === 'eventos'
                ? 'bg-[#5D4D41] text-[#FAF7F2]'
                : 'border border-[#D4C3AE] text-[#5D4D41] hover:border-[#5D4D41]'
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
              onClick={() => setSelectedItem(item)}
              className="group relative cursor-pointer overflow-hidden bg-[#F2EBE0]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#E4D8C7]">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className="editorial-image-zoom h-full w-full object-cover"
                />
              </div>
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
          <div className="flex flex-col justify-between gap-4 border border-[#E4D8C7] bg-[#F2EBE0]/45 p-6">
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

          <div className="flex flex-col justify-between gap-4 border border-[#E4D8C7] bg-[#F2EBE0]/45 p-6">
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

      {/* Lightbox minimalista */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2E2620]/85 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.caption}
          onClick={() => setSelectedItem(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedItem(null)}
            aria-label="Cerrar imagen"
            className="absolute top-5 right-5 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#FAF7F2]/15 text-[#FAF7F2] transition-colors hover:bg-[#FAF7F2]/25"
          >
            <X className="h-5 w-5" />
          </button>

          <div
            className="max-h-[88vh] max-w-4xl overflow-hidden bg-[#FAF7F2]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedItem.image}
              alt={selectedItem.alt}
              className="max-h-[74vh] w-full bg-[#2E2620] object-contain"
            />
            <div className="flex items-center justify-between gap-4 px-6 py-4">
              <div>
                <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#7E8C74]">
                  {selectedItem.brandLabel} — {selectedItem.category}
                </span>
                <p className="font-editorial text-xl text-[#2E2620]">{selectedItem.caption}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
