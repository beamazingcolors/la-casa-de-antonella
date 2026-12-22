import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { WORKSHOPS } from '../data/workshops';
import { usePageMeta } from '../hooks/usePageMeta';
import { ClickableImage } from '../components/ClickableImage';
import { NotFoundPage } from './NotFoundPage';
import type { VisitMode } from '../types/experience';

interface WorkshopDetailPageProps {
  onReserveClick: (experience?: string, visitMode?: VisitMode) => void;
}

export function WorkshopDetailPage({ onReserveClick }: WorkshopDetailPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const workshop = WORKSHOPS.find((item) => item.slug === slug);

  usePageMeta({
    title: workshop ? workshop.title : 'Taller no encontrado',
    description: workshop
      ? workshop.shortDescription
      : 'La experiencia que buscas no está disponible.',
    path: slug ? `/talleres/${slug}` : '/talleres',
    noIndex: !workshop,
  });

  if (!workshop) {
    return <NotFoundPage />;
  }

  return (
    <section className="page-transition bg-[#FAF7F2] pt-32 pb-24 transition-colors duration-300 dark:bg-[#1A1512] sm:pt-40 sm:pb-32">
      <div className="mx-auto max-w-6xl px-4 xs:px-5 sm:px-8 lg:px-10">
        <Link
          to="/talleres"
          className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#5D4D41] transition-colors hover:text-[#B66D50] dark:text-[#D9CCC0] dark:hover:text-[#E8D2C8]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Volver a todos los talleres
        </Link>

        <div className="mt-10 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <ClickableImage
            src={workshop.image}
            alt={workshop.imageAlt}
            caption={workshop.title}
            label={workshop.categoryLabel}
            actionLabel="Reservar este taller"
            actionTo="/contacto"
            containerClassName="aspect-[4/5] rounded-2xl bg-[#E4D8C7] lg:col-span-5"
            className="h-full w-full object-cover"
          />

          <div className="lg:col-span-7 lg:pl-4">
            <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#7E8C74] dark:text-[#A4B598]">
              {workshop.categoryLabel}
            </span>
            <h1 className="mt-3 font-editorial text-4xl leading-[1.08] font-light text-[#2E2620] dark:text-[#F4EDE4] sm:text-5xl">
              {workshop.title}
            </h1>
            <p className="mt-2 font-editorial text-xl italic text-[#B66D50] dark:text-[#D99579]">
              {workshop.subtitle}
            </p>

            <p className="mt-6 text-[15px] leading-[1.9] font-light text-[#5D4D41] dark:text-[#CFC2B6]">
              {workshop.fullDescription}
            </p>

            <div className="mt-8 border-t border-[#E4D8C7] pt-7 dark:border-[#362D27]">
              <h2 className="font-editorial text-2xl font-normal text-[#2E2620] dark:text-[#F4EDE4]">
                Lo que vivirás en esta experiencia
              </h2>
              <ul className="mt-4 space-y-3">
                {workshop.experienceHighlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm font-light text-[#2E2620] dark:text-[#F4EDE4]"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#7E8C74] dark:text-[#A4B598]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 rounded-sm bg-[#F2EBE0] p-5 text-sm font-light text-[#5D4D41] dark:bg-[#241E1A] dark:text-[#D9CCC0]">
              <strong className="font-medium text-[#2E2620] dark:text-[#FAF7F2]">
                Ideal para:
              </strong>{' '}
              {workshop.idealFor}
            </div>

            <p className="mt-5 text-xs font-light text-[#6C5E53] dark:text-[#BFB1A4]">
              Fechas disponibles, horarios y detalles de inscripción se confirman directamente por
              WhatsApp al consultar tu lugar.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onReserveClick(workshop.title, 'taller-individual')}
                className="btn-editorial inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#5D4D41] px-8 py-4 text-xs font-medium uppercase tracking-[0.16em] text-[#FAF7F2] hover:bg-[#43372E]"
              >
                Reservar este taller
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
              <Link
                to="/eventos"
                className="btn-editorial inline-flex items-center rounded-full border border-[#D4C3AE] px-6 py-4 text-xs font-medium uppercase tracking-[0.16em] text-[#5D4D41] hover:border-[#5D4D41]"
              >
                Pedir con evento o catering
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
