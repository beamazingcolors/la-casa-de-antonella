import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { WORKSHOP_CATEGORIES, WORKSHOPS } from '../data/workshops';
import type { Workshop, WorkshopCategoryId } from '../types/experience';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface WorkshopsProps {
  onReserveClick: (experienceTitle: string) => void;
  standalone?: boolean;
}

export function Workshops({ onReserveClick, standalone = false }: WorkshopsProps) {
  const [selectedCategory, setSelectedCategory] = useState<'todos' | WorkshopCategoryId>('todos');
  const [activeWorkshop, setActiveWorkshop] = useState<Workshop | null>(null);
  const headerReveal = useScrollReveal();
  const HeadingTag = standalone ? 'h1' : 'h2';

  const filteredWorkshops =
    selectedCategory === 'todos'
      ? WORKSHOPS
      : WORKSHOPS.filter((w) => w.category === selectedCategory);

  return (
    <section
      id="talleres"
      className={`bg-[#F2EBE0] transition-colors duration-300 dark:bg-[#211B17] ${
        standalone ? 'pt-32 pb-24 sm:pt-40 sm:pb-32' : 'py-24 sm:py-32'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 xs:px-5 sm:px-8 lg:px-10">
        {/* Encabezado editorial */}
        <div
          ref={headerReveal.ref}
          className={`reveal flex flex-col justify-between gap-8 lg:flex-row lg:items-end ${
            headerReveal.isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="max-w-2xl">
            <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#7E8C74] dark:text-[#A4B598]">
              Nuestros talleres
            </span>
            <HeadingTag className="mt-3 font-editorial text-4xl leading-[1.08] font-light text-[#2E2620] dark:text-[#F4EDE4] sm:text-5xl lg:text-[3.4rem]">
              Experiencias creativas para vivir con los cinco sentidos
            </HeadingTag>
          </div>

          <p className="max-w-md text-sm leading-relaxed font-light text-[#6C5E53] sm:text-[15px]">
            Cada taller en <strong className="font-medium text-[#2E2620]">La Casa de Antonella</strong>{' '}
            está diseñado como una pausa cálida y cercana en Cancún. Elige la disciplina que más
            despierte tu curiosidad y consulta nuestra próxima fecha disponible.
          </p>
        </div>

        {/* Filtros por categoría */}
        <div
          className="mt-10 flex flex-wrap gap-2.5 border-b border-[#E4D8C7] pb-6 dark:border-[#362D27]"
          role="tablist"
          aria-label="Filtrar talleres por categoría"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'todos'}
            onClick={() => setSelectedCategory('todos')}
            className={`btn-editorial cursor-pointer rounded-full px-5 py-2 text-xs font-medium uppercase tracking-[0.12em] ${
              selectedCategory === 'todos'
                ? 'bg-[#5D4D41] text-[#FAF7F2] dark:bg-[#E8D2C8] dark:text-[#1A1512]'
                : 'border border-[#D4C3AE] bg-transparent text-[#5D4D41] hover:border-[#5D4D41] dark:border-[#453A32] dark:text-[#D9CCC0] dark:hover:border-[#E8D2C8]'
            }`}
          >
            Todos
          </button>
          {WORKSHOP_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`btn-editorial cursor-pointer rounded-full px-5 py-2 text-xs font-medium uppercase tracking-[0.12em] ${
                selectedCategory === category.id
                  ? 'bg-[#5D4D41] text-[#FAF7F2] dark:bg-[#E8D2C8] dark:text-[#1A1512]'
                  : 'border border-[#D4C3AE] bg-transparent text-[#5D4D41] hover:border-[#5D4D41] dark:border-[#453A32] dark:text-[#D9CCC0] dark:hover:border-[#E8D2C8]'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Galería fotográfica de tarjetas */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {filteredWorkshops.map((workshop) => (
            <WorkshopCard
              key={workshop.id}
              workshop={workshop}
              onOpenDetails={() => setActiveWorkshop(workshop)}
              onReserve={() => onReserveClick(workshop.title)}
            />
          ))}
        </div>
      </div>

      {/* Modal editorial "Conocer más" */}
      {activeWorkshop && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2E2620]/65 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="workshop-modal-title"
          onClick={() => setActiveWorkshop(null)}
        >
          <div
            className="relative grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto bg-[#FAF7F2] shadow-2xl dark:bg-[#1E1916] md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveWorkshop(null)}
              aria-label="Cerrar detalle del taller"
              className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#FAF7F2]/90 text-[#2E2620] shadow-sm transition-colors hover:bg-[#E4D8C7] dark:bg-[#2B231E]/95 dark:text-[#F4EDE4]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="md:col-span-5">
              <img
                src={activeWorkshop.image}
                alt={activeWorkshop.imageAlt}
                className="h-64 w-full object-cover md:h-full"
              />
            </div>

            <div className="flex flex-col justify-between p-7 sm:p-10 md:col-span-7">
              <div>
                <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#7E8C74] dark:text-[#A4B598]">
                  {activeWorkshop.categoryLabel}
                </span>
                <h3
                  id="workshop-modal-title"
                  className="mt-2 font-editorial text-3xl font-light text-[#2E2620] dark:text-[#F4EDE4] sm:text-4xl"
                >
                  {activeWorkshop.title}
                </h3>
                <p className="mt-2 font-editorial text-lg italic text-[#B66D50] dark:text-[#D99579]">
                  {activeWorkshop.subtitle}
                </p>

                <p className="mt-5 text-sm leading-[1.85] font-light text-[#5D4D41] dark:text-[#CFC2B6] sm:text-[15px]">
                  {activeWorkshop.fullDescription}
                </p>

                <div className="mt-7 space-y-3 border-t border-[#E4D8C7] pt-6 dark:border-[#362D27]">
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#6C5E53] dark:text-[#BFB1A4]">
                    Lo que vivirás
                  </p>
                  <ul className="space-y-2.5">
                    {activeWorkshop.experienceHighlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm font-light text-[#2E2620] dark:text-[#F4EDE4]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#7E8C74] dark:text-[#A4B598]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-6 rounded-sm bg-[#F2EBE0] px-4 py-3 text-xs leading-relaxed text-[#5D4D41] dark:bg-[#2A231E] dark:text-[#D9CCC0]">
                  <strong className="font-medium text-[#2E2620] dark:text-[#FAF7F2]">
                    Ideal para:
                  </strong>{' '}
                  {activeWorkshop.idealFor}
                </p>

                <p className="mt-4 text-xs font-light text-[#6C5E53] dark:text-[#BFB1A4]">
                  Fechas, horarios y detalles de inscripción se confirman directamente al consultar
                  tu lugar.
                </p>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    const title = activeWorkshop.title;
                    setActiveWorkshop(null);
                    onReserveClick(title);
                  }}
                  className="btn-editorial inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#5D4D41] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#FAF7F2] hover:bg-[#43372E] dark:bg-[#E8D2C8] dark:text-[#1A1512]"
                >
                  Reservar este taller
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
                <Link
                  to={`/talleres/${activeWorkshop.slug}`}
                  onClick={() => setActiveWorkshop(null)}
                  className="btn-editorial inline-flex items-center justify-center rounded-full border border-[#D4C3AE] px-5 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#5D4D41] hover:border-[#5D4D41] dark:border-[#453A32] dark:text-[#E8D2C8]"
                >
                  Ver página del taller
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function WorkshopCard({
  workshop,
  onOpenDetails,
  onReserve,
}: {
  workshop: Workshop;
  onOpenDetails: () => void;
  onReserve: () => void;
}) {
  const cardReveal = useScrollReveal(0.1);

  return (
    <article
      ref={cardReveal.ref}
      className={`reveal group flex flex-col overflow-hidden bg-[#FAF7F2] transition-all duration-500 hover:shadow-[0_24px_54px_rgba(46,38,32,0.09)] dark:bg-[#1A1512] dark:hover:shadow-[0_24px_54px_rgba(0,0,0,0.45)] ${
        cardReveal.isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#E4D8C7] dark:bg-[#2B231E]">
        <img
          src={workshop.image}
          alt={workshop.imageAlt}
          loading="lazy"
          decoding="async"
          className="editorial-image-zoom h-full w-full object-cover"
        />
        <span className="absolute top-4 left-4 rounded-full bg-[#FAF7F2]/92 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#5D4D41] backdrop-blur-sm dark:bg-[#1A1512]/90 dark:text-[#E8D2C8]">
          {workshop.categoryLabel}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
        <div>
          <h3 className="font-editorial text-3xl font-normal text-[#2E2620] transition-colors duration-300 group-hover:text-[#5D4D41] dark:text-[#F4EDE4] dark:group-hover:text-[#E8D2C8]">
            <Link to={`/talleres/${workshop.slug}`} className="hover:underline underline-offset-4">
              {workshop.title}
            </Link>
          </h3>
          <p className="mt-1.5 font-editorial text-base italic text-[#B66D50] dark:text-[#D99579]">
            {workshop.subtitle}
          </p>
          <p className="mt-4 text-sm leading-[1.8] font-light text-[#6C5E53] dark:text-[#BFB1A4]">
            {workshop.shortDescription}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#E4D8C7]/80 pt-6 dark:border-[#362D27]">
          <button
            type="button"
            onClick={onReserve}
            className="btn-editorial inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#5D4D41] px-6 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#FAF7F2] hover:bg-[#43372E] dark:bg-[#E8D2C8] dark:text-[#1A1512] dark:hover:bg-[#FAF7F2]"
          >
            Reservar
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onOpenDetails}
            className="btn-editorial cursor-pointer rounded-full border border-[#D4C3AE] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#5D4D41] hover:border-[#5D4D41] hover:text-[#2E2620] dark:border-[#453A32] dark:text-[#D9CCC0] dark:hover:border-[#E8D2C8] dark:hover:text-[#FAF7F2]"
          >
            Conocer más
          </button>
        </div>
      </div>
    </article>
  );
}
