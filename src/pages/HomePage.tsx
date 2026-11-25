import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react';
import { Hero } from '../components/Hero';
import { BotanicalMark } from '../components/BrandEmblem';
import { WORKSHOPS } from '../data/workshops';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../config/brand';
import { usePageMeta } from '../hooks/usePageMeta';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { assetUrl } from '../utils/assets';
import type { VisitMode } from '../types/experience';

interface HomePageProps {
  onReserveClick: (experience?: string, visitMode?: VisitMode) => void;
}

export function HomePage({ onReserveClick }: HomePageProps) {
  usePageMeta({
    title: 'Talleres creativos y experiencias en Cancún',
    description:
      'La Casa de Antonella en Cancún: talleres de pintura, diseño floral, florería, decoración y eventos privados petit. Donde crear se vuelve experiencia.',
    path: '/',
  });

  const essenceReveal = useScrollReveal(0.12);
  const workshopsReveal = useScrollReveal(0.1);
  const privateReveal = useScrollReveal(0.12);
  const ctaReveal = useScrollReveal(0.12);

  return (
    <div className="page-transition">
      {/* 1. Hero visual protagonista */}
      <Hero onReserveClick={(exp) => onReserveClick(exp, 'individual')} />

      {/* 2. Pausa editorial: Nuestra esencia (composición equilibrada texto + díptico curado) */}
      <section id="esencia" className="bg-[#FAF7F2] py-20 sm:py-24">
        <div
          ref={essenceReveal.ref}
          className={`reveal mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 xs:px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-10 ${
            essenceReveal.isVisible ? 'is-visible' : ''
          }`}
        >
          {/* Narrativa a la izquierda (visible primero en móvil) */}
          <div className="lg:col-span-6">
            <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#7E8C74]">
              Nuestra esencia
            </span>
            <h2 className="mt-3 font-editorial text-4xl leading-[1.08] font-light text-[#2E2620] sm:text-5xl">
              Mucho más que un taller
            </h2>

            <p className="mt-5 max-w-lg text-[15px] leading-[1.85] font-light text-[#5D4D41]">
              Un refugio cálido en Cancún para desconectarte de la rutina, crear con tus manos y
              compartir momentos con intención. No necesitas ser artista: solo curiosidad para
              disfrutar el proceso.
            </p>

            <blockquote className="mt-7 max-w-lg border-l-2 border-[#C49589] pl-5 font-editorial text-xl leading-snug italic text-[#2E2620] sm:text-2xl">
              “Los talleres no son para los que saben. Son para quienes tienen curiosidad de
              aprender.”
            </blockquote>

            <div className="mt-8">
              <Link
                to="/esencia"
                className="group inline-flex items-center gap-3 border-b border-[#5D4D41] pb-1.5 text-xs font-medium uppercase tracking-[0.18em] text-[#2E2620] transition-colors hover:border-[#B66D50] hover:text-[#B66D50]"
              >
                Conoce nuestra historia
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Composición fotográfica editorial en díptico armónico */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-12 items-end gap-4">
              <div className="col-span-7 overflow-hidden rounded-[2px] border border-[#E4D8C7] bg-[#F2EBE0] p-2 shadow-[0_14px_34px_rgba(46,38,32,0.06)]">
                <img
                  src={assetUrl('images/gallery-community.jpg')}
                  alt="Detalles florales artesanales con rosas blancas y listón terracota"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3.6] w-full object-cover"
                />
              </div>
              <div className="col-span-5 space-y-4">
                <div className="overflow-hidden rounded-[2px] border border-[#E4D8C7] bg-[#F2EBE0] p-2 shadow-[0_12px_28px_rgba(46,38,32,0.05)]">
                  <img
                    src={assetUrl('images/gallery-arrangement.jpg')}
                    alt="Arreglo botánico minimalista en tonos neutros y madera natural"
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/4.4] w-full object-cover"
                  />
                </div>
                <p className="border-t border-[#E4D8C7] pt-3 text-[11px] leading-relaxed font-light text-[#6C5E53]">
                  Mesas íntimas, materiales cuidados y tiempo sin prisa para disfrutar cada trazo.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Selección visual de talleres (tarjetas delicadas y bien proporcionadas) */}
      <section className="bg-[#F2EBE0] py-20 sm:py-24">
        <div
          ref={workshopsReveal.ref}
          className={`reveal mx-auto max-w-6xl px-4 xs:px-5 sm:px-8 lg:px-10 ${
            workshopsReveal.isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#7E8C74]">
                Experiencias
              </span>
              <h2 className="mt-2.5 font-editorial text-4xl leading-[1.08] font-light text-[#2E2620] sm:text-[2.75rem]">
                Nuestros talleres
              </h2>
            </div>

            <Link
              to="/talleres"
              className="group inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#5D4D41] transition-colors hover:text-[#B66D50]"
            >
              Ver todos los talleres
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WORKSHOPS.map((workshop) => (
              <Link
                key={workshop.id}
                to={`/talleres/${workshop.slug}`}
                className="group block overflow-hidden bg-[#FAF7F2] transition-shadow duration-500 hover:shadow-[0_18px_40px_rgba(46,38,32,0.08)]"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#E4D8C7]">
                  <img
                    src={workshop.image}
                    alt={workshop.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="editorial-image-zoom h-full w-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#7E8C74]">
                    {workshop.categoryLabel}
                  </span>
                  <h3 className="mt-1.5 font-editorial text-xl leading-snug font-normal text-[#2E2620] transition-colors group-hover:text-[#B66D50]">
                    {workshop.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Invitación editorial a Experiencias Privadas (imagen contenida y elegante) */}
      <section className="bg-[#5D4D41] py-20 text-[#FAF7F2] sm:py-24">
        <div
          ref={privateReveal.ref}
          className={`reveal mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 xs:px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-10 ${
            privateReveal.isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="lg:col-span-7">
            <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#E8D2C8]">
              Eventos Petit
            </span>
            <h2 className="mt-3 font-editorial text-4xl leading-[1.08] font-light text-[#FAF7F2] sm:text-[2.85rem]">
              Experiencias privadas diseñadas para celebrar con calma
            </h2>
            <p className="mt-4 max-w-lg text-[15px] leading-[1.85] font-light text-[#FAF7F2]/82">
              Cumpleaños, reuniones entre amigas, celebraciones especiales o integraciones de
              equipo pensadas a la medida en Cancún.
            </p>
            <div className="mt-8">
              <Link
                to="/experiencias-privadas"
                className="btn-editorial inline-flex items-center gap-2.5 rounded-full bg-[#FAF7F2] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#2E2620] hover:bg-[#E8D2C8]"
              >
                Diseña tu propia experiencia
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="mx-auto max-w-[420px] overflow-hidden rounded-[2px] bg-[#43372E] lg:ml-auto lg:mr-0">
              <img
                src={assetUrl('images/private-events.jpg')}
                alt="Mesa editorial preparada para un evento privado creativo"
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Cierre sereno de conversión */}
      <section className="bg-[#FAF7F2] py-20 sm:py-24">
        <div
          ref={ctaReveal.ref}
          className={`reveal mx-auto max-w-2xl px-4 text-center xs:px-5 sm:px-8 ${
            ctaReveal.isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="flex justify-center">
            <BotanicalMark className="h-4 w-8" color="#B66D50" />
          </div>
          <h2 className="mt-5 font-editorial text-4xl leading-[1.1] font-light text-[#2E2620] sm:text-[2.75rem]">
            Regálate una pausa para crear algo memorable
          </h2>
          <p className="mt-4 text-sm leading-[1.85] font-light text-[#6C5E53] sm:text-base">
            Consulta nuestras próximas fechas disponibles en Cancún o escríbenos directamente para
            apartar tu lugar.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-editorial inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#5D4D41] px-8 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#FAF7F2] hover:bg-[#43372E] sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" />
              Reservar por WhatsApp
            </a>
            <Link
              to="/proximas-experiencias"
              className="btn-editorial inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#D4C3AE] px-8 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#5D4D41] hover:border-[#5D4D41] sm:w-auto"
            >
              Ver próximas fechas
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <p className="mt-6 text-xs font-light text-[#7C6C60]">
            {BRAND_CONFIG.city} | {BRAND_CONFIG.phone.display}
          </p>
        </div>
      </section>
    </div>
  );
}
