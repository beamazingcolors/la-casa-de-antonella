import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { BotanicalMark } from '../components/BrandEmblem';

export function NotFoundPage() {
  usePageMeta({
    title: 'Página no encontrada (404)',
    description: 'La página que buscas no existe o fue movida en La Casa de Antonella.',
    path: '/404',
    noIndex: true,
  });

  return (
    <section className="page-transition flex min-h-[82vh] items-center justify-center bg-[#FAF7F2] px-5 pt-32 pb-24 transition-colors duration-300 dark:bg-[#1A1512]">
      <div className="mx-auto max-w-xl text-center">
        <div className="flex justify-center">
          <BotanicalMark className="h-5 w-9" color="#B66D50" />
        </div>
        <p className="mt-5 text-xs font-medium uppercase tracking-[0.28em] text-[#7E8C74] dark:text-[#A4B598]">
          Error 404
        </p>
        <h1 className="mt-3 font-editorial text-5xl font-light text-[#2E2620] dark:text-[#F4EDE4] sm:text-6xl">
          Este rincón aún no ha sido creado
        </h1>
        <p className="mt-5 text-sm leading-[1.85] font-light text-[#6C5E53] dark:text-[#BFB1A4] sm:text-base">
          La dirección que ingresaste no existe o cambió de lugar. Regresa al inicio o explora
          nuestros talleres creativos en Cancún.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/"
            className="btn-editorial inline-flex items-center gap-2 rounded-full bg-[#5D4D41] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#FAF7F2] hover:bg-[#43372E] dark:bg-[#E8D2C8] dark:text-[#1A1512]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Volver al inicio
          </Link>
          <Link
            to="/talleres"
            className="btn-editorial inline-flex items-center gap-2 rounded-full border border-[#D4C3AE] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#5D4D41] hover:border-[#5D4D41] dark:border-[#453A32] dark:text-[#D9CCC0]"
          >
            Explorar talleres
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
