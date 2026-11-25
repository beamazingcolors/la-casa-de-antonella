import { useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/gallery';
import { BRAND_CONFIG } from '../config/brand';
import type { GalleryItem } from '../types/experience';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { InstagramIcon } from './BrandEmblem';

interface GalleryProps {
  standalone?: boolean;
}

export function Gallery({ standalone = false }: GalleryProps) {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const headerReveal = useScrollReveal();
  const gridReveal = useScrollReveal(0.08);
  const HeadingTag = standalone ? 'h1' : 'h2';

  return (
    <section
      id="galeria"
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
            <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#7E8C74] dark:text-[#A4B598]">
              Galería editorial
            </span>
            <HeadingTag className="mt-3 font-editorial text-4xl leading-[1.08] font-light text-[#2E2620] dark:text-[#F4EDE4] sm:text-5xl lg:text-[3.4rem]">
              Instantes, texturas y la calma de crear juntas
            </HeadingTag>
          </div>

          <p className="max-w-md text-sm leading-relaxed font-light text-[#6C5E53] dark:text-[#BFB1A4]">
            Un vistazo a la atmósfera cálida, los materiales y las piezas hechas a mano que
            inspiran cada encuentro en La Casa de Antonella.
          </p>
        </div>

        {/* Composición asimétrica tipo revista */}
        <div
          ref={gridReveal.ref}
          className={`reveal mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12 ${
            gridReveal.isVisible ? 'is-visible' : ''
          }`}
        >
          {GALLERY_ITEMS.map((item, idx) => {
            const spanClasses =
              idx === 0
                ? 'lg:col-span-5'
                : idx === 1
                  ? 'lg:col-span-7'
                  : idx === 2
                    ? 'lg:col-span-4'
                    : idx === 3
                      ? 'lg:col-span-4'
                      : idx === 4
                        ? 'lg:col-span-4'
                        : 'sm:col-span-2 lg:col-span-12';

            const aspectClasses =
              idx === 0
                ? 'aspect-[4/5] lg:aspect-auto lg:h-[460px]'
                : idx === 1
                  ? 'aspect-[16/10] lg:aspect-auto lg:h-[460px]'
                  : idx === 5
                    ? 'aspect-[16/9] lg:aspect-[21/8]'
                    : 'aspect-[4/5]';

            return (
              <figure
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className={`group relative cursor-pointer overflow-hidden bg-[#E4D8C7] dark:bg-[#2B231E] ${spanClasses}`}
              >
                <div className={`w-full overflow-hidden ${aspectClasses}`}>
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className="editorial-image-zoom h-full w-full object-cover"
                  />
                </div>
                <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-[#2E2620]/78 via-[#2E2620]/25 to-transparent p-5 opacity-95 transition-opacity duration-400 sm:opacity-0 sm:group-hover:opacity-100">
                  <div>
                    <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#E8D2C8]">
                      {item.category}
                    </span>
                    <p className="mt-1 font-editorial text-lg text-[#FAF7F2]">{item.caption}</p>
                  </div>
                </figcaption>
              </figure>
            );
          })}
        </div>

        {/* Puente hacia Instagram real (sin dots decorativos) */}
        <div className="mt-14 flex flex-col items-start justify-between gap-8 border-y border-[#E4D8C7] py-10 dark:border-[#362D27] lg:flex-row lg:items-center">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#B66D50] dark:text-[#D99579]">
              <InstagramIcon className="h-4 w-4" />
              <span>{BRAND_CONFIG.instagram.handle}</span>
            </div>
            <h3 className="font-editorial text-3xl font-light text-[#2E2620] dark:text-[#F4EDE4]">
              Descubre nuestros talleres reales del mes en Instagram
            </h3>
            <p className="max-w-xl text-sm font-light text-[#6C5E53] dark:text-[#BFB1A4]">
              Ahí compartimos nuestras fotografías reales de cada sesión, historias destacadas y
              próximos lanzamientos en Cancún.
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 sm:items-end">
            <div className="flex flex-wrap gap-2">
              {BRAND_CONFIG.instagram.highlights.map((highlight) => (
                <a
                  key={highlight.label}
                  href={BRAND_CONFIG.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-full border border-[#E4D8C7] bg-[#F2EBE0]/60 px-3.5 py-1.5 text-xs text-[#5D4D41] transition-colors hover:border-[#C49589] hover:bg-[#FAF7F2] dark:border-[#3D332C] dark:bg-[#26201C] dark:text-[#D9CCC0] dark:hover:border-[#E8D2C8]"
                >
                  {highlight.label}
                </a>
              ))}
            </div>

            <a
              href={BRAND_CONFIG.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-editorial inline-flex items-center gap-2 rounded-full bg-[#5D4D41] px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#FAF7F2] hover:bg-[#43372E] dark:bg-[#E8D2C8] dark:text-[#1A1512]"
            >
              Seguir en Instagram
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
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
            className="max-h-[88vh] max-w-4xl overflow-hidden bg-[#FAF7F2] dark:bg-[#1E1916]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedItem.image}
              alt={selectedItem.alt}
              className="max-h-[74vh] w-full bg-[#2E2620] object-contain"
            />
            <div className="flex items-center justify-between gap-4 px-6 py-4">
              <div>
                <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#7E8C74] dark:text-[#A4B598]">
                  {selectedItem.category}
                </span>
                <p className="font-editorial text-xl text-[#2E2620] dark:text-[#F4EDE4]">
                  {selectedItem.caption}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
