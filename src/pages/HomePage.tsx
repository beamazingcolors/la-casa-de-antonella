import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react';
import { Hero } from '../components/Hero';
import { BotanicalMark } from '../components/BrandEmblem';
import { ClickableImage } from '../components/ClickableImage';
import { WORKSHOPS } from '../data/workshops';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../config/brand';
import { usePageMeta } from '../hooks/usePageMeta';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { assetUrl } from '../utils/assets';

export function HomePage() {
  usePageMeta({
    title: 'La Casa de Antonella & Eventos Antonella | Talleres, Eventos y Catering en Cancún',
    description:
      'Un mismo espacio en Cancún: talleres creativos con La Casa de Antonella y montaje de eventos, mobiliario y catering con Eventos Antonella.',
    path: '/',
  });

  const essenceReveal = useScrollReveal(0.12);
  const workshopsReveal = useScrollReveal(0.1);
  const eventsReveal = useScrollReveal(0.12);
  const ctaReveal = useScrollReveal(0.12);

  return (
    <div className="page-transition">
      {/* 1. Hero visual protagonista */}
      <Hero />

      {/* 2. Nuestra esencia: La Casa de Antonella y Eventos Antonella son lo mismo */}
      <section id="esencia" className="bg-[#FAF7F2] py-20 sm:py-24">
        <div
          ref={essenceReveal.ref}
          className={`reveal mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 xs:px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-10 ${
            essenceReveal.isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="lg:col-span-6">
            <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#7E8C74]">
              Nuestra esencia
            </span>
            <h2 className="mt-3 font-editorial text-4xl leading-[1.08] font-light text-[#2E2620] sm:text-5xl">
              Dos experiencias bajo un mismo corazón
            </h2>

            <p className="mt-5 max-w-lg text-[15px] leading-[1.85] font-light text-[#5D4D41]">
              En Cancún somos un mismo equipo: si vienes a crear con tus manos y desconectarte de
              la rutina, eres parte de{' '}
              <strong className="font-medium text-[#2E2620]">La Casa de Antonella</strong>; si
              buscas montaje, mobiliario, mesas de postres o catering para celebrar, te acompaña{' '}
              <strong className="font-medium text-[#2E2620]">Eventos Antonella</strong>.
            </p>

            <blockquote className="mt-7 max-w-lg border-l-2 border-[#C49589] pl-5 font-editorial text-xl leading-snug italic text-[#2E2620] sm:text-2xl">
              “Creamos momentos con intención, ya sea alrededor de un taller o en la mesa de tu
              celebración.”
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

          {/* Díptico fotográfico real de ambas divisiones */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-12 items-end gap-4">
              <div className="col-span-7 overflow-hidden rounded-2xl border border-[#E4D8C7] bg-[#F2EBE0] p-2.5 shadow-[0_14px_34px_rgba(46,38,32,0.06)]">
                <ClickableImage
                  src={assetUrl('images/ig-paint-sip.jpg')}
                  alt="Mesa real de Paint & Sip y picnic creativo de La Casa de Antonella en Instagram"
                  caption="La Casa de Antonella — Talleres creativos en Cancún"
                  label="La Casa de Antonella"
                  actionLabel="Explorar talleres"
                  actionTo="/talleres"
                  containerClassName="aspect-[4/3.5] w-full rounded-xl"
                  className="h-full w-full object-cover"
                />
                <Link
                  to="/talleres"
                  className="group flex items-center justify-between pt-2.5 px-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#7E8C74] transition-colors hover:text-[#2E2620]"
                >
                  <span>La Casa de Antonella — Talleres</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
              <div className="col-span-5 space-y-3">
                <div className="overflow-hidden rounded-2xl border border-[#E4D8C7] bg-[#F2EBE0] p-2.5 shadow-[0_12px_28px_rgba(46,38,32,0.05)]">
                  <ClickableImage
                    src={assetUrl('images/ig-mauve-mesa.jpg')}
                    alt="Montaje real de mesa en tonos mauve y floral de Eventos Antonella en Instagram"
                    caption="Eventos Antonella — Montajes, flores y mesas de celebración"
                    label="Eventos Antonella"
                    actionLabel="Ir a Eventos y Catering"
                    actionTo="/eventos"
                    containerClassName="aspect-[4/4.2] w-full rounded-xl"
                    className="h-full w-full object-cover"
                  />
                  <Link
                    to="/eventos"
                    className="group flex items-center justify-between pt-2.5 px-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#B66D50] transition-colors hover:text-[#2E2620]"
                  >
                    <span>Eventos Antonella</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. La Casa de Antonella: Talleres creativos */}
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
                La Casa de Antonella
              </span>
              <h2 className="mt-2.5 font-editorial text-4xl leading-[1.08] font-light text-[#2E2620] sm:text-[2.75rem]">
                Talleres creativos y experiencias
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
              <article
                key={workshop.id}
                className="group overflow-hidden rounded-2xl bg-[#FAF7F2] shadow-[0_10px_28px_rgba(46,38,32,0.05)] transition-shadow duration-500 hover:shadow-[0_18px_40px_rgba(46,38,32,0.1)]"
              >
                <ClickableImage
                  src={workshop.image}
                  alt={workshop.imageAlt}
                  caption={workshop.title}
                  label={workshop.categoryLabel}
                  actionLabel="Ver este taller"
                  actionTo={`/talleres/${workshop.slug}`}
                  containerClassName="aspect-[4/3] bg-[#E4D8C7]"
                  className="editorial-image-zoom h-full w-full object-cover"
                />
                <Link to={`/talleres/${workshop.slug}`} className="block p-5">
                  <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#7E8C74]">
                    {workshop.categoryLabel}
                  </span>
                  <h3 className="mt-1.5 font-editorial text-xl leading-snug font-normal text-[#2E2620] transition-colors group-hover:text-[#B66D50]">
                    {workshop.title}
                  </h3>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#5D4D41] transition-colors group-hover:text-[#B66D50]">
                    Ver taller
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Eventos Antonella: Eventos, mobiliario y catering */}
      <section className="bg-[#5D4D41] py-20 text-[#FAF7F2] sm:py-24">
        <div
          ref={eventsReveal.ref}
          className={`reveal mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 xs:px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-10 ${
            eventsReveal.isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="lg:col-span-7">
            <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#E8D2C8]">
              Eventos Antonella
            </span>
            <h2 className="mt-3 font-editorial text-4xl leading-[1.08] font-light text-[#FAF7F2] sm:text-[2.85rem]">
              Eventos, montaje y catering diseñados para celebrar con calma
            </h2>
            <p className="mt-4 max-w-lg text-[15px] leading-[1.85] font-light text-[#FAF7F2]/84">
              Banquetes completos, mesas de postres y dulces, canapés, charcutería y coffee break,
              acompañados de mobiliario, cristalería, diseño floral y arcos orgánicos en Cancún.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                to="/eventos"
                className="btn-editorial inline-flex items-center gap-2.5 rounded-full bg-[#FAF7F2] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#2E2620] hover:bg-[#E8D2C8]"
              >
                Explorar Eventos y Catering
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="mx-auto grid max-w-[430px] grid-cols-2 gap-3.5 lg:ml-auto lg:mr-0">
              <ClickableImage
                src={assetUrl('images/evento-mesa-capri.jpg')}
                alt="Mesa vestida con copas cobalto, hortensias y aros dorados de Eventos Antonella"
                caption="Montaje Capri con flores frescas y cristalería de Eventos Antonella"
                label="Eventos Antonella"
                actionLabel="Explorar Eventos y Catering"
                actionTo="/eventos"
                containerClassName="aspect-[4/4.2] rounded-2xl bg-[#43372E]"
                className="h-full w-full object-cover"
              />
              <ClickableImage
                src={assetUrl('images/evento-mesa-postres.jpg')}
                alt="Mesa de postres, pastel y letrero neón Happy Birthday de Eventos Antonella"
                caption="Mesa de postres, cupcakes y pastel temático de Eventos Antonella"
                label="Catering y Postres"
                actionLabel="Explorar Eventos y Catering"
                actionTo="/eventos"
                containerClassName="aspect-[4/4.2] rounded-2xl bg-[#43372E]"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Cierre sereno de conversión unificado */}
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
            ¿Buscas un taller o cotizar tu próximo evento?
          </h2>
          <p className="mt-4 text-sm leading-[1.85] font-light text-[#6C5E53] sm:text-base">
            Escríbenos directamente por WhatsApp para apartar tu lugar en La Casa de Antonella o
            cotizar tu montaje y catering con Eventos Antonella.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-editorial inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#5D4D41] px-8 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#FAF7F2] hover:bg-[#43372E] sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" />
              Escribir por WhatsApp
            </a>
            <Link
              to="/contacto"
              className="btn-editorial inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#D4C3AE] px-8 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#5D4D41] hover:border-[#5D4D41] sm:w-auto"
            >
              Ir a Contacto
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
