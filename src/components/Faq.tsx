import { useState } from 'react';
import { Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/faq';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface FaqProps {
  onAskClick: () => void;
  standalone?: boolean;
}

export function Faq({ onAskClick, standalone = false }: FaqProps) {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);
  const reveal = useScrollReveal();
  const HeadingTag = standalone ? 'h1' : 'h2';

  return (
    <section
      id="preguntas"
      className={`bg-[#F2EBE0] transition-colors duration-300 dark:bg-[#211B17] ${
        standalone ? 'pt-32 pb-24 sm:pt-40 sm:pb-32' : 'py-24 sm:py-32'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 xs:px-5 sm:px-8 lg:px-10">
        <div
          ref={reveal.ref}
          className={`reveal grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 ${
            reveal.isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="lg:col-span-5">
            <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#7E8C74] dark:text-[#A4B598]">
              Preguntas frecuentes
            </span>
            <HeadingTag className="mt-3 font-editorial text-4xl leading-[1.08] font-light text-[#2E2620] dark:text-[#F4EDE4] sm:text-5xl">
              Todo lo que te gustaría saber antes de visitarnos
            </HeadingTag>
            <p className="mt-5 text-sm leading-[1.85] font-light text-[#6C5E53] dark:text-[#BFB1A4] sm:text-[15px]">
              Queremos que tu experiencia comience desde el primer mensaje. Si tienes alguna duda
              adicional sobre un taller específico o un evento privado, estamos a un mensaje de
              distancia.
            </p>

            <div className="mt-8">
              <button
                type="button"
                onClick={onAskClick}
                className="btn-editorial cursor-pointer rounded-full border border-[#5D4D41] px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#5D4D41] hover:bg-[#5D4D41] hover:text-[#FAF7F2] dark:border-[#E8D2C8] dark:text-[#E8D2C8] dark:hover:bg-[#E8D2C8] dark:hover:text-[#1A1512]"
              >
                Escríbenos tus dudas
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-[#D4C3AE] border-y border-[#D4C3AE] dark:divide-[#362D27] dark:border-[#362D27]">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id} className="py-5 sm:py-6">
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                    >
                      <span className="font-editorial text-2xl font-normal text-[#2E2620] transition-colors hover:text-[#5D4D41] dark:text-[#F4EDE4] dark:hover:text-[#E8D2C8] sm:text-[1.65rem]">
                        {item.question}
                      </span>
                      <span
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D4C3AE] text-[#5D4D41] transition-transform duration-300 dark:border-[#4A3E36] dark:text-[#E8D2C8] ${
                          isOpen
                            ? 'rotate-45 border-[#5D4D41] bg-[#5D4D41] text-[#FAF7F2] dark:border-[#E8D2C8] dark:bg-[#E8D2C8] dark:text-[#1A1512]'
                            : ''
                        }`}
                        aria-hidden="true"
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>

                    <div
                      className={`grid transition-all duration-400 ease-out ${
                        isOpen ? 'mt-4 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="pr-8 text-sm leading-[1.85] font-light text-[#5D4D41] dark:text-[#CFC2B6] sm:text-[15px]">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
